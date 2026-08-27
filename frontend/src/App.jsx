import Navbar from "./components/Navbar";
import TaskCard from "./components/TaskCard";
import AddTaskForm from "./components/AddTaskForm";
import { useState, useEffect } from "react";
import Login from "./pages/Login";

function App() {
  
  const name = "Aditya";
 const [tasks, setTasks] = useState([]);
async function addTask(title, priority) {
  const token = localStorage.getItem("accessToken");

  const response = await fetch("http://127.0.0.1:8000/api/tasks/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      title: title,
      priority: priority,
      completed: false,
    }),
  });

  const data = await response.json();

  console.log(data);

  if (response.ok) {
    setTasks([...tasks, data]);
  } else {
    console.log("Failed to create task:", data);
  }
}
async function toggleTask(task) {
  const token = localStorage.getItem("accessToken");

  const response = await fetch(`http://127.0.0.1:8000/api/tasks/${task.id}/`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      completed: !task.completed,
    }),
  });

  const data = await response.json();

  console.log(data);

  if (response.ok) {
    setTasks(
      tasks.map((currentTask) =>
        currentTask.id === task.id ? data : currentTask,
      ),
    );
  } else {
    console.log("Failed to update task:", data);
  }
}
async function deleteTask(taskId) {
  const token = localStorage.getItem("accessToken");

  const response = await fetch(`http://127.0.0.1:8000/api/tasks/${taskId}/`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.ok) {
    setTasks(tasks.filter((task) => task.id !== taskId));
  } else {
    const data = await response.json();
    console.log("Failed to delete task:", data);
  }
}
const taskCount = tasks.length;
useEffect(() => {
  async function fetchTasks() {
    const token = localStorage.getItem("accessToken");

    const response = await fetch("http://127.0.0.1:8000/api/tasks/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    console.log(data);

    if (response.ok) {
      setTasks(data);
    } else {
      console.log("Failed to fetch tasks:", data);
    }
  }

  fetchTasks();
}, []);


  return (
    <div>
      <Login />
      <Navbar username={name} />

      <main>
        <h1>Good morning, {name} 👋</h1>
        <p>You have {taskCount} tasks today.</p>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            id={task.id}
            title={task.title}
            priority={task.priority}
            completed={task.completed}
            onToggleComplete={toggleTask}
            onDelete={deleteTask}
          />
        ))}
        <AddTaskForm onAddTask={addTask} />
        <p>Keep going! You're doing great! 🌟</p>
      </main>
    </div>
  );
}

export default App;

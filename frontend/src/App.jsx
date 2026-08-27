import Navbar from "./components/Navbar";
import TaskCard from "./components/TaskCard";
import AddTaskForm from "./components/AddTaskForm";
import { useState, useEffect } from "react";
import Login from "./pages/Login";

function App() {
  
  const name = "Aditya";
 const [tasks, setTasks] = useState([]);
function addTask(title, priority) {
  const newTask = {
    id: Date.now(),
    title: title,
    priority: priority,
    completed: false,
  };

  setTasks([...tasks, newTask]);
}
const taskCount = tasks.length;
useEffect(() => {
  async function fetchTasks() {
    const response = await fetch("http://127.0.0.1:8000/api/tasks/");

    const data = await response.json();

    console.log(data);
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
            title={task.title}
            priority={task.priority}
            completed={task.completed}
          />
        ))}
        <AddTaskForm onAddTask={addTask} />
        <p>Keep going! You're doing great! 🌟</p>
      </main>
    </div>
  );
}

export default App;

import { useState } from "react";

function TaskCard(props) {
  const [completed, setCompleted] = useState(props.completed);

  return (
    <div>
      <h3>{props.title}</h3>

      <p>Priority: {props.priority}</p>

      <p>Status: {completed ? "Completed" : "Pending"}</p>

      <button onClick={() => setCompleted(!completed)}>
        {completed ? "Mark Pending" : "Mark Complete"}
      </button>
    </div>
  );
}

export default TaskCard;

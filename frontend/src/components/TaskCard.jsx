function TaskCard(props) {
  return (
    <div>
      <h3>{props.title}</h3>

      <p>Priority: {props.priority}</p>

      <p>Status: {props.completed ? "Completed" : "Pending"}</p>

      <button
        onClick={() =>
          props.onToggleComplete({
            id: props.id,
            completed: props.completed,
          })
        }
      >
        {props.completed ? "Mark Pending" : "Mark Complete"}
      </button>

      <button onClick={() => props.onDelete(props.id)}>Delete</button>
    </div>
  );
}

export default TaskCard;

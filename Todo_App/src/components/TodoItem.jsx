
const TodoItem = (props) => {
  console.log(props);
  return (
    <div
      className="todo-item-container"
      onClick={() => props.handleTodoItemClick(props.id)}
    >
      <div style={{ display: "flex", gap: 4 }}>
        <input
          type="checkbox"
          checked={props.isCompleted}
          onChange={() => {
            props.handleCompleteCheckboxChange(props.id);
          }}
          onClick={(e) => e.stopPropagation()}
        />
        <p className="todo-item">{props.name}</p>
      </div>
      {props.isImportant && <p>❤️</p>}
    </div>
  );
};

export default TodoItem;

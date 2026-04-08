import React, { useState } from "react";
import "./SideBar.css";
import { CATEGORY_ITEMS } from "../constants";

const SideBar = (props) => {
  const data = props.todoItem;
  const [name, setName] = React.useState(data.name || "");
  const [isCompleted, setIsCompleted] = useState(data.isCompleted || false);
  const [isImportant, setIsImportant] = useState(data.isImportant || false);
  const [category, setCategory] = useState(data.category);

  const handleSave = () => {
    const newTodos = { ...data, name, isCompleted, isImportant, category };
    props.handleTodoItemChange(newTodos);
    props.setShowSideBar(false);
    if (props.setActiveTodoId) props.setActiveTodoId(null);
  };

  return (
    <div className="sidebar-container">
      <form action="" onSubmit={e => e.preventDefault()}>
        <div className="sidebar-title">
          <label htmlFor="todo-name">Todo Name</label>
          <input
            type="text"
            name="todo-name"
            id="todo-name"
            placeholder="Enter todo name"
            value={name || ""}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="sidebar-title">
          <label htmlFor="todo-isCompleted">Is completed ?</label>
          <input
            type="checkbox"
            name="todo-isCompleted"
            id="todo-isCompleted"
            checked={isCompleted || false}
            onChange={() => setIsCompleted(!isCompleted)}
          />
        </div>
        <div className="sidebar-title">
          <label htmlFor="todo-isImportant">Is important ?</label>
          <input
            type="checkbox"
            name="todo-isImportant"
            id="todo-isImportant"
            checked={isImportant || false}
            onChange={() => setIsImportant(!isImportant)}
          />
        </div>
        {/* Category  */}
        <div className="sidebar-title">
          <label htmlFor="todo-category">Category</label>
          <select
            name="todo-category"
            id="todo-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORY_ITEMS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </form>
      <div className="sidebar-buttons">
        <button onClick={handleSave}>Save</button>
        <button onClick={() => {
          props.setShowSideBar(false);
          if (props.setActiveTodoId) props.setActiveTodoId(null);
        }}>Cancel</button>
      </div>
    </div>
  );
};

export default SideBar;

import { useContext, useMemo, useRef, useState } from "react";
import "./App.css";
import TodoItem from "./components/TodoItem";
import SideBar from "./components/SideBar";
import FilterPanel from "./components/FilterPanel";
import { AppContext } from "./context/AppProvider";

function App() {
  const inputRef = useRef();
  const [showSideBar, setShowSideBar] = useState(false);
  const [activeTodoId, setActiveTodoId] = useState();

  const {
    todos,
    addTodo,
    updateTodo,
    toggleComplete,
    selectedFilter,
    setSelectedFilter,
    searchText,
    selectedCategory,
  } = useContext(AppContext);

  const activeTodoItem = todos.find((todo) => todo.id === activeTodoId);

  const handleShowSideBar = (todoId) => {
    setShowSideBar(true);
    setActiveTodoId(todoId);
  };

  // Lọc todo theo filter, search, category
  const FilterTodoItems = useMemo(() => {
    return todos.filter((todo) => {
      if (!todo.name.includes(searchText)) {
        return false;
      }
      if (selectedCategory && todo.category !== selectedCategory) {
        return false;
      }
      switch (selectedFilter) {
        case "all":
          return true;
        case "important":
          return todo.isImportant;
        case "completed":
          return todo.isCompleted;
        case "deleted":
          return todo.isDeleted;
        default:
          return true;
      }
    });
  }, [todos, selectedFilter, searchText, selectedCategory]);

  return (
    <>
      <div className="container">
        <FilterPanel setSelectedFilter={setSelectedFilter} todos={todos} />
        <div className="main-container">
          <input
            ref={inputRef}
            type="text"
            name="add-new-task"
            placeholder="Add new task"
            className="input-task"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const value = e.target.value.trim();
                if (value) {
                  addTodo(value);
                  inputRef.current.value = "";
                }
              }
            }}
          />
          <div>
            {FilterTodoItems.map((todo) => (
              <TodoItem
                key={todo.id}
                id={todo.id}
                name={todo.name}
                isImportant={todo.isImportant}
                isCompleted={todo.isCompleted}
                handleCompleteCheckboxChange={() => toggleComplete(todo.id)}
                handleTodoItemClick={handleShowSideBar}
              />
            ))}
          </div>
          {showSideBar && (
            <SideBar
              key={activeTodoId}
              todoItem={activeTodoItem}
              handleTodoItemChange={updateTodo}
              setShowSideBar={setShowSideBar}
              setActiveTodoId={setActiveTodoId}
            />
          )}
        </div>
      </div>
    </>
  );
}

export default App;

import { useMemo, useContext } from "react";
import "./FilterPanel.css";
import CategoryList from "./CategoryList";
import { AppContext } from '../context/AppProvider' // Adjust the import path as necessary

const FilterPanel = ({ todos }) => {
  const { selectedFilter, setSelectedFilter, searchText, setSearchText } =
    useContext(AppContext);

  const countByFilterType = useMemo(() => {
    return todos.reduce(
      (acc, todo) => {
        let newAcc = { ...acc };
        if (todo.isCompleted) {
          newAcc = { ...newAcc, completed: (newAcc.completed || 0) + 1 };
        }
        if (todo.isImportant) {
          newAcc = { ...newAcc, important: (newAcc.important || 0) + 1 };
        }
        if (todo.isDeleted) {
          newAcc = { ...newAcc, deleted: (newAcc.deleted || 0) + 1 };
        }
        return newAcc;
      },
      { all: todos.length, completed: 0, important: 0, deleted: 0 }
    );
  }, [todos]);

  const counts = countByFilterType;

  const FILTER_ITEMS = [
    { id: "all", name: "All", icon: "/inbox.png", count: counts.all },
    {
      id: "important",
      name: "Important",
      icon: "/flag.png",
      count: counts.important,
    },
    {
      id: "completed",
      name: "Completed",
      icon: "/check.png",
      count: counts.completed,
    },
    {
      id: "deleted",
      name: "Deleted",
      icon: "/delete.png",
      count: counts.deleted,
    },
  ];

  return (
    <div className="filter-panel">
      <input
        type="text"
        name="search-text"
        placeholder="Search"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <div className="filter-container">
        {FILTER_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`filter-item ${
              item.id === selectedFilter ? "selected" : ""
            }`}
            onClick={() => setSelectedFilter(item.id)}
          >
            <div className="filter-name">
              <img src={item.icon} alt={item.name} />
              <p>{item.name}</p>
            </div>
            <p>{item.count}</p>
          </div>
        ))}
      </div>
      <CategoryList  todos = {todos}/>
    </div>
  );
};

export default FilterPanel;

import React from "react";

export const AppContext = React.createContext();

const initialTodos = [
  {
    id: "1",
    name: "Đi về nhà",
    isImportant: false,
    isCompleted: false,
    isDeleted: false,
    category: "personal",
  },
  {
    id: "2",
    name: "Đi chơi",
    isImportant: true,
    isCompleted: false,
    isDeleted: false,
    category: "company",
  },
  {
    id: "3",
    name: "Đi ngủ",
    isImportant: false,
    isCompleted: false,
    isDeleted: false,
    category: "idea",
  },
  {
    id: "4",
    name: "Đi ăn",
    isImportant: true,
    isCompleted: true,
    isDeleted: false,
    category: "travel",
  },
  {
    id: "5",
    name: "Đi net",
    isImportant: false,
    isCompleted: false,
    isDeleted: false,
    category: "personal",
  },
];

const AppProvider = ({ children }) => {
  const [todos, setTodos] = React.useState(initialTodos);
  const [selectedCategory, setSelectedCategory] = React.useState();
  const [selectedFilter, setSelectedFilter] = React.useState("all");
  const [searchText, setSearchText] = React.useState("");

  // Các hàm thao tác todo
  const addTodo = (name, category = "personal") => {
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name,
        isImportant: false,
        isCompleted: false,
        isDeleted: false,
        category,
      },
    ]);
  };

  const updateTodo = (updatedTodo) => {
    setTodos((prev) => prev.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo)));
  };

  const toggleComplete = (todoId) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === todoId ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        todos,
        setTodos,
        addTodo,
        updateTodo,
        toggleComplete,
        selectedCategory,
        setSelectedCategory,
        selectedFilter,
        setSelectedFilter,
        searchText,
        setSearchText,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;

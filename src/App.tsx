import React from "react"
import TodoList from "./components/TodoList"
import Header from "./components/Header"
import "./App.css"
import AddTodo from "./components/TodoList/AddTodo"

function App() {
  return (
    <div className="app">
      <Header />
      <div className="container">
        <AddTodo />
        <TodoList />
      </div>
    </div>
  )
}

export default App
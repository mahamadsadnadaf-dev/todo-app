import React from "react";
import { useState } from "react";


function App(){
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAddTodo = () =>{
    if (inputValue.trim()==='') return;
    setTodos([...todos, {id:Date.now(), text:inputValue, completed:false}]);
    setInputValue('');
  };

  const handleDelete = (id) =>{
    setTodos(todos.filter((todo) => todo.id != id));
  };

  const handleToggle = (id) =>{
    setTodos(todos.map((todo)=>
      todo.id == id?{...todo, completed:!todo.completed}:todo
    ));
  };
  return (
    <div>
      <h1>Todo App</h1>
      <input
        type="text"
        value={inputValue}
        onChange = {(e) => setInputValue(e.target.value)}
        placeholder="Enter a task"
        />
        <button onClick = {handleAddTodo}>Add</button>

    <ul>
      {todos.map((todo) => (
        <li key={todo.id}
        onClick = {()=> handleToggle(todo.id)}
        style={{
          textDecoration:todo.completed?'line-through':'none',
          cursor:'pointer',
          color:todo.completed?"green ":"red "
        }}
        >
          {todo.text}
          <button onClick={() => handleDelete(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
    </div>
  );
}
export default App;
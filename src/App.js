import react from "react";
import { useState } from "react";


function App(){
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAddTodo = () =>{
    if (inputValue.trim()==='') return;
    setTodos([...todos, {id:Date.now(), text:inputValue, completed:false}]);
    setInputValue('');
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
          {todos.map((todo)=>(
            <li key={todo.id}>{todo.text}</li>
          ))}
        </ul>
    </div>
  );
}
export default App;
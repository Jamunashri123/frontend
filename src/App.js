import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [value, setValue] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [todos, setTodos] = useState([]);
  const fetchData = ()=>{
     axios
      .get("http://localhost:5000/todos")
      .then((res) => {
        console.log(res.data);
        setTodos(res.data);
      })
      .catch((err) => console.log(err));
  }
  useEffect(() => {
   fetchData()
  }, []);
  const addTodo = () => {
    if (todo) {
      axios.post("http://localhost:5000/add-todo",{
        body: todo
      });
      todos.push(todo);
      fetchData()
      console.log(todos);
      setTodo("");
      setTodos(todos);

    } else {
      alert("Please enter a todo");
    }
  };
  const editTodo = (value, index) => {
    setIsEdit(true);
    setTodo(value);
    setValue(index);
  };
  const editValue = () => {
    let newArr = [...todos.slice(0, value), todo, ...todos.slice(value + 1)];
    setTodos(newArr);
    setIsEdit(false);
    setTodo("");
  };
  const deleteTodo = (value) => {
    axios.delete(`http://localhost:5000/delete-todo/${value}`).then(res => {
      console.log(res)
    })
    fetchData()
    setTodos(todos.filter((e) => e !== value));
  };
  console.log(todos, "todos");
  return (
    <div className="App">
      <h1>Todo App</h1>
      <div className="input">
        <input
          type="text"
          placeholder="Please enter your Todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button onClick={() => addTodo()}>Add Todo</button>
      </div>
      <div className="todo-list">
        <ul>
          {todos.map((i, key) => (
            <li key={key}>
              <div className="todo-value">
                {i}

                <button onClick={() => editTodo(i, key)}>Edit</button>

                <button onClick={() => deleteTodo(i)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {isEdit && (
        <>
          <input
            type="text"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <button onClick={() => editValue()}>Edit </button>
        </>
      )}
    </div>
  );
}

export default App;

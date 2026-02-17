import App from "./App.jsx";
import {useState} from "react";

function TodoList() {
    let nextId;
    nextId = 0
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');


    const addTodo = () => {

    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
        ));    };

    const removeTodo = (id) => {
        // Votre code
    };

    return (
        <div>
            <div>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Nouvelle tâche..."
                />
                <button onClick={addTodo}>Ajouter</button>
            </div>

            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        {}
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TodoList;

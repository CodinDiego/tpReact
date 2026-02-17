import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoList from "./Ex2.jsx";

function App() {
  const [count, setCount] = useState(0)
  function incr_decr(amount) {
      if (amount > 0) {
          setCount(count + amount)
      }
      if (amount < 0 && count > 0) {
          setCount(count + amount)
      }
  }


    const [buttonName, setButtonName] = useState(() => {
        return localStorage.getItem('address') ? 'Wallet Connected' : 'Connect Wallet'
    });
  return (
    <>
<TodoList   ></TodoList>
      <h1>Ex 1:</h1>
      <div className="card">
        <button onClick={() => incr_decr(5)}>
          Bouton + 5
        </button>
          <button onClick={() => incr_decr(1)}>
             bouton +1
          </button>
          <button onClick={() => incr_decr(-1)}>
              bouton -1
          </button>
          <button onClick={() => setCount((count) => count  = 0)}>
              reset
          </button>

          <p>
              {count}
          </p>
      </div>
    </>
  )
}

export default App

import { useState } from 'react';
import './App.css';

function App() {
  // useState is a "hook" that lets us add state to our component
  // count is our variable, setCount is the function to update it
  const [count, setCount] = useState(0);

  // Functions to handle button clicks
  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <div className="counter-container">
        <h1>My First React Counter</h1>
        <div className="count-display">
          <h2>{count}</h2>
        </div>
        <div className="button-group">
          <button onClick={decrement} className="btn btn-red">
            Decrease -
          </button>
          <button onClick={reset} className="btn btn-gray">
            Reset
          </button>
          <button onClick={increment} className="btn btn-green">
            Increase +
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
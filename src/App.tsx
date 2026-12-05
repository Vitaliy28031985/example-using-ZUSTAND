import "./App.css";

import {
  useCount,
  incrementCounter,
  decrementCounter,
  resetCounter,
} from "./store/counter/exportState";

function App() {
  const count = useCount();

  return (
    <div className="App">
      <h1>Test ZUSTAND</h1>

      <p>Count: {count}</p>

      <button onClick={incrementCounter}>
        Increment
      </button>

      <button onClick={decrementCounter}>
        Decrement
      </button>

      <button onClick={resetCounter}>
        Reset
      </button>
    </div>
  );
}

export default App;
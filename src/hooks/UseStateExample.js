import React, { useState } from "react";

const UseStateExample = () => {
  /**
   * useState is a React Hook that lets you add state to a functional component.
   * Syntax: const [state, setState] = useState(initialValue);
   * - state: holds the current value
   * - setState: function to update the value
   * - initialValue: starting value of the state
   */

  // Example use case: Counter app
  // We start with count = 0
  const [count, setCount] = useState(0);

  // Function to increase count
  const increase = () => setCount(count + 1);

  // Function to decrease count
  const decrease = () => setCount(count - 1);

  // Function to reset count
  const reset = () => setCount(0);

  return (
    <div>
      <h2>useState Example</h2>
      <p>Count: {count}</p>
      <button onClick={increase}>Increment</button>
      <button onClick={decrease}>Decrement</button>
      <button onClick={reset}>Reset</button>

      {/* 
        ✅ Real-world use cases of useState:
        - Managing form inputs (name, email, password fields)
        - Toggling UI elements (show/hide modal, dropdown, sidebar)
        - Tracking simple values (counter, likes, dark/light theme toggle)
      */}
    </div>
  );
};

export default UseStateExample;

import React, { useState, useCallback } from "react";
 /**
   * useCallback memoizes functions.
   * Prevents re-creation of same function on every render.
   */

// Child component that accepts a callback
function Child({ onClick }) {
  console.log("Child rendered"); // logs only when callback changes
  return <button onClick={onClick}>Child Button</button>;
}

export default function UseCallbackExample() {
  const [count, setCount] = useState(0);

  // useCallback returns a memoized version of the function
  // It prevents unnecessary re-renders of child components
  const handleClick = useCallback(() => {
    console.log("Child button clicked");
  }, []); // stable reference

  return (
    <div>
      <h3>useCallback Example</h3>
      <p>Parent count: {count}</p>

      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <Child onClick={handleClick} />
    </div>
  );
}

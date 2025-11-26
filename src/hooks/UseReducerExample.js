import React, { useReducer } from "react";
/**
 * useReducer is an alternative to useState for complex state logic.
 * Syntax: const [state, dispatch] = useReducer(reducer, initialState)
 */
// Reducer function (like Redux reducer)
function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "decrement": return { count: state.count - 1 };
    case "reset": return { count: 0 };
    default: return state;
  }
}

export default function UseReducerExample() {
  // useReducer gives state and dispatch function
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <h3>useReducer Example</h3>
      <p>Count: {state.count}</p>

      {/* Dispatch different actions */}
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

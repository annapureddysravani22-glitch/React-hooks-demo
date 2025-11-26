import React, { useRef } from "react";
  /**
   * useRef returns a mutable object {current: value}
   * It doesn’t re-render the component when updated.
   * Useful for: accessing DOM nodes, storing values between renders.
   */
export default function UseRefExample() {
  // useRef stores a mutable reference that persists between renders
  const inputRef = useRef();

  return (
    <div>
      <h3>useRef Example</h3>

      {/* Attach ref to input element */}
      <input ref={inputRef} placeholder="Type here" />

      {/* Access DOM element directly */}
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </div>
  );
}

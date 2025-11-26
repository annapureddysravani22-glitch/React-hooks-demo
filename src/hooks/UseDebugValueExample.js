import React, { useState, useDebugValue } from "react";

// Custom hook with debug label
function useAuthStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // useDebugValue is visible in React DevTools for debugging
  useDebugValue(isLoggedIn ? "Logged In" : "Logged Out");

  return [isLoggedIn, setIsLoggedIn];
}

export default function UseDebugValueExample() {
   /**
   * useDebugValue is for debugging custom hooks in React DevTools.
   */
  const [isLoggedIn, setIsLoggedIn] = useAuthStatus();

  return (
    <div>
      <h3>useDebugValue Example</h3>
      <p>Status: {isLoggedIn ? "Logged In" : "Logged Out"}</p>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>Toggle</button>
    </div>
  );
}

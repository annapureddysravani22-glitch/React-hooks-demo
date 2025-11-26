import React, { createContext, useContext } from "react";
/**
 * useContext allows sharing data between components without props drilling.
 * We create a Context and use it in children.
 */

// 1. Create context
const UserContext = createContext();

function Profile() {
  // 2. Consume context using useContext
  const user = useContext(UserContext);
  return <p>Hello, {user.name}!</p>;
}

export default function UseContextExample() {
  return (
    // 3. Provide context value
    <UserContext.Provider value={{ name: "Chandra" }}>
      <h3>useContext Example</h3>
      <Profile />
    </UserContext.Provider>
  );
}

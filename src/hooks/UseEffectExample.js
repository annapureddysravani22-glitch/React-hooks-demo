import React, { useState, useEffect } from "react";

const UseEffectExample = () => {
  /**
   * useEffect is used for side effects in React.
   * Side effects = tasks outside React’s render cycle like:
   * - Fetching data from APIs
   * - Subscribing/unsubscribing (event listeners, sockets)
   * - Updating document title
   *
   * Syntax: useEffect(() => { ... }, [dependencies]);
   * - dependencies [] → effect runs once (like componentDidMount)
   * - dependencies [var] → effect runs when var changes
   * - no dependencies → effect runs on every render
   */

  const [count, setCount] = useState(0);

  // Update document title whenever count changes
  useEffect(() => {
    document.title = `Clicked ${count} times`;
    console.log("Effect ran: updating title");
  }, [count]);

  return (
    <div>
      <h2>useEffect Example</h2>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click Me</button>

      {/*
        ✅ Real-world use cases of useEffect:
        - Fetch data when component loads
        - Listen for window resize, scroll
        - Start/stop timers or intervals
      */}
    </div>
  );
};

export default UseEffectExample;

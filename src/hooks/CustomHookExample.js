import React, { useState, useEffect } from "react";
/**
 * Custom Hook = a function that uses other hooks.
 * Useful for reusing logic across components.
 */

// Custom hook: fetch data from API
function useFetch(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url).then(res => res.json()).then(setData);
  }, [url]); // fetch again if URL changes

  return data;
}

export default function CustomHookExample() {
  // Reuse logic via custom hook
  const users = useFetch("https://jsonplaceholder.typicode.com/users");

  return (
    <div>
      <h3>Custom Hook Example</h3>
      {!users ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {users.map(u => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

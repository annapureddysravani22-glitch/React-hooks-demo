import React, { useState, useMemo } from "react";
  /**
   * useMemo memoizes (caches) expensive calculations.
   * Runs only when dependencies change.
   */
export default function UseMemoExample() {
  const [num, setNum] = useState(0);

  // useMemo caches expensive calculations until dependency changes
  const squared = useMemo(() => {
    console.log("Calculating square...");
    return num * num;
  }, [num]); // recompute only when num changes

  return (
    <div>
      <h3>useMemo Example</h3>
      <input
        type="number"
        value={num}
        onChange={e => setNum(Number(e.target.value))}
      />
      <p>Square: {squared}</p>
    </div>
  );
}

import React, { useId } from "react";
 /**
   * useId generates unique IDs for accessibility and forms.
   */

export default function UseIdExample() {
  // useId generates unique IDs (great for forms & accessibility)
  const id = useId();

  return (
    <div>
      <h3>useId Example</h3>
      <label htmlFor={id}>Name: </label>
      <input id={id} type="text" />
    </div>
  );
}

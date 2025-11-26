import React, { useRef, forwardRef, useImperativeHandle } from "react";

// Forward ref to custom component
const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  // Expose only selected methods to parent
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
  }));

  return <input ref={inputRef} {...props} />;
});

export default function UseImperativeHandleExample() {
    /**
   * useImperativeHandle customizes what ref exposes.
   * Used with forwardRef for controlled component APIs.
   */
  const ref = useRef();

  return (
    <div>
      <h3>useImperativeHandle Example</h3>
      <CustomInput ref={ref} placeholder="Type something" />
      {/* Calls the exposed method from child */}
      <button onClick={() => ref.current.focus()}>Focus</button>
    </div>
  );
}

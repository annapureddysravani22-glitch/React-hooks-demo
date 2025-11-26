import React, { useLayoutEffect, useRef } from "react";
  /**
   * useLayoutEffect is similar to useEffect,
   * but runs synchronously after DOM mutations.
   * Useful for reading layout and re-rendering before painting.
   */
export default function UseLayoutEffectExample() {
  const boxRef = useRef();

  // useLayoutEffect runs synchronously after DOM mutation but before painting
  useLayoutEffect(() => {
    boxRef.current.style.color = "red";
  }, []);

  return <h3 ref={boxRef}>useLayoutEffect Example</h3>;
}

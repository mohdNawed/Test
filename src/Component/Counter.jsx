import { useState } from "react";
function Counter() {
  let [count, setCount] = useState(100);
  let degree = "Hello";
  return (
    <>
      <h3>I completed {degree}</h3>
      <h1>Counter : {count}</h1>
      <button
        onClick={() => {
          setCount(count - 1);
        }}
      >
        Updated
      </button>
    </>
  );
}
export default Counter;

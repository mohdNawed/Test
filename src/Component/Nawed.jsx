import { useState } from "react";
const Counter = () => {
  //   const [count, setCount] = useState(0);
  //   const degree = "MCA";
  //   return (
  //     // <>
  //     //   <h1>Counter{count}</h1>
  //     //   <button
  //     //     onClick={() => {
  //     //       setCount(count + 1);
  //     //     }}
  //     //   >
  //     //     Updated
  //     //   </button>
  //     //   <h3>I completed {degree}</h3>
  //     // </>
  //   );
};

function Nawed() {
  const [count, setCount] = useState(0);

  const degree = "MCA";
  return (
    <>
      <h3>My completed {degree}</h3>
      <h1>Counter : {count}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Updated
      </button>
      {/* <h3>I completed {degree}</h3> */}
    </>
  );
}
export default Nawed;

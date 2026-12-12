// Activity A — a working counter with useState
import { useState } from "react";

function Counter() {
  // [current value, function to update it] = useState(initial value)
  const [count, setCount] = useState(0);

  function addThree() {
    // Updater form: c is always the LATEST value, so this really adds 3.
    // setCount(count + 1) three times would only add 1 (count is a snapshot).
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  function showSnapshot() {
    console.log("before:", count);
    setCount(count + 1);
    console.log("after:", count); // SAME value — state updates on the next render
  }

  return (
    <div>
      <h2>Count: {count}</h2>
      <button type="button" onClick={() => setCount(count + 1)}>+1</button>
      <button type="button" onClick={() => setCount(count - 1)}>−1</button>
      <button type="button" onClick={() => setCount(0)}>Reset</button>
      <button type="button" onClick={addThree}>+3 (updater)</button>
      <button type="button" onClick={showSnapshot}>Log snapshot</button>
    </div>
  );
}

export default Counter;

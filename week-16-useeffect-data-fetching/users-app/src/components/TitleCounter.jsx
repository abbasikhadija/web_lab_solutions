// Activity A — sync the tab title with useEffect
import { useState, useEffect } from "react";

function TitleCounter() {
  const [n, setN] = useState(0);

  // Effect runs AFTER render. [n] = run on mount and whenever n changes.
  // Remove [n] to see it run after EVERY render; [] would run only once on mount.
  useEffect(() => {
    document.title = `Count: ${n}`;
    console.log("Effect ran, n is", n);
  }, [n]);

  console.log("Component rendered, n is", n);

  return (
    <div>
      <h2>Count: {n}</h2>
      <button type="button" onClick={() => setN(n + 1)}>Add 1</button>
      <p>Look at the browser tab title.</p>
    </div>
  );
}

export default TitleCounter;

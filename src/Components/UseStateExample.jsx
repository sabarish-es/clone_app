import { useState } from "react";

function UseStateExample() {
  const [count, setCount] = useState(0);

  return (
    <section className="example">
      <h2>1. useState - Store and update data</h2>
      <p>Example: Counter application.</p>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </section>
  );
}

export default UseStateExample;

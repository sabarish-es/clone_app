import { memo, useCallback, useState } from "react";

const IncrementButton = memo(function IncrementButton({ onIncrement }) {
  console.log("IncrementButton rendered");

  return <button onClick={onIncrement}>Increment count</button>;
});

function UseCallbackExample() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const increment = useCallback(() => {
    setCount((currentCount) => currentCount + 1);
  }, []);

  return (
    <section className="example">
      <h2>7. useCallback - Remember functions</h2>
      <p>Example: Keep the same increment function between renders.</p>
      <h3>Count: {count}</h3>
      <IncrementButton onIncrement={increment} />
      <div>
        <button onClick={() => setMessage("You clicked the message button.")}>
          Update message
        </button>
        <p>{message}</p>
      </div>
    </section>
  );
}

export default UseCallbackExample;

import { useEffect, useState } from "react";

function UseEffectExample() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      setSeconds((previousSeconds) => previousSeconds + 1);
    }, 1000);

    // Cleanup: stop the timer when this component is removed.
    return () => clearInterval(timerId);
  }, []);

  return (
    <section className="example">
      <h2>2. useEffect - Perform actions</h2>
      <p>Example: A timer that starts when the component appears.</p>
      <h3>{seconds} seconds</h3>
    </section>
  );
}

export default UseEffectExample;

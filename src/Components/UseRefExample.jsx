import { useRef } from "react";

function UseRefExample() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  function clearInput() {
    inputRef.current.value = "";
    inputRef.current.focus();
  }

  return (
    <section className="example">
      <h2>3. useRef - Access HTML elements</h2>
      <p>Example: Focus or clear an input box.</p>
      <input ref={inputRef} type="text" placeholder="Enter your name" />
      <button onClick={focusInput}>Focus input</button>
      <button onClick={clearInput}>Clear input</button>
    </section>
  );
}

export default UseRefExample;

import { useReducer } from "react";

function balanceReducer(balance, action) {
  switch (action.type) {
    case "deposit":
      return balance + 500;
    case "withdraw":
      return balance >= 500 ? balance - 500 : balance;
    case "reset":
      return 1000;
    default:
      return balance;
  }
}

function UseReducerExample() {
  const [balance, dispatch] = useReducer(balanceReducer, 1000);

  return (
    <section className="example">
      <h2>5. useReducer - Manage complex state</h2>
      <p>Example: Bank account with deposit and withdraw actions.</p>
      <h3>Balance: ₹{balance}</h3>
      <button onClick={() => dispatch({ type: "deposit" })}>Deposit ₹500</button>
      <button
        onClick={() => dispatch({ type: "withdraw" })}
        disabled={balance < 500}
      >
        Withdraw ₹500
      </button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </section>
  );
}

export default UseReducerExample;

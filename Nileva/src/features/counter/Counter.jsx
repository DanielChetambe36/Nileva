import { useSelector, useDispatch } from "react-redux";

import {
  increment,
  decrement,
  reset,
  incrementByAmount,
} from "./counterSlice";

import { useState } from "react";

const Counter = () => {

  // Read Redux state
  const count = useSelector((state) => state.counter.value);

  // Dispatch actions
  const dispatch = useDispatch();

  // Local input state
  const [amount, setAmount] = useState("");

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial",
      }}
    >
      <h1>Redux Counter App</h1>

      <h2>{count}</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <button onClick={() => dispatch(increment())}>
          Increment
        </button>

        <button onClick={() => dispatch(decrement())}>
          Decrement
        </button>

        <button onClick={() => dispatch(reset())}>
          Reset
        </button>
      </div>

      <div>
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button
          onClick={() =>
            dispatch(incrementByAmount(Number(amount)))
          }
        >
          Add Amount
        </button>
      </div>
    </div>
  );
};

export default Counter;
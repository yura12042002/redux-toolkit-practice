import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// Подсказка: actions надо импортировать из ../slices/counterSlice.js
import { increment, decrement, setStep, addByAmount, reset } from "../slices/counterSlice.js";

const CounterPanel = () => {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.counterStore.value);
  const step = useSelector((state) => state.counterStore.step);

  const [amount, setAmount] = useState(10);

  return (
    <div>
      <div data-testid="value" style={{ fontSize: 42, fontWeight: 700 }}>
        {value}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button data-testid="inc" onClick={() => dispatch(increment())}>
          +step
        </button>
        <button data-testid="dec" onClick={() => dispatch(decrement())}>
          -step
        </button>
        <button data-testid="reset" onClick={() => dispatch(reset())}>
          Reset
        </button>
      </div>

      <div style={{ marginTop: 16 }}>
        <label style={{ display: "block", marginBottom: 6 }}>
          Step:
          <input
            data-testid="step-input"
            type="number"
            value={step}
            onChange={(e) => dispatch(setStep({ step: Number(e.target.value) }))}
            style={{ marginLeft: 8, width: 100 }}
          />
        </label>
      </div>

      <div style={{ marginTop: 12 }}>
        <label style={{ display: "block", marginBottom: 6 }}>
          Amount:
          <input
            data-testid="amount-input"
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            style={{ marginLeft: 8, width: 100 }}
          />
        </label>
        <button
          data-testid="add-amount"
          onClick={() => dispatch(addByAmount({ amount }))}
        >
          Add amount
        </button>
      </div>
    </div>
  );
};

export default CounterPanel;

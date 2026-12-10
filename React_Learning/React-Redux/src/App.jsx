import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  decrement,
  increment,
  multiply,
  divide,
  incrementByAmount,
} from "./features/counterSlice";
import "./App.css";

function App() {
  const count = useSelector((state) => state.counter.value);
   const dispatch = useDispatch();

  return (
    <main className="app-shell">
      <section className="counter-card">
        <div className="counter-content">
          <p className="eyebrow">YOUR LITTLE SPACE TO</p>
          <h1>Make it count.</h1>
          <p className="subtitle">
            One tap at a time. Keep your momentum going.
          </p>

          <div className="count-display">
            <span className="count-label">CURRENT COUNT</span>
            <output className="count-value">{count}</output>
          </div>

          <div className="counter-controls">
            <button
              className="counter-button secondary"
              type="button"
              onClick={() => dispatch(decrement())}
            >
              <span>−</span>
            </button>

            <button
              className="counter-button primary"
              type="button"
              onClick={() => dispatch(increment())}
            >
              <span>+</span>
              <span className="button-text">Add 1</span>
            </button>
            <button
              className="counter-button primary"
              type="button"
              onClick={() => dispatch(multiply())}
            >
              Multiply
            </button>
            <button
              className="counter-button primary"
              type="button"
              onClick={() => dispatch(divide())}
            >
              Divide
            </button>
            <button
              className="counter-button primary"
              type="button"
              onClick={() => dispatch(incrementByAmount(5))}
            >
              Add Five
            </button>
            <button
              className="counter-button primary"
              type="button"
              onClick={() => dispatch(incrementByAmount(10))}
            >
              Add 10
            </button>
          </div>
        </div>
      </section>

      <p className="page-note">A simple counter for your everyday wins.</p>
    </main>
  );
}

export default App;

import { useState, useEffect } from "react";
import "./App.css";
import { showalert } from "./utils/alert";

function App() {
  const [count, setCount] = useState(0);
  const [messageCount, setMessageCount] = useState(0);
  const [showbtn, setShowbtn] = useState(false);

  useEffect(() => {
    showalert("Count is changed to " + count);
  }, [count]);

  useEffect(() => {
    showalert("Count is changed by minus", "error");
  }, [messageCount]);

  return (
    <div className="container">
      <div className="card">
        <h1 className="heading">React Counter</h1>

        <p className="subtitle">Manage your counter with React</p>

        <div className="count-display">{count}</div>

        <button className="btn count-btn" onClick={() => setCount(count + 1)}>
          Plus in Count
        </button>

        <button
          className="btn minus-btn"
          onClick={() => {
            setCount(count - 1);
            setMessageCount((prev) => prev - 1);
          }}
        >
          Minus in Count
        </button>

        <div className="toggle-section">
          {showbtn ? (
            <div className="success-badge">State Value is True</div>
          ) : (
            <div className="error-badge">State Value is False</div>
          )}
        </div>

        <button className="btn toggle-btn" onClick={() => setShowbtn(!showbtn)}>
          Toggle Button
        </button>

        <button
          className="btn alert-btn"
          onClick={() => showalert("This is a custom alert!")}
        >
          Show Alert
        </button>
      </div>
    </div>
  );
}

export default App;

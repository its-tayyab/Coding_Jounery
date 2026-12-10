import { useState, useEffect, useMemo } from "react";
import Navbar from "./Components/Navbar.jsx";


function App() {
  const [nums, setNums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      const data = Array.from({ length: 30_000_000 }, (_, i) => ({
        index: i,
        magical: i === 29_000_000,
      }));
      setNums(data);
      setLoading(false);
    }, 50);
  }, []);
  const m = useMemo(() => nums.find((item) => item.magical), [nums]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">Loading...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <button onClick={() => setCount(count + 1)} className="nav-btn">
            Count Add: {count}
          </button>

          <div className="div">
            <span className="label">Magical Number</span>
            { m?.index}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

import { useState, useCallback } from "react";
import Navbar from "./components/Navbar.jsx";

function App() {
  const [count, setCount] = useState(0);
  const [adjective, setAdjective] = useState("Good");

  // const changeADJ = () => {
  //   setAdjective("Happy");
  // }
  const changeADJ = useCallback(() => {
    if (adjective === 'Good'){
         setAdjective("😭");
    }
    else {
      setAdjective('Good')
    }
  }, [adjective]);

  return (
    <>
      <Navbar adjective={adjective} changeADJ={changeADJ} />
      <div className="container">
        <div className="card">
          <button onClick={() => setCount(count + 1)} className="nav-btn">
            Count Add: {count}
          </button>
        </div>
      </div>
    </>
  );
}

export default App;

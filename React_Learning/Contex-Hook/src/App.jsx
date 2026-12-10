import { useState } from 'react'
import Navbar from './components/Navbar'
import { counterContext } from './contex'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* {yahan hum ne value State ke count ki di hai } */}
      <counterContext.Provider value={{ count, setCount }}>
        <Navbar />

        <div className="con">
          <button className="btn" onClick={() => setCount(count + 1)}>
            ADD INTO COUNT
            <b>Current Count: {count}</b>
          </button>
        </div>
      </counterContext.Provider>
    </>
  );
}

export default App

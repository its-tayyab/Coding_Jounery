import { useState, useRef, useEffect } from "react";
import Navbar from "./components/Navbar";

function App() {
  const [count, setCount] = useState(0);
  const [form, setForm] = useState({
    email: "",
    phone: "",
  });
  useEffect(() => {
   ref2.current =  ref2.current + 1;
  });
  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value });
  };

  const a = useRef(0);
  const ref2 = useRef(0);

  return (
    <>
      <Navbar logoText={`Tayyab Web Services  (${count})`} />
      <div className="alam">
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
        <h1>Render Count: {ref2.current}</h1>
        <p>
          Render Count se pata chale ga ke is website mein components kitne baar
          render hue hain.
        </p>
        <input type="text" name="email"  onChange={handleChange} />
        <input type="text" name="phone" onChange={handleChange} />
      </div>
    </>
  );
}

export default App;

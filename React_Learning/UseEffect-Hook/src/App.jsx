import Navbar from "./components/Navbar";
import Main from "./components/Main";
import { useEffect } from "react";

function App() {
  // Ye tab run hoga jab component first time render hoga
  useEffect(() => {
    alert("Welcome to TabBi Web Services");
  }, []);

  return (
    <>
      <Navbar />
      <Main
        title="TabBi Web Services"
        description="Let's Do Something Amazing! Or fantastic!"
      />
    </>
  );
}

export default App;

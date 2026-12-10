import React, { useContext, useState } from "react";
import { counterContext } from "../contex"; // Change to "../context" if your folder has a 't'

const Button = () => {
  const value = useContext(counterContext);

  return (
    <div>
      {/* If counter is an object like { count: 0 }, change {counter} to {counter.count} */}
      <button onClick={() => value.setCount(count => count + 1)} className="nav-btn">
        Count Is {value.count}
      </button>
    </div>
  );
};

export default Button;

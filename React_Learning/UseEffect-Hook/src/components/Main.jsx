import React, { useState, useEffect } from "react";

const Main = (props) => {
  const [count, setCount] = useState(0);

  // Ye tab run hoga jab count update hoga
  useEffect(() => {
    if (count > 0) {
      alert("Count Was Updated");
    }
  }, [count]);

  return (
    <main id="home">
      <div>
        <h1
          style={{ color: "#111827", textAlign: "center", paddingTop: "2rem" }}
        >
          {props.title}
        </h1>
        <p style={{ color: "#111827", textAlign: "center" }}>
          {props.description}
        </p>
      </div>

      <div
        style={{
          color: "#111827",
          textAlign: "center",
          fontSize: "1.25rem",
          fontWeight: "600",
          marginTop: "1rem",
        }}
      >
        Count is {count}
      </div>

      <button
        style={{
          backgroundColor: "#2bb69a",
          color: "#fff",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
          margin: "2rem auto",
          display: "flex",
          justifyContent: "center",
        }}
        onClick={() => setCount(count + 1)}
      >
        Click Me
      </button>
    </main>
  );
};

export default Main;

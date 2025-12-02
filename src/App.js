import React from "react";
import CounterCard from "./CounterCard";

function App() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #a8edea, #fed6e3)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <CounterCard />
    </div>
  );
}

export default App;

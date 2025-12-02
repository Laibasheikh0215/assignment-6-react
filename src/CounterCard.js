import React, { useState } from "react";

function CounterCard() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        background: "white",
        padding: "30px 40px",
        borderRadius: "20px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
        textAlign: "center",
        width: "300px",
        transition: "0.3s",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Counter App</h2>

      <div
        style={{
          fontSize: "48px",
          fontWeight: "bold",
          marginBottom: "20px",
          color: "#333",
        }}
      >
        {count}
      </div>

      <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
        <button
          onClick={() => setCount(count + 1)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            border: "none",
            color: "white",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          + Increment
        </button>

        <button
          onClick={() => setCount(count - 1)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#f44336",
            border: "none",
            color: "white",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          - Decrement
        </button>
      </div>

      <button
        onClick={() => setCount(0)}
        style={{
          marginTop: "20px",
          padding: "8px 18px",
          backgroundColor: "#555",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "14px",
          transition: "0.3s",
        }}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        Reset
      </button>
    </div>
  );
}

export default CounterCard;

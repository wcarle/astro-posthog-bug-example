import { createSignal } from "solid-js";

export default function Counter() {
  const [count, setCount] = createSignal(0);

  return (
    <div style={{
      padding: "1.5rem",
      border: "2px solid #3498db",
      "border-radius": "8px",
      "background-color": "#f8f9fa",
      "text-align": "center",
      margin: "1rem 0"
    }}>
      <h3 style={{ color: "#2c3e50", "margin-bottom": "1rem" }}>
        Counter Component
      </h3>
      <div style={{
        "font-size": "2rem",
        "font-weight": "bold",
        color: "#3498db",
        margin: "1rem 0"
      }}>
        Count: {count()}
      </div>
      <div style={{ display: "flex", gap: "0.5rem", "justify-content": "center" }}>
        <button
          onClick={() => setCount(count() - 1)}
          style={{
            padding: "0.5rem 1rem",
            "font-size": "1rem",
            background: "#e74c3c",
            color: "white",
            border: "none",
            "border-radius": "4px",
            cursor: "pointer",
            "font-weight": "500"
          }}
        >
          Decrement
        </button>
        <button
          onClick={() => setCount(0)}
          style={{
            padding: "0.5rem 1rem",
            "font-size": "1rem",
            background: "#95a5a6",
            color: "white",
            border: "none",
            "border-radius": "4px",
            cursor: "pointer",
            "font-weight": "500"
          }}
        >
          Reset
        </button>
        <button
          onClick={() => setCount(count() + 1)}
          style={{
            padding: "0.5rem 1rem",
            "font-size": "1rem",
            background: "#27ae60",
            color: "white",
            border: "none",
            "border-radius": "4px",
            cursor: "pointer",
            "font-weight": "500"
          }}
        >
          Increment
        </button>
      </div>
    </div>
  );
}


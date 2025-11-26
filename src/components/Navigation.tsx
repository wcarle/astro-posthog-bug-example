import { createSignal } from "solid-js";

export default function Navigation() {
  const [currentPage, setCurrentPage] = createSignal(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  const pages = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/demo", label: "Demo" },
  ];

  return (
    <div style={{
      padding: "1.5rem",
      border: "2px solid #9b59b6",
      "border-radius": "8px",
      "background-color": "#f8f9fa",
      margin: "1rem 0"
    }}>
      <h3 style={{ color: "#2c3e50", "margin-bottom": "1rem" }}>
        Client-Side Navigation Component
      </h3>
      <p style={{ "margin-bottom": "1rem", color: "#7f8c8d" }}>
        Current page: <strong>{currentPage()}</strong>
      </p>
      <div style={{ display: "flex", gap: "0.5rem", "flex-wrap": "wrap" }}>
        {pages.map((page) => (
          <a
            href={page.path}
            onClick={(e) => {
              setCurrentPage(page.path);
            }}
            style={{
              padding: "0.5rem 1rem",
              "font-size": "1rem",
              background: currentPage() === page.path ? "#9b59b6" : "#bdc3c7",
              color: "white",
              border: "none",
              "border-radius": "4px",
              "text-decoration": "none",
              cursor: "pointer",
              "font-weight": "500",
              transition: "background 0.3s"
            }}
          >
            {page.label}
          </a>
        ))}
      </div>
    </div>
  );
}


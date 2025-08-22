import { useState } from "react";
import "./App.css";

function App() {
  const [active, setActive] = useState("Home");

  const menuItems = [
    { label: "Home", emoji: "🏠" },
    { label: "Sobre", emoji: "ℹ️" },
    { label: "Contato", emoji: "📞" },
    { label: "Perfil", emoji: "👤" },
  ];

  return (
    <div>
      <nav>
        <ul className="nav">
          {menuItems.map(({ label, emoji }) => (
            <li key={label}>
              <a
                href="#"
                className={active === label ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(label);
                }}
              >
                <span className="emoji">{emoji}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="content">
        <h2>{active}</h2>
        <p>Você está na página {active}.</p>
      </main>
    </div>
  );
}

export default App;

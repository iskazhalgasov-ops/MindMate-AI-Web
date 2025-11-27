import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={{ padding: "16px", background: "#f0f0f0" }}>
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link to="/">Главная</Link>
        <Link to="/mood">Настроение</Link>
        <Link to="/chat">Чат</Link>
        <Link to="/antistress">Антистресс</Link>
        <Link to="/stats">Статистика</Link>
      </nav>
    </header>
  );
}

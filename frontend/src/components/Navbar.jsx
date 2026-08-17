import { NavLink } from "react-router-dom";
import TriangleAccent from "./TriangleAccent";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__brand">
          <span className="navbar__mark">
            <TriangleAccent />
            <TriangleAccent className="navbar__mark-secondary" />
          </span>
          <div>
            <p className="navbar__eyebrow">FAST Soluções</p>
            <h1 className="navbar__title">Workshops</h1>
          </div>
        </div>
        <nav className="navbar__links" aria-label="Navegação principal">
          <NavLink
            to="/colaboradores"
            className={({ isActive }) => `navbar__link${isActive ? " is-active" : ""}`}
          >
            Colaboradores
          </NavLink>
          <NavLink
            to="/workshops"
            className={({ isActive }) => `navbar__link${isActive ? " is-active" : ""}`}
          >
            Workshops
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

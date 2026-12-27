import { NavLink } from "react-router-dom";

function Header({ favoriteCount }) {
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="logo">DevEvents</NavLink>
        <nav className="nav">
          <NavLink to="/">Accueil</NavLink>
          <NavLink to="/events">Événements</NavLink>
          <NavLink to="/favorites">Favoris ({favoriteCount})</NavLink>
          <NavLink to="/admin">Administration</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
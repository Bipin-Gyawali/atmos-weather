import { NavLink } from 'react-router-dom';
import { CloudSun, Sun, Moon } from 'lucide-react';

function Navbar({ theme, toggleTheme }) {
  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        <CloudSun size={30} />
        <span>Atmos</span>
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        title="Change appearance"
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>
    </header>
  );
}

export default Navbar;
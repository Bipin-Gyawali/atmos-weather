import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import useLocalStorage from './hooks/useLocalStorage';

import './App.css';

function App() {
  const [theme, setTheme] = useLocalStorage('atmos-theme', 'light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`app ${theme}-theme`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Atmos. Weather made simple.</p>
      </footer>
    </div>
  );
}

export default App;
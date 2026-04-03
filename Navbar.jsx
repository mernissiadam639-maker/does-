import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiUser, FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const links = [
    { path: '/', label: 'Accueil' },
    { path: '/shop', label: 'Boutique' },
    { path: '/about', label: 'À Propos' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container container">
        <Link to="/" className="logo">
          <span className="logo-dose">DOSE</span>
          <span className="logo-amall"> AMALL</span>
        </Link>

        <nav className="nav-links">
          {links.map(l => (
            <Link key={l.path} to={l.path} className={location.pathname === l.path ? 'active' : ''}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={() => navigate('/shop')}><FiSearch /></button>
          <Link to="/cart" className="icon-btn cart-btn">
            <FiShoppingBag />
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>
          {user ? (
            <div className="user-menu">
              <button className="icon-btn"><FiUser /></button>
              <div className="dropdown">
                <Link to="/profile">Mon Compte</Link>
                <Link to="/orders">Commandes</Link>
                {user.role === 'admin' && <a href="http://localhost:5174" target="_blank">Dashboard</a>}
                <button onClick={logout}>Déconnexion</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.8rem' }}>
              Connexion
            </Link>
          )}
          <button className="icon-btn mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {links.map(l => (
              <Link key={l.path} to={l.path}>{l.label}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">DOSE <span>AMALL</span></div>
            <p>L'art du parfum, redéfini. Des fragrances qui racontent une histoire.</p>
            <div className="footer-socials">
              <a href="#"><FiInstagram /></a>
              <a href="#"><FiFacebook /></a>
              <a href="#"><FiTwitter /></a>
              <a href="#"><FiMail /></a>
            </div>
          </div>
          <div className="footer-links">
            <h4>Navigation</h4>
            <Link to="/">Accueil</Link>
            <Link to="/shop">Boutique</Link>
            <Link to="/about">À Propos</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-links">
            <h4>Mon Compte</h4>
            <Link to="/login">Connexion</Link>
            <Link to="/register">Inscription</Link>
            <Link to="/orders">Commandes</Link>
            <Link to="/profile">Profil</Link>
          </div>
          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <p>Recevez nos offres exclusives.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="votre@email.com" className="form-control" />
              <button className="btn btn-gold">S'abonner</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Dose Amall. Tous droits réservés.</p>
          <div className="footer-bottom-links">
            <a href="#">Politique de confidentialité</a>
            <a href="#">Conditions d'utilisation</a>
          </div>
        </div>
      </div>
      <style>{`
        .footer { background: var(--dark-2); border-top: 1px solid rgba(201,168,76,0.15); padding: 5rem 0 2rem; }
        .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 2fr; gap: 3rem; margin-bottom: 3rem; }
        .footer-logo { font-size: 1.4rem; letter-spacing: 4px; font-weight: 700; margin-bottom: 1rem; }
        .footer-logo span { color: var(--gold); }
        .footer-brand p { color: var(--gray); font-size: 0.9rem; line-height: 1.8; max-width: 260px; }
        .footer-socials { display: flex; gap: 1rem; margin-top: 1.5rem; }
        .footer-socials a { width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; color: var(--gray); font-size: 1rem; transition: all 0.3s; }
        .footer-socials a:hover { border-color: var(--gold); color: var(--gold); background: var(--gold-dim); }
        .footer-links h4 { font-size: 0.8rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold); margin-bottom: 1.5rem; }
        .footer-links { display: flex; flex-direction: column; gap: 0.75rem; }
        .footer-links a { color: var(--gray); font-size: 0.9rem; transition: color 0.3s; }
        .footer-links a:hover { color: var(--white); }
        .footer-newsletter h4 { font-size: 0.8rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold); margin-bottom: 1rem; }
        .footer-newsletter p { color: var(--gray); font-size: 0.9rem; margin-bottom: 1rem; }
        .newsletter-form { display: flex; flex-direction: column; gap: 0.75rem; }
        .footer-bottom { border-top: 1px solid rgba(255,255,255,0.06); padding-top: 2rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
        .footer-bottom p { color: var(--gray); font-size: 0.85rem; }
        .footer-bottom-links { display: flex; gap: 1.5rem; }
        .footer-bottom-links a { color: var(--gray); font-size: 0.85rem; transition: color 0.3s; }
        .footer-bottom-links a:hover { color: var(--gold); }
        @media(max-width:768px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
        @media(max-width:480px) { .footer-grid { grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  );
}

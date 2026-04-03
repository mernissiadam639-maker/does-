import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiUser, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { items, total, dispatch } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName:'', address:'', city:'', phone:'' });
  const [loading, setLoading] = useState(false);

  const handleOrder = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Connectez-vous d\'abord'); return navigate('/login'); }
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/orders',
        { items: items.map(i => ({ product:i._id, name:i.name, image:i.images?.[0], price:i.price, quantity:i.qty })), shippingAddress: form, totalPrice: total },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      dispatch({ type:'CLEAR_CART' });
      toast.success('Commande passée avec succès! 🎉', { style:{background:'#1A1A1A',color:'#F5F0E8',border:'1px solid #C9A84C'} });
      navigate('/orders');
    } catch { toast.error('Erreur lors de la commande'); }
    setLoading(false);
  };

  return (
    <main style={{ paddingTop:'100px' }}>
      <section className="section">
        <div className="container" style={{ maxWidth:'900px' }}>
          <h1 className="section-title" style={{ marginBottom:'2rem' }}>Finaliser la <span>Commande</span></h1>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:'2rem', alignItems:'start' }}>
            <form onSubmit={handleOrder}>
              <div style={{ background:'var(--dark-2)', borderRadius:'8px', padding:'2rem', border:'1px solid rgba(255,255,255,0.05)', marginBottom:'1.5rem' }}>
                <h3 style={{ fontFamily:'var(--font-serif)', marginBottom:'1.5rem', display:'flex', alignItems:'center', gap:'0.5rem' }}><FiMapPin style={{ color:'var(--gold)' }} /> Adresse de Livraison</h3>
                <div className="form-group">
                  <label>Nom Complet</label>
                  <input className="form-control" required value={form.fullName} onChange={e => setForm({...form,fullName:e.target.value})} placeholder="Votre nom complet" />
                </div>
                <div className="form-group">
                  <label>Adresse</label>
                  <input className="form-control" required value={form.address} onChange={e => setForm({...form,address:e.target.value})} placeholder="Rue, numéro..." />
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                  <div className="form-group">
                    <label>Ville</label>
                    <input className="form-control" required value={form.city} onChange={e => setForm({...form,city:e.target.value})} placeholder="Casablanca" />
                  </div>
                  <div className="form-group">
                    <label>Téléphone</label>
                    <input className="form-control" required value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} placeholder="+212..." />
                  </div>
                </div>
              </div>
              <button type="submit" className="btn btn-gold" style={{ width:'100%', justifyContent:'center' }} disabled={loading}>
                {loading ? 'Traitement...' : <><FiCheck /> Confirmer la commande</>}
              </button>
            </form>

            <div style={{ background:'var(--dark-2)', borderRadius:'8px', padding:'2rem', border:'1px solid rgba(201,168,76,0.15)' }}>
              <h3 style={{ fontFamily:'var(--font-serif)', marginBottom:'1.5rem' }}>Votre Commande</h3>
              {items.map(i => (
                <div key={i._id} style={{ display:'flex', gap:'0.75rem', marginBottom:'1rem', alignItems:'center' }}>
                  <img src={i.images?.[0] || ''} alt={i.name} style={{ width:'50px', height:'60px', objectFit:'cover', borderRadius:'4px', background:'var(--dark-3)' }} />
                  <div style={{ flex:1 }}>
                    <p style={{ fontSize:'0.9rem' }}>{i.name}</p>
                    <p style={{ color:'var(--gray)', fontSize:'0.8rem' }}>× {i.qty}</p>
                  </div>
                  <span style={{ color:'var(--gold)', fontWeight:'600' }}>{(i.price*i.qty).toFixed(2)} DH</span>
                </div>
              ))}
              <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)', paddingTop:'1rem', marginTop:'1rem', display:'flex', justifyContent:'space-between' }}>
                <span style={{ fontFamily:'var(--font-serif)' }}>Total</span>
                <span style={{ color:'var(--gold)', fontSize:'1.3rem', fontWeight:'700' }}>{total.toFixed(2)} DH</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

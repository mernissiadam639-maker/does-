import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, dispatch, total } = useCart();
  const placeholder = 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=200&q=80';

  if (items.length === 0) return (
    <main style={{ paddingTop:'120px', minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:'1.5rem' }}>
      <FiShoppingBag size={64} style={{ color:'var(--gray)', opacity:0.4 }} />
      <h2 style={{ fontFamily:'var(--font-serif)', color:'var(--gray)' }}>Votre panier est vide</h2>
      <Link to="/shop" className="btn btn-gold">Découvrir nos parfums <FiArrowRight /></Link>
    </main>
  );

  return (
    <main style={{ paddingTop:'100px' }}>
      <section className="section">
        <div className="container">
          <h1 className="section-title" style={{ marginBottom:'2rem' }}>Mon <span>Panier</span></h1>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:'2rem', alignItems:'start' }}>
            {/* Items */}
            <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
              {items.map(item => (
                <motion.div key={item._id} layout initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                  style={{ display:'flex', gap:'1.25rem', background:'var(--dark-2)', borderRadius:'8px', padding:'1.25rem', border:'1px solid rgba(255,255,255,0.05)', alignItems:'center' }}>
                  <img src={item.images?.[0] || placeholder} alt={item.name}
                    style={{ width:'80px', height:'100px', objectFit:'cover', borderRadius:'6px' }} />
                  <div style={{ flex:1 }}>
                    <h3 style={{ fontFamily:'var(--font-serif)', fontSize:'1.1rem', marginBottom:'0.3rem' }}>{item.name}</h3>
                    <p style={{ color:'var(--gold)', fontWeight:'600' }}>{item.price?.toFixed(2)} DH</p>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                    <button className="icon-btn" onClick={() => dispatch({ type:'UPDATE_QTY', payload:{ id:item._id, qty: Math.max(1, item.qty-1) } })}>
                      <FiMinus />
                    </button>
                    <span style={{ minWidth:'30px', textAlign:'center', fontWeight:'600' }}>{item.qty}</span>
                    <button className="icon-btn" onClick={() => dispatch({ type:'UPDATE_QTY', payload:{ id:item._id, qty: item.qty+1 } })}>
                      <FiPlus />
                    </button>
                  </div>
                  <div style={{ textAlign:'right', minWidth:'100px' }}>
                    <p style={{ fontWeight:'600' }}>{(item.price * item.qty).toFixed(2)} DH</p>
                    <button className="icon-btn" style={{ color:'#F44336' }} onClick={() => dispatch({ type:'REMOVE_ITEM', payload:item._id })}>
                      <FiTrash2 />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <div style={{ background:'var(--dark-2)', borderRadius:'8px', padding:'2rem', border:'1px solid rgba(201,168,76,0.15)', position:'sticky', top:'100px' }}>
              <h3 style={{ fontFamily:'var(--font-serif)', fontSize:'1.3rem', marginBottom:'1.5rem' }}>Résumé</h3>
              {items.map(i => (
                <div key={i._id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.75rem', color:'var(--gray)', fontSize:'0.9rem' }}>
                  <span>{i.name} × {i.qty}</span>
                  <span>{(i.price * i.qty).toFixed(2)} DH</span>
                </div>
              ))}
              <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)', margin:'1.5rem 0', paddingTop:'1.5rem', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontFamily:'var(--font-serif)', fontSize:'1.1rem' }}>Total</span>
                <span style={{ color:'var(--gold)', fontSize:'1.4rem', fontWeight:'700' }}>{total.toFixed(2)} DH</span>
              </div>
              <Link to="/checkout" className="btn btn-gold" style={{ width:'100%', justifyContent:'center' }}>
                Commander <FiArrowRight />
              </Link>
              <button onClick={() => dispatch({ type:'CLEAR_CART' })} style={{ width:'100%', marginTop:'0.75rem', padding:'0.75rem', background:'none', border:'1px solid rgba(244,67,54,0.3)', color:'#F44336', borderRadius:'4px', cursor:'pointer', fontSize:'0.85rem' }}>
                Vider le panier
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

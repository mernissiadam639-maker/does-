import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { dispatch } = useCart();

  const addToCart = (e) => {
    e.preventDefault();
    dispatch({ type: 'ADD_ITEM', payload: product });
    toast.success(`${product.name} ajouté au panier`, {
      style: { background: '#1A1A1A', color: '#F5F0E8', border: '1px solid #C9A84C' }
    });
  };

  const placeholder = `https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80`;

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Link to={`/product/${product._id}`}>
        <div className="img-wrapper">
          <img src={product.images?.[0] || placeholder} alt={product.name} loading="lazy" />
          {product.isFeatured && <span className="badge badge-gold" style={{ position:'absolute', top:'12px', left:'12px' }}>Vedette</span>}
          <div className="card-actions">
            <button className="btn btn-gold" style={{ flex:1, justifyContent:'center' }} onClick={addToCart}>
              <FiShoppingBag /> Panier
            </button>
            <Link to={`/product/${product._id}`} className="btn btn-outline" style={{ padding:'0.85rem' }}>
              <FiEye />
            </Link>
          </div>
        </div>
        <div className="card-body">
          <p style={{ fontSize:'0.75rem', color:'var(--gray)', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'0.4rem' }}>
            {product.category}
          </p>
          <h3 className="card-name">{product.name}</h3>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'0.75rem' }}>
            <span className="card-price">{product.price?.toFixed(2)} DH</span>
            <span style={{ fontSize:'0.8rem', color:'var(--gray)' }}>{product.volume}ml</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

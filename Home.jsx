import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FiArrowRight, FiStar } from 'react-icons/fi';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.7 } }),
};

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products/featured')
      .then(r => setFeatured(r.data))
      .catch(() => setFeatured([]));
  }, []);

  const testimonials = [
    { name: 'Amina B.', text: 'Des fragrances incomparables. Dose Amall est dans une catégorie à part.', rating: 5 },
    { name: 'Yassine M.', text: 'Qualité exceptionnelle, livraison rapide. Je recommande vivement!', rating: 5 },
    { name: 'Sofia L.', text: 'Mon parfum de référence. L\'emballage est magnifique aussi.', rating: 5 },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <motion.p className="subtitle" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
            Collection Exclusive 2024
          </motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}>
            L'Art du <span>Parfum</span><br />Redéfini
          </motion.h1>
          <motion.p className="hero-desc" variants={fadeUp} initial="hidden" animate="visible" custom={2}>
            Découvrez des fragrances uniques, créées pour ceux qui osent se démarquer.
          </motion.p>
          <motion.div className="hero-actions" variants={fadeUp} initial="hidden" animate="visible" custom={3}>
            <Link to="/shop" className="btn btn-gold">Découvrir <FiArrowRight /></Link>
            <Link to="/about" className="btn btn-outline">Notre Histoire</Link>
          </motion.div>
        </div>
        <style>{`
          .hero { min-height: 100vh; display: flex; align-items: center; position: relative; overflow: hidden; }
          .hero-bg { position: absolute; inset: 0; background: linear-gradient(135deg, #0A0A0A 0%, #1a1205 50%, #0A0A0A 100%); }
          .hero-bg::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.12) 0%, transparent 60%); }
          .hero-content { position: relative; z-index: 1; padding: 8rem 0 4rem; }
          .hero-content h1 { font-family: var(--font-serif); font-size: clamp(3rem, 7vw, 6rem); line-height: 1.1; margin-bottom: 1.5rem; }
          .hero-content h1 span { color: var(--gold); font-style: italic; }
          .hero-desc { max-width: 520px; color: var(--gray-light); font-size: 1.1rem; line-height: 1.8; margin-bottom: 2.5rem; }
          .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }
        `}</style>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--dark-2)', borderTop: '1px solid rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
        <div className="container" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', textAlign:'center', padding:'3rem 0' }}>
          {[['500+','Parfums'], ['50k+','Clients'], ['15+','Ans d\'expertise'], ['4.9★','Note Moyenne']].map(([n, l]) => (
            <motion.div key={l} initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}>
              <div style={{ fontSize:'2.2rem', fontFamily:'var(--font-serif)', color:'var(--gold)', fontWeight:'700' }}>{n}</div>
              <div style={{ fontSize:'0.8rem', color:'var(--gray)', textTransform:'uppercase', letterSpacing:'1.5px', marginTop:'0.25rem' }}>{l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="section">
        <div className="container">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <p className="subtitle">Sélection Exclusive</p>
            <h2 className="section-title">Parfums <span>Vedettes</span></h2>
            <div className="divider" />
          </motion.div>
          <div className="products-grid" style={{ marginTop:'3rem' }}>
            {featured.length > 0
              ? featured.map(p => <ProductCard key={p._id} product={p} />)
              : [1,2,3,4].map(i => <div key={i} className="product-card" style={{ height:'380px', background:'var(--dark-2)', animation:'pulse 2s infinite' }} />)
            }
          </div>
          <div style={{ textAlign:'center', marginTop:'3rem' }}>
            <Link to="/shop" className="btn btn-outline">Voir Tout <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* Story */}
      <section style={{ background:'var(--dark-2)', padding:'100px 0' }}>
        <div className="container" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'5rem', alignItems:'center' }}>
          <motion.div initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.8 }}>
            <div style={{ position:'relative' }}>
              <img src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&q=80" alt="Story" style={{ borderRadius:'8px', width:'100%' }} />
              <div style={{ position:'absolute', bottom:'-30px', right:'-30px', background:'var(--dark-3)', border:'1px solid rgba(201,168,76,0.2)', borderRadius:'8px', padding:'1.5rem', maxWidth:'220px' }}>
                <div style={{ fontSize:'2rem', color:'var(--gold)', fontFamily:'var(--font-serif)', fontWeight:'700' }}>15+</div>
                <div style={{ fontSize:'0.85rem', color:'var(--gray)' }}>Années d'expertise en parfumerie</div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.8 }}>
            <p className="subtitle">Notre Histoire</p>
            <h2 className="section-title">L'Excellence du <span>Parfum Marocain</span></h2>
            <div className="divider" />
            <p style={{ color:'var(--gray)', lineHeight:'1.9', marginBottom:'1.5rem' }}>
              Dose Amall est née d'une passion profonde pour l'art de la parfumerie. Chaque fragrance est le résultat d'un travail minutieux, alliant les traditions marocaines aux techniques modernes.
            </p>
            <p style={{ color:'var(--gray)', lineHeight:'1.9', marginBottom:'2rem' }}>
              Nos parfumeurs sélectionnent les ingrédients les plus rares du monde pour créer des expériences olfactives uniques et mémorables.
            </p>
            <Link to="/about" className="btn btn-gold">En Savoir Plus <FiArrowRight /></Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <motion.div style={{ textAlign:'center', marginBottom:'3rem' }} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <p className="subtitle">Avis Clients</p>
            <h2 className="section-title">Ce qu'ils <span>Disent</span></h2>
            <div className="divider" style={{ margin:'1.5rem auto' }} />
          </motion.div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'1.5rem' }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.15 }}
                style={{ background:'var(--dark-2)', border:'1px solid rgba(201,168,76,0.1)', borderRadius:'8px', padding:'2rem' }}>
                <div style={{ display:'flex', gap:'4px', marginBottom:'1rem' }}>
                  {Array(t.rating).fill(0).map((_, j) => <FiStar key={j} style={{ color:'var(--gold)', fill:'var(--gold)' }} />)}
                </div>
                <p style={{ color:'var(--gray-light)', lineHeight:'1.8', marginBottom:'1.5rem', fontStyle:'italic' }}>"{t.text}"</p>
                <div style={{ fontWeight:'600', color:'var(--gold)' }}>{t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

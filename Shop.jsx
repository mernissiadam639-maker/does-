import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(true);
      axios.get('http://localhost:5000/api/products', {
        params: { search, category: category||undefined, sort: sort||undefined, page, limit: 12 }
      }).then(r => {
        setProducts(r.data.products);
        setTotalPages(r.data.pages);
      }).finally(() => setLoading(false));
    }, 400);
    return () => clearTimeout(timeout);
  }, [search, category, sort, page]);

  const reset = () => { setSearch(''); setCategory(''); setSort(''); setPage(1); };

  return (
    <main style={{ paddingTop:'100px' }}>
      <section style={{ background:'var(--dark-2)', borderBottom:'1px solid rgba(201,168,76,0.1)', padding:'3rem 0' }}>
        <div className="container">
          <h1 className="section-title">Notre <span>Boutique</span></h1>
          <p style={{ color:'var(--gray)', marginTop:'0.5rem' }}>Découvrez notre collection complète de parfums</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop:'3rem' }}>
        <div className="container">
          {/* Filters */}
          <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap', marginBottom:'2.5rem', alignItems:'center' }}>
            <div style={{ position:'relative', flex:'1', minWidth:'200px' }}>
              <FiSearch style={{ position:'absolute', left:'1rem', top:'50%', transform:'translateY(-50%)', color:'var(--gray)' }} />
              <input className="form-control" placeholder="Rechercher un parfum..." value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
                style={{ paddingLeft:'2.75rem' }} />
            </div>
            <select className="form-control" value={category} onChange={e => { setCategory(e.target.value); setPage(1); }} style={{ maxWidth:'160px' }}>
              <option value="">Toutes catégories</option>
              <option value="men">Homme</option>
              <option value="women">Femme</option>
              <option value="unisex">Unisexe</option>
            </select>
            <select className="form-control" value={sort} onChange={e => setSort(e.target.value)} style={{ maxWidth:'160px' }}>
              <option value="">Trier par</option>
              <option value="price_asc">Prix ↑</option>
              <option value="price_desc">Prix ↓</option>
              <option value="rating">Note</option>
            </select>
            {(search || category || sort) && (
              <button className="btn btn-outline" onClick={reset} style={{ gap:'0.4rem' }}><FiX /> Réinitialiser</button>
            )}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="products-grid">
              {Array(8).fill(0).map((_, i) => (
                <div key={i} style={{ height:'380px', background:'var(--dark-2)', borderRadius:'8px', animation:'pulse 2s infinite' }} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div style={{ textAlign:'center', padding:'5rem', color:'var(--gray)' }}>
              <FiFilter size={48} style={{ marginBottom:'1rem', opacity:0.4 }} />
              <p>Aucun produit trouvé.</p>
            </div>
          ) : (
            <div className="products-grid">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display:'flex', justifyContent:'center', gap:'0.5rem', marginTop:'3rem' }}>
              {Array(totalPages).fill(0).map((_, i) => (
                <button key={i} onClick={() => setPage(i+1)}
                  className={`btn ${page === i+1 ? 'btn-gold' : 'btn-outline'}`}
                  style={{ padding:'0.5rem 1rem', minWidth:'42px' }}>
                  {i+1}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

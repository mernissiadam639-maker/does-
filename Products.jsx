import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiPackage } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: 'unisex', volume: 100, stock: 0, isFeatured: false
  });

  const config = {
    headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem('user'))?.token}` }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data.products);
      setLoading(false);
    } catch (err) {
      toast.error('Error fetching products');
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/products/${editingId}`, form, config);
        toast.success('Product updated');
      } else {
        await axios.post('http://localhost:5000/api/products', form, config);
        toast.success('Product created');
      }
      setShowModal(false);
      setEditingId(null);
      setForm({ name: '', description: '', price: '', category: 'unisex', volume: 100, stock: 0, isFeatured: false });
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving product');
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Delete this product?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`, config);
        toast.success('Product deleted');
        fetchProducts();
      } catch (err) {
        toast.error('Error deleting product');
      }
    }
  };

  return (
    <div>
      <div className="table-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>Products Inventory</h2>
          <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>{products.length} perfumes in catalog</p>
        </div>
        <button className="btn btn-gold" onClick={() => setShowModal(true)}>
          <FiPlus /> Add Product
        </button>
      </div>

      <div className="table-card" style={{ marginTop: '1.5rem' }}>
        {loading ? <div className="spinner" /> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '40px', height: '40px', background: 'var(--dark-3)', borderRadius: '4px', overflow: 'hidden' }}>
                        <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=100'} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <span style={{ fontWeight: 500 }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                  <td style={{ fontWeight: 600, color: 'var(--gold)' }}>{p.price} DH</td>
                  <td>{p.stock} units</td>
                  <td>
                    <span className={`status ${p.stock > 0 ? 'status-delivered' : 'status-cancelled'}`}>
                      {p.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => { setEditingId(p._id); setForm(p); setShowModal(true); }}>
                        <FiEdit2 />
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteProduct(p._id)}>
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
              <button className="icon-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product Name</label>
                <input className="form-control" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-control" rows="3" value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Price (DH)</label>
                  <input type="number" className="form-control" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select className="form-control" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="unisex">Unisex</option>
                  </select>
                </div>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Stock</label>
                  <input type="number" className="form-control" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Volume (ml)</label>
                  <input type="number" className="form-control" value={form.volume} onChange={e => setForm({...form, volume: e.target.value})} required />
                </div>
              </div>
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({...form, isFeatured: e.target.checked})} id="isFeatured" />
                <label htmlFor="isFeatured" style={{ margin: 0 }}>Featured Product</label>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="btn btn-gold" style={{ flex: 1 }}>{editingId ? 'Update' : 'Create'}</button>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;

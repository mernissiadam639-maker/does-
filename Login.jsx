import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiLock, FiChevronRight, FiShield } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      
      if (data.role !== 'admin') {
        toast.error('Access denied. Admin only.');
        setLoading(false);
        return;
      }
      
      localStorage.setItem('user', JSON.stringify(data));
      toast.success('Welcome to Admin Panel');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at center, #1a1a1a 0%, #0a0a0a 100%)' }}>
      <div style={{ maxWidth: '400px', width: '90%', padding: '2.5rem', background: 'var(--dark-2)', borderRadius: '12px', border: '1px solid rgba(201,168,76,0.15)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '12px', background: 'var(--gold-dim)', color: 'var(--gold)', marginBottom: '1rem', fontSize: '1.5rem' }}>
            <FiShield />
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Admin Portal</h1>
          <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>Sign in to manage your empire.</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <div style={{ position: 'relative' }}>
              <FiMail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
              <input 
                type="email" 
                className="form-control" 
                style={{ paddingLeft: '2.75rem' }} 
                placeholder="admin@doseamall.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <FiLock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
              <input 
                type="password" 
                className="form-control" 
                style={{ paddingLeft: '2.75rem' }} 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-gold" 
            style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }} 
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Enter Dashboard'} <FiChevronRight />
          </button>
        </form>
        
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <a href="http://localhost:5173" style={{ fontSize: '0.8rem', color: 'var(--gray)', textDecoration: 'underline' }}>Back to main store</a>
        </div>
      </div>
    </div>
  );
};

export default Login;

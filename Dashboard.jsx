import React, { useState, useEffect } from 'react';
import { FiTrendingUp, FiShoppingBag, FiUsers, FiDollarSign } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import axios from 'axios';

const data = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 2780 },
  { name: 'May', sales: 1890 },
  { name: 'Jun', sales: 2390 },
  { name: 'Jul', sales: 3490 },
];

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    revenue: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        
        const [pRes, oRes, uRes] = await Promise.all([
          axios.get('http://localhost:5000/api/products', config),
          axios.get('http://localhost:5000/api/orders', config),
          axios.get('http://localhost:5000/api/users', config)
        ]);
        
        const revenue = oRes.data.reduce((acc, order) => acc + order.totalPrice, 0);
        
        setStats({
          products: pRes.data.total || 0,
          orders: oRes.data.length || 0,
          users: uRes.data.length || 0,
          revenue: revenue || 0,
        });
      } catch (err) {
        console.error('Error fetching stats:', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', marginBottom: '0.5rem' }}>Dashboard</h1>
        <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Welcome back, here's what's happening today.</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card gold">
          <div className="stat-icon" style={{ color: 'var(--gold)' }}><FiDollarSign /></div>
          <div className="stat-value">{stats.revenue.toLocaleString()} DH</div>
          <div className="stat-label">Total Revenue</div>
          <div className="stat-change up">+ 12.5%</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon" style={{ color: 'var(--blue)' }}><FiShoppingBag /></div>
          <div className="stat-value">{stats.orders}</div>
          <div className="stat-label">Total Orders</div>
          <div className="stat-change up">+ 8.2%</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon" style={{ color: 'var(--green)' }}><FiBox /></div>
          <div className="stat-value">{stats.products}</div>
          <div className="stat-label">Active Products</div>
          <div className="stat-change">+ {stats.products}</div>
        </div>
        <div className="stat-card red">
          <div className="stat-icon" style={{ color: 'var(--red)' }}><FiUsers /></div>
          <div className="stat-value">{stats.users}</div>
          <div className="stat-label">Total Users</div>
          <div className="stat-change up">+ 4</div>
        </div>
      </div>
      
      <div className="charts-grid">
        <div className="chart-card">
          <h3 className="chart-title">Revenue Overview</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="var(--gray)" fontSize={12} />
                <YAxis stroke="var(--gray)" fontSize={12} />
                <Tooltip 
                  contentStyle={{ background: 'var(--dark-3)', border: '1px solid var(--gold-dim)', color: '#fff' }}
                  itemStyle={{ color: 'var(--gold)' }}
                />
                <Bar dataKey="sales" fill="var(--gold)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="chart-card">
          <h3 className="chart-title">Performance</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="var(--gray)" fontSize={12} />
                <YAxis stroke="var(--gray)" fontSize={12} />
                <Tooltip 
                  contentStyle={{ background: 'var(--dark-3)', border: '1px solid var(--gold-dim)', color: '#fff' }}
                  itemStyle={{ color: 'var(--gold)' }}
                />
                <Line type="monotone" dataKey="sales" stroke="var(--gold)" strokeWidth={2} dot={{ fill: 'var(--gold)', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// Mock icon component for when FiBox is not imported
const FiBox = () => <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;

export default Dashboard;

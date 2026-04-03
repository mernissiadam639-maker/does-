import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiGrid, FiBox, FiShoppingBag, FiUsers, FiLogOut, FiSettings } from 'react-icons/fi';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        DOSE <span>AMALL</span>
        <div className="sidebar-badge">Admin Panel</div>
      </div>
      
      <nav className="sidebar-nav">
        <div className="sidebar-section">Main</div>
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
          <FiGrid /> Dashboard
        </NavLink>
        
        <div className="sidebar-section">Inventory</div>
        <NavLink to="/products" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FiBox /> Products
        </NavLink>
        
        <div className="sidebar-section">Customers</div>
        <NavLink to="/orders" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FiShoppingBag /> Orders
        </NavLink>
        <NavLink to="/users" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FiUsers /> Users
        </NavLink>
        
        <div className="sidebar-section">System</div>
        <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FiSettings /> Settings
        </NavLink>
      </nav>
      
      <div className="sidebar-footer">
        <button onClick={handleLogout} className="nav-item" style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }}>
          <FiLogOut /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

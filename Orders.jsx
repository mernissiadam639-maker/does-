import React, { useState, useEffect } from 'react';
import { FiEye, FiDownload, FiCheckCircle, FiTrash2, FiClock } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewingOrder, setViewingOrder] = useState(null);

  const config = {
    headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem('user'))?.token}` }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders', config);
      setOrders(res.data);
      setLoading(false);
    } catch (err) {
      toast.error('Error fetching orders');
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status }, config);
      toast.success(`Order status updated to ${status}`);
      fetchOrders();
    } catch (err) {
      toast.error('Error updating status');
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'processing': return 'status-processing';
      case 'shipped': return 'status-shipped';
      case 'delivered': return 'status-delivered';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  };

  return (
    <div>
      <div className="table-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>Orders Management</h2>
          <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>{orders.length} total orders placed</p>
        </div>
      </div>

      <div className="table-card" style={{ marginTop: '1.5rem' }}>
        {loading ? <div className="spinner" /> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id}>
                  <td><code style={{ fontSize: '0.75rem', color: 'var(--gray-light)' }}>#{o._id.slice(-8).toUpperCase()}</code></td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{o.user?.name || 'Guest'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>{o.user?.email || o.shippingAddress?.phone}</div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                      <FiClock size={12} />
                      {new Date(o.createdAt).toLocaleDateString('fr-FR')}
                    </div>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--gold)' }}>{o.totalPrice?.toFixed(2)} DH</td>
                  <td>
                    <span className={`status ${getStatusClass(o.status)}`} style={{ textTransform: 'capitalize' }}>
                      {o.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => setViewingOrder(o)}>
                        <FiEye /> View
                      </button>
                      <select 
                        className="form-control" 
                        style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem', width: '120px' }}
                        value={o.status}
                        onChange={(e) => updateStatus(o._id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {viewingOrder && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '640px' }}>
            <div className="modal-header">
              <h3>Order Details #{viewviewingOrder._id.slice(-8).toUpperCase()}</h3>
              <button className="icon-btn" onClick={() => setViewingOrder(null)}>&times;</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
              <div>
                <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem' }}>Customer Details</h4>
                <p style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}><strong>Name:</strong> {viewingOrder.shippingAddress?.fullName}</p>
                <p style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}><strong>Email:</strong> {viewingOrder.user?.email}</p>
                <p style={{ fontSize: '0.9rem' }}><strong>Phone:</strong> {viewingOrder.shippingAddress?.phone}</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem' }}>Shipping Address</h4>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                  {viewingOrder.shippingAddress?.address}<br />
                  {viewingOrder.shippingAddress?.city}
                </p>
              </div>
            </div>
            
            <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>Order Items</h4>
            <div style={{ background: 'var(--dark-3)', borderRadius: '8px', overflow: 'hidden', marginBottom: '2rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ textAlign: 'left', background: 'rgba(255,255,255,0.03)' }}>
                    <th style={{ padding: '0.75rem', fontSize: '0.75rem' }}>Product</th>
                    <th style={{ padding: '0.75rem', fontSize: '0.75rem' }}>Price</th>
                    <th style={{ padding: '0.75rem', fontSize: '0.75rem' }}>Qty</th>
                    <th style={{ padding: '0.75rem', fontSize: '0.75rem', textAlign: 'right' }}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {viewingOrder.items?.map((item, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ padding: '0.75rem', fontSize: '0.85rem' }}>{item.name}</td>
                      <td style={{ padding: '0.75rem', fontSize: '0.85rem' }}>{item.price} DH</td>
                      <td style={{ padding: '0.75rem', fontSize: '0.85rem' }}>{item.quantity}</td>
                      <td style={{ padding: '0.75rem', fontSize: '0.85rem', textAlign: 'right', fontWeight: 600 }}>{(item.price * item.quantity).toFixed(2)} DH</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ padding: '1rem', textAlign: 'right', background: 'rgba(201,168,76,0.05)' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--gray)', marginRight: '1rem' }}>Grand Total</span>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gold)' }}>{viewingOrder.totalPrice?.toFixed(2)} DH</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-gold" style={{ flex: 1 }} onClick={() => updateStatus(viewingOrder._id, 'shipped')}>Mark as Shipped</button>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setViewingOrder(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;

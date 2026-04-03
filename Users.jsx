import React, { useState, useEffect } from 'react';
import { FiUser, FiMail, FiTrash2, FiShield, FiUserPlus, FiMoreVertical } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const config = {
    headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem('user'))?.token}` }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users', config);
      setUsers(res.data);
      setLoading(false);
    } catch (err) {
      toast.error('Error fetching users');
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const deleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`http://localhost:5000/api/users/${id}`, config);
        toast.success('User deleted successfully');
        fetchUsers();
      } catch (err) {
        toast.error('Error deleting user');
      }
    }
  };

  const updateRole = async (id, role) => {
    try {
      await axios.put(`http://localhost:5000/api/users/${id}`, { role }, config);
      toast.success('User role updated');
      fetchUsers();
    } catch (err) {
      toast.error('Error updating role');
    }
  };

  return (
    <div>
      <div className="table-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>Users Management</h2>
          <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>{users.length} registered users</p>
        </div>
        <button className="btn btn-gold">
          <FiUserPlus /> Invite User
        </button>
      </div>

      <div className="table-card" style={{ marginTop: '1.5rem' }}>
        {loading ? <div className="spinner" /> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--dark-3)', border: '1px solid var(--gold-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', fontWeight: 600 }}>
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{u.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`status ${u.role === 'admin' ? 'status-delivered' : 'status-processing'}`} style={{ textTransform: 'capitalize', fontSize: '0.7rem' }}>
                      <FiShield style={{ marginRight: '0.2rem' }} size={10} /> {u.role}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--gray-light)' }}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <span className="status status-delivered" style={{ fontSize: '0.7rem' }}>Active</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        className="btn btn-outline btn-sm" 
                        onClick={() => updateRole(u._id, u.role === 'admin' ? 'user' : 'admin')}
                        title="Toggle Admin Role"
                      >
                        <FiShield /> {u.role === 'admin' ? 'Revoke' : 'Make Admin'}
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteUser(u._id)}>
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
    </div>
  );
};

export default Users;

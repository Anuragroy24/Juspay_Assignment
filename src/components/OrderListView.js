import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './OrderListView.css';

const ORDERS = [
  { id: '#CM9801', user: { name: 'Natali Craig', avatar: '👩' }, project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress', statusColor: 'blue' },
  { id: '#CM9802', user: { name: 'Kate Morrison', avatar: '👩' }, project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete', statusColor: 'green' },
  { id: '#CM9803', user: { name: 'Drew Cano', avatar: '👨' }, project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending', statusColor: 'sky' },
  { id: '#CM9804', user: { name: 'Orlando Diggs', avatar: '👨' }, project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved', statusColor: 'gold' },
  { id: '#CM9805', user: { name: 'Andi Lane', avatar: '👩' }, project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2023', status: 'Rejected', statusColor: 'gray' },
];

const statusColorMap = {
  blue: '#6366F1',
  green: '#22C55E',
  sky: '#38BDF8',
  gold: '#FBBF24',
  gray: '#6B7280',
};

const OrderListView = () => {
  const { isDark } = useTheme();
  return (
    <div className={`order-list-container ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="order-list-header">
        <div>
          <h2>Order List</h2>
        </div>
        <div className="order-list-controls">
          <button className="order-control-btn">+</button>
          <button className="order-control-btn" style={{fontWeight:'bold'}}>&#8645;</button>
          <input className="order-list-search" placeholder="Search" />
        </div>
      </div>

      <table className="order-list-table">
        <thead>
          <tr>
            <th></th>
            <th>Order ID</th>
            <th>User</th>
            <th>Project</th>
            <th>Address</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {ORDERS.concat(ORDERS).map((order, idx) => (
            <tr key={idx}>
              <td><input type="checkbox" /></td>
              <td>{order.id}</td>
              <td>
                <span className="order-avatar">{order.user.avatar}</span>
                <span className="order-username">{order.user.name}</span>
              </td>
              <td>{order.project}</td>
              <td>{order.address}</td>
              <td>{order.date}</td>
              <td><span className="order-status-badge" style={{background: statusColorMap[order.statusColor]}}>{order.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="order-pagination">
        <button className="order-page-btn">{'<'} </button>
        {[1,2,3,4,5].map(n => <button className="order-page-num" key={n}>{n}</button>)}
        <button className="order-page-btn"> {'>'}</button>
      </div>
    </div>
  );
};

export default OrderListView;

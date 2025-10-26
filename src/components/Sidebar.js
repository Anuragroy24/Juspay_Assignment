import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './Sidebar.css';

const Sidebar = ({ onSectionChange, activeSection = 'default' }) => {
  const { isDark } = useTheme();

  return (
    <div className={`sidebar ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="sidebar-header">
        <h2>ByeWind</h2>
      </div>
      
      <div className="sidebar-content">
        <div className="sidebar-section">
          <h3>Favorites</h3>
          <ul>
            <li>
              <span className="icon">📊</span>
              <span>Overview</span>
            </li>
            <li>
              <span className="icon">📁</span>
              <span>Projects</span>
            </li>
          </ul>
        </div>

        <div className="sidebar-section">
          <h3>Dashboards</h3>
          <ul>
            <li className={activeSection === 'default' ? 'active' : ''} style={{cursor:'pointer'}} onClick={() => onSectionChange && onSectionChange('default')}>
              <span className="icon">📊</span>
              <span>Default</span>
            </li>
            <li>
              <span className="icon">🛒</span>
              <span>eCommerce</span>
            </li>
            <li>
              <span className="icon">📁</span>
              <span>Projects</span>
            </li>
            <li>
              <span className="icon">🎓</span>
              <span>Online Courses</span>
            </li>
            <li onClick={() => onSectionChange && onSectionChange('orders')} className={activeSection === 'orders' ? 'active' : ''} style={{cursor:'pointer'}}>
              <span className="icon">📋</span>
              <span>Order List</span>
            </li>
          </ul>
        </div>

        <div className="sidebar-section">
          <h3>Pages</h3>
          <ul>
            <li>
              <span className="icon">👤</span>
              <span>User Profile</span>
            </li>
            <li>
              <span>Overview</span>
            </li>
            <li>
              <span>Projects</span>
            </li>
            <li>
              <span>Campaigns</span>
            </li>
            <li>
              <span>Documents</span>
            </li>
            <li>
              <span>Followers</span>
            </li>
          </ul>
        </div>

        <div className="sidebar-section">
          <ul>
            <li>
              <span className="icon">👤</span>
              <span>Account</span>
            </li>
            <li>
              <span className="icon">🏢</span>
              <span>Corporate</span>
            </li>
            <li>
              <span className="icon">📝</span>
              <span>Blog</span>
            </li>
            <li>
              <span className="icon">👥</span>
              <span>Social</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

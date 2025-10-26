import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './StatCard.css';

const StatCard = ({ title, value, change, isPositive, icon }) => {
  const { isDark } = useTheme();

  return (
    <div className={`stat-card ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="stat-header">
        <h3>{title}</h3>
      </div>
      <div className="stat-content">
        <div className="stat-value">{value}</div>
        <div className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
          <span className="change-icon">{icon}</span>
          <span>{change}</span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;

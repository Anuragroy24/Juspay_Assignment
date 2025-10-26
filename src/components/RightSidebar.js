import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './RightSidebar.css';

const RightSidebar = () => {
  const { isDark } = useTheme();

  const notifications = [
    { text: 'You have a bug that needs...', time: 'Just now', icon: '⚠️', type: 'warning' },
    { text: 'New user registered', time: '59 minutes ago', icon: '✅', type: 'success' },
    { text: 'You have a bug that needs...', time: '12 hours ago', icon: '⚠️', type: 'warning' },
    { text: 'Andi Lane subscribed to you', time: 'Today, 11:59 AM', icon: '👤', type: 'info' }
  ];

  const activities = [
    { text: 'You have a bug that needs...', time: 'Just now', icon: '⚠️', type: 'warning' },
    { text: 'Released a new version', time: '59 minutes ago', icon: '✅', type: 'success' },
    { text: 'Submitted a bug', time: '12 hours ago', icon: '⚠️', type: 'warning' },
    { text: 'Modified A data in Page X', time: 'Today, 11:59 AM', icon: '📄', type: 'info' },
    { text: 'Deleted a page in Project X', time: 'Feb 2, 2023', icon: '🗑️', type: 'danger' }
  ];

  const contacts = [
    { name: 'Natali Craig', avatar: '👩' },
    { name: 'Drew Cano', avatar: '👨' },
    { name: 'Orlando Diggs', avatar: '👨' },
    { name: 'Andi Lane', avatar: '👩' },
    { name: 'Kate Morrison', avatar: '👩' },
    { name: 'Koray Okumus', avatar: '👨' }
  ];

  return (
    <div className={`right-sidebar ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="sidebar-section">
        <h3>Notifications</h3>
        <div className="notification-list">
          {notifications.map((notification, index) => (
            <div key={index} className="notification-item">
              <span className={`notification-icon ${notification.type}`}>
                {notification.icon}
              </span>
              <div className="notification-content">
                <p>{notification.text}</p>
                <span className="notification-time">{notification.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3>Activities</h3>
        <div className="activity-list">
          {activities.map((activity, index) => (
            <div key={index} className="activity-item">
              <span className={`activity-icon ${activity.type}`}>
                {activity.icon}
              </span>
              <div className="activity-content">
                <p>{activity.text}</p>
                <span className="activity-time">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3>Contacts</h3>
        <div className="contact-list">
          {contacts.map((contact, index) => (
            <div key={index} className="contact-item">
              <span className="contact-avatar">{contact.avatar}</span>
              <span className="contact-name">{contact.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;

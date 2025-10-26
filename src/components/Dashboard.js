import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import MainContent from './MainContent';
import RightSidebar from './RightSidebar';
import './Dashboard.css';

const Dashboard = () => {
  const { isDark } = useTheme();
  const [section, setSection] = useState('default'); // 'default' or 'orders'

  return (
    <div className={`dashboard ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <Sidebar onSectionChange={setSection} activeSection={section} />
      <div className="main-layout">
        <TopNav />
        <div className="content-area">
          <MainContent section={section} />
          <RightSidebar />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

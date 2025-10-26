import React from 'react';
import { useTheme } from '../context/ThemeContext';
import StatCard from './StatCard';
import ChartCard from './ChartCard';
import TableCard from './TableCard';
import './MainContent.css';

const OrderListView = React.lazy(() => import('./OrderListView'));

const MainContent = ({ section = 'default' }) => {
  const { isDark } = useTheme();

  if (section === 'orders') {
    return (
      <React.Suspense fallback={<div style={{color:'#fff',padding:'2rem'}}>Loading Order List...</div>}>
        <OrderListView />
      </React.Suspense>
    );
  }

  const statCards = [
    {
      title: 'Customers',
      value: '3,781',
      change: '+11.01%',
      isPositive: true,
      icon: '↗'
    },
    {
      title: 'Orders',
      value: '1,219',
      change: '-0.03%',
      isPositive: false,
      icon: '↘'
    },
    {
      title: 'Revenue',
      value: '$695',
      change: '+15.03%',
      isPositive: true,
      icon: '↗'
    },
    {
      title: 'Growth',
      value: '30.1%',
      change: '+6.08%',
      isPositive: true,
      icon: '↗'
    }
  ];

  return (
    <div className={`main-content ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="content-grid">
        {/* Left Side - Stat Cards in 2x2 Grid */}
        <div className="stats-section" style={{ gridColumn: 'span 6' }}>
          <div className="stats-grid">
            {statCards.map((card, index) => (
              <div key={index} className="stat-card-wrapper">
                <StatCard {...card} />
              </div>
            ))}
          </div>
        </div>
        
        {/* Right Side - Projections vs Actuals Chart */}
        <div className="chart-wrapper" style={{ gridColumn: 'span 6' }}>
          <ChartCard
            title="Projections vs Actuals"
            type="bar"
            data={[
              { month: 'Jan', projections: 15, actuals: 12 },
              { month: 'Feb', projections: 18, actuals: 20 },
              { month: 'Mar', projections: 22, actuals: 25 },
              { month: 'Apr', projections: 25, actuals: 28 },
              { month: 'May', projections: 28, actuals: 30 },
              { month: 'Jun', projections: 30, actuals: 32 }
            ]}
          />
        </div>
        
         {/* Revenue Line Chart - 75% width (9 columns) */}
         <div className="chart-wrapper revenue-chart" style={{ gridColumn: 'span 9' }}>
           <ChartCard
             title="Revenue"
             type="line"
             data={[
               { month: 'Jan', current: 15, previous: 18 },
               { month: 'Feb', current: 18, previous: 20 },
               { month: 'Mar', current: 22, previous: 25 },
               { month: 'Apr', current: 25, previous: 28 },
               { month: 'May', current: 28, previous: 30 },
               { month: 'Jun', current: 30, previous: 32 }
             ]}
             legend={[
               { label: 'Current Week $58,211', color: '#3B82F6' },
               { label: 'Previous Week $88,788', color: '#3B82F6', style: 'dashed' }
             ]}
           />
         </div>
         
         {/* Revenue by Location - 25% width (3 columns) */}
         <div className="chart-wrapper location-chart" style={{ gridColumn: 'span 3' }}>
           <ChartCard
             title="Revenue by Location"
             type="map"
             data={[
               { location: 'New York', value: 72, coordinates: [-74.005974, 40.712776], color: '#8B5CF6' },
               { location: 'San Francisco', value: 39, coordinates: [-122.419418, 37.774929], color: '#10B981' },
               { location: 'Sydney', value: 25, coordinates: [151.2099, -33.865143], color: '#F59E0B' },
               { location: 'Singapore', value: 61, coordinates: [103.8198, 1.3521], color: '#EF4444' }
             ]}
           />
         </div>
        
         {/* Top Selling Products Table - 75% width (9 columns) */}
         <div className="table-wrapper products-table" style={{ gridColumn: 'span 9' }}>
           <TableCard
             title="Top Selling Products"
             headers={['Name', 'Price', 'Quantity', 'Amount']}
             data={[
               { name: 'ASOS Ridley High Waist', price: '$79.49', quantity: 82, amount: '$6,518.18' },
               { name: 'Marco Lightweight Shirt', price: '$128.50', quantity: 37, amount: '$4,754.50' },
               { name: 'Half Sleeve Shirt', price: '$39.99', quantity: 64, amount: '$2,559.36' },
               { name: 'Lightweight Jacket', price: '$20.00', quantity: 184, amount: '$3,680.00' },
               { name: 'Marco Shoes', price: '$79.49', quantity: 64, amount: '$1,965.81' }
             ]}
           />
         </div>
         
         {/* Total Sales Donut Chart - 25% width (3 columns) */}
         <div className="chart-wrapper sales-chart" style={{ gridColumn: 'span 3' }}>
           <ChartCard
             title="Total Sales"
             type="donut"
             data={[
               { name: 'Direct', value: 300.56, color: '#3B82F6' },
               { name: 'Affiliate', value: 135.18, color: '#10B981' },
               { name: 'Sponsored', value: 154.02, color: '#8B5CF6' },
               { name: 'E-mail', value: 48.96, color: '#F59E0B' }
             ]}
             centerValue="38.6%"
           />
         </div>
      </div>
    </div>
  );
};

export default MainContent;

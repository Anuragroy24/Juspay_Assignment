import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import './ChartCard.css';

const ChartCard = ({ title, type, data, legend, centerValue }) => {
  const { isDark } = useTheme();

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#404040' : '#E0E0E0'} />
              <XAxis dataKey="month" stroke={isDark ? '#E0E0E0' : '#333333'} />
              <YAxis stroke={isDark ? '#E0E0E0' : '#333333'} />
              <Tooltip contentStyle={{
                backgroundColor: isDark ? '#2C2C2C' : '#FFFFFF',
                border: isDark ? '1px solid #404040' : '1px solid #E0E0E0',
                color: isDark ? '#E0E0E0' : '#333333'
              }} />
              <Bar dataKey="projections" fill="#404040" />
              <Bar dataKey="actuals" fill="#6366F1" />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#404040' : '#E0E0E0'} />
              <XAxis dataKey="month" stroke={isDark ? '#E0E0E0' : '#333333'} />
              <YAxis stroke={isDark ? '#E0E0E0' : '#333333'} />
              <Tooltip contentStyle={{
                backgroundColor: isDark ? '#2C2C2C' : '#FFFFFF',
                border: isDark ? '1px solid #404040' : '1px solid #E0E0E0',
                color: isDark ? '#E0E0E0' : '#333333'
              }} />
              <Line type="monotone" dataKey="current" stroke="#3B82F6" strokeWidth={2} />
              <Line type="monotone" dataKey="previous" stroke="#3B82F6" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'donut':
        return (
          <div className="donut-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fontSize="12" fontWeight="bold" fill={isDark ? '#E0E0E0' : '#333333'}>
                  {centerValue}
                </text>
              </PieChart>
            </ResponsiveContainer>
          </div>
        );
      
      case 'map':
        // Visual customization to match user's reference image
        const locationData = [
          { location: 'New York', value: 72 },
          { location: 'San Francisco', value: 39 },
          { location: 'Sydney', value: 25 },
          { location: 'Singapore', value: 61 },
        ];
        // Marker positions on (w=152, h=70) SVG, rough visual fit for reference
        const markers = [
          { cx: 42, cy: 29 }, // New York
          { cx: 23, cy: 29 }, // San Francisco
          { cx: 120, cy: 52 }, // Sydney
          { cx: 111, cy: 34 }, // Singapore
        ];
        return (
          <div className="map-container" style={{padding:0}}>
            <div className="world-map" style={{height:70, display:'flex', justifyContent:'center', background:'none', boxShadow:'none'}}> 
              <svg width="152" height="70" viewBox="0 0 152 70" fill="none" className="world-map-svg" style={{background:'none'}}>
                <path d="M17 34 Q31 21 48 27 Q64 37 94 22 Q110 11 131 25 Q143 38 127 44 Q113 57 72 61 Q42 63 24 43 Z" fill="#43484a"/>
                {/* Four city markers (just white circles, no highlight/glow, exactly as reference) */}
                {markers.map((m,i) => <circle key={i} cx={m.cx} cy={m.cy} r="4" fill="#dbeafe" stroke="#fff" strokeWidth="1.2" />)}
              </svg>
            </div>
            <div className="location-list" style={{gap:0,marginTop:5}}>
              {locationData.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection:'column', gap:0 }}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:'13px', margin:'2px 0 0 0',color:'#fff'}}>
                    <span>{item.location}</span>
                    <span>{item.value}K</span>
                  </div>
                  <div style={{height:3, background:'#272a2e', borderRadius:2, margin:'5px 0 6px 0', position:'relative'}}>
                    <div style={{height:'100%', width:`${(item.value / 72) * 100}%`, background:'#93c5fd', borderRadius:2}} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={`chart-card ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="chart-header">
        <h3>{title}</h3>
        {legend && (
          <div className="chart-legend">
            {legend.map((item, index) => (
              <div key={index} className="legend-item">
                <span 
                  className="legend-dot" 
                  style={{ 
                    backgroundColor: item.color,
                    borderStyle: item.style || 'solid'
                  }}
                ></span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="chart-content">
        {renderChart()}
      </div>
      {type === 'donut' && (
        <div className="donut-legend">
          {data.map((item, index) => (
            <div key={index} className="donut-legend-item">
              <span className="legend-dot" style={{ backgroundColor: item.color }}></span>
              <span>{item.name}: ${item.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChartCard;

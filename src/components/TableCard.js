import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './TableCard.css';

const TableCard = ({ title, headers, data }) => {
  const { isDark } = useTheme();

  return (
    <div className={`table-card ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="table-header">
        <h3>{title}</h3>
      </div>
      <div className="table-content">
        <table>
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index}>
                <td>{row.name}</td>
                <td>{row.price}</td>
                <td>{row.quantity}</td>
                <td>{row.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableCard;

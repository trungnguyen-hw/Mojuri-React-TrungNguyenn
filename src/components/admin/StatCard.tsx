import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  iconClass: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, iconClass }) => {
  return (
    <div className="stat-card">
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
      </div>
      <div className="stat-icon-wrapper">
        <i className={iconClass}></i>
      </div>
    </div>
  );
};

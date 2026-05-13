import React from 'react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="dashboard-layout" style={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
      {children}
    </div>
  );
};

export default DashboardLayout;

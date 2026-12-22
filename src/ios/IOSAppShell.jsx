import React from 'react';
import IOSHeader from './IOSHeader';
import IOSBottomNav from './IOSBottomNav';
import './ios-app.css';

const IOSAppShell = ({ children }) => {
  return (
    <div className="ios-app-shell">
      <IOSHeader />

      <div className="ios-app-content">
        {children}
      </div>

      <IOSBottomNav />
    </div>
  );
};

export default IOSAppShell;
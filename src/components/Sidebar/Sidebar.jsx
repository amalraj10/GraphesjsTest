import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="header-main">
          <h1>Design Studio</h1>
          <p>Drag & drop to build your page</p>
        </div>
      </div>
      
      <div className="sidebar-content">
        <div className="blocks-section">
          <div className="section-title">
            <span>Layout</span>
          </div>
          <div id="app-blocks" className="blocks-container"></div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
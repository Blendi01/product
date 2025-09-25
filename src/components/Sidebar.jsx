import React from 'react'
import './Sidebar.css'
const Sidebar = ({ isOpen, toggleSidebar, onNavigate }) => {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      {isOpen && (
        <div className="sidebar-content">
          <h2>My dev</h2>
          <ul>
            <li onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>Products</li>
            <li onClick={() => onNavigate('about')} style={{ cursor: 'pointer' }}>Gallery</li>
            <li onClick={() => onNavigate('generalinfo')} style={{ cursor: 'pointer' }}>General Info</li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default Sidebar

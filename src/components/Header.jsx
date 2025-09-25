import React, { useState } from 'react'
import './Header.css'

const Header = ({ toggleSidebar }) => {
  const [searchOpen, setSearchOpen] = useState(false)

  const toggleSearch = () => {
    setSearchOpen(!searchOpen)
  }

  return (
    <header className="app-header">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar} aria-label="Toggle sidebar">☰</button>
      </div>

      <div className="header-right">
        <button className="search-toggle-btn" onClick={toggleSearch} input type="text" placeholder="Search product" aria-label="Open search">
          🔍
        </button>
        <button className="grid-btn" aria-label="Apps grid">☷</button>
        <button className="notification-btn" aria-label="Notifications">
          🔔<span className="notification-count">5</span>
        </button>
        <div className="user-profile">
          <img src="https://i.pravatar.cc/40" alt="User Avatar" className="avatar" />
          <span className="user-name">User Name</span>
        </div>
      </div>
    </header>
  )
}

export default Header

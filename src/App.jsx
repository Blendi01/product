import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Products from './components/Products'
import About from './components/About'
import Generalinfo from './components/Generalinfo'
import Header from './components/Header'
import './App.css'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedImages, setSelectedImages] = useState([])

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const handleNavigate = (page) => {
    setCurrentPage(page)
    if (!sidebarOpen) {
      setSidebarOpen(true)
    }
  }

  const handleAboutNext = (images) => {
    setSelectedImages(images)
    setCurrentPage('generalinfo')
  }

  const handleGeneralinfoBack = () => {
    setCurrentPage('about')
  }

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <Products />
      case 'about':
        return <About onNext={handleAboutNext} />
      case 'generalinfo':
        return <Generalinfo selectedImages={selectedImages} onBack={handleGeneralinfoBack} />
      default:
        return <Products />
    }
  }

  return (
    <>
      <Header toggleSidebar={toggleSidebar} />
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} onNavigate={handleNavigate} />
      <div className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`}>
        {renderContent()}
      </div>
    </>
  )
}

export default App

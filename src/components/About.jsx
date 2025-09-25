import React, { useState } from 'react'
import './About.css'

const About = ({ onNext }) => {
  const [selectedImages, setSelectedImages] = useState([])

  const handleImageChange = (e) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files)
      const filesURLs = filesArray.map(file => URL.createObjectURL(file))
      setSelectedImages(prevImages => [...prevImages, ...filesURLs])
      filesArray.forEach(file => URL.revokeObjectURL(file))
    }
  }

  const handleNextStep = () => {
    if (onNext) {
      onNext(selectedImages)
    }
  }

  return (
    <div className="about-page">
      <div className="about-container">
        <div className="left-section">
          <h2>Image</h2>
          <div className="image-upload-box multi-image-box">
            {selectedImages.length > 0 ? (
              <>
                <div className="large-image">
                  <img src={selectedImages[0]} alt="Selected" />
                </div>
                <div className="small-images-grid">
                  {selectedImages.slice(1).map((img, idx) => (
                    <img key={idx} src={img} alt={`Selected ${idx + 1}`} />
                  ))}
                  <label htmlFor="image-upload" className="add-image-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7ec8f5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <circle cx="8.5" cy="8.5" r="1.5"></circle>
                      <polyline points="21 15 16 10 5 21"></polyline>
                    </svg>
                  </label>
                </div>
              </>
            ) : (
              <label htmlFor="image-upload" className="image-upload-placeholder">
                <div className="image-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7ec8f5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
                <p>Add your image here</p>
              </label>
            )}
            <input
              type="file"
              id="image-upload"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
          </div>
          <button className="next-step-btn" onClick={handleNextStep}>
            Next Step
            <span className="arrow-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </button>
        </div>
        <div className="right-section">
          <h2>Live Preview</h2>
          <div className="live-preview-box">
            <div className="preview-illustration">
              <svg width="120" height="100" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 2C15.4 2 2 15.4 2 32s13.4 30 30 30 30-13.4 30-30S48.6 2 32 2z" fill="#d9f0ff"/>
                <path d="M40 44c-1.5 0-3-1-3-3s1.5-3 3-3 3 1 3 3-1.5 3-3 3z" fill="#7ec8f5"/>
                <path d="M24 44c-1.5 0-3-1-3-3s1.5-3 3-3 3 1 3 3-1.5 3-3 3z" fill="#7ec8f5"/>
                <path d="M32 20c-4 0-7 3-7 7v7h14v-7c0-4-3-7-7-7z" fill="#7ec8f5"/>
                <path d="M32 14c-1 0-2 .5-2 1.5S31 17 32 17s2-.5 2-1.5S33 14 32 14z" fill="#7ec8f5"/>
              </svg>
            </div>
            <p>There's nothing to preview<br/>at the moment</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About

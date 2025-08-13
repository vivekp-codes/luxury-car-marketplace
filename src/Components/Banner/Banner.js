
import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import './Banner.css';

const desktopImages = [
  '/Images/12st.png',
  '/Images/11st.png',
  '/Images/13st.png'
];

const mobileImage = '/Images/mobile-banner.png'; // 📱 Responsive image

function Banner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const history = useHistory();
  const [loading, setLoading] = useState(false);

  // ✅ Listen for screen resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ✅ Auto slideshow only on desktop
  useEffect(() => {
    if (!isMobile) {
      const interval = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % desktopImages.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isMobile]);

  const handleImageChange = (index) => {
    if (!isMobile) setCurrentIndex(index);
  };

  const handleSellClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      history.push('/create');
    }, 2000);
  };

  return (
    <div
      className="banner-wrapper"
      style={{
        backgroundImage: `url(${isMobile ? mobileImage : desktopImages[currentIndex]})`,
      }}
    >
      {/* Show dots only on desktop */}
      {!isMobile && (
        <div className="image-selector">
          {desktopImages.map((_, index) => (
            <button
              key={index}
              className={`dot-button ${index === currentIndex ? 'active' : ''}`}
              onClick={() => handleImageChange(index)}
            ></button>
          ))}
        </div>
      )}

      <div className="video-box">
        <div className="video-content">
          {loading ? (
            <div className="spinner-wrapperr">
              <div className="spinner3"></div>
            </div>
          ) : (
            <button className="sell-button" onClick={handleSellClick}>
              CLICK TO START
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Banner;

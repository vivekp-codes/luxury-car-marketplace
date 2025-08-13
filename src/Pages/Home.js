// import React from 'react';

// import Header from '../Components/Header/Header';
// import Banner from '../Components/Banner/Banner';

// import Posts from '../Components/Posts/Posts';
// import Footer from '../Components/Footer/Footer';

// function Home(props) {
//   return (
//     <div className="homeParentDiv">
//       <Header />
//       <Banner />
//       <Posts />
//       <Footer />
//     </div>
//   );
// }

// export default Home;
 

import React, { useState, useEffect } from 'react';
import { FaLaptop } from 'react-icons/fa'; // Laptop icon

import Header from '../Components/Header/Header';
import Banner from '../Components/Banner/Banner';
import Posts from '../Components/Posts/Posts';
import Footer from '../Components/Footer/Footer';

function Home() {
  const [showAlert, setShowAlert] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 1024) {
      setShowAlert(true);
    }
  }, []);

  const handleClose = () => {
    setFadeOut(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 400); // match animation duration
  };

  return (
    <div className="homeParentDiv">
      {/* Mobile Alert */}
      {showAlert && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backdropFilter: 'blur(8px)',
            background: 'rgba(0, 0, 0, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '20px',
            zIndex: 9999,
            textAlign: 'center',
            padding: '20px',
            color: '#fff',
            fontFamily: "'Inter', sans-serif",
            animation: fadeOut
              ? 'fadeOut 0.4s ease forwards'
              : 'fadeIn 0.4s ease forwards'
          }}
        >
          <FaLaptop size={80} style={{ color: '#0004ff' }} />
          <div style={{ fontSize: '18px', maxWidth: '400px', lineHeight: '1.4' }}>
            <strong style={{ fontSize: '20px', display: 'block', marginBottom: '5px' }}>
              Best Viewed on Laptop
            </strong>
            For the best browsing experience with full features and optimal display,
            please use a laptop or desktop device.
          </div>
          <button
            onClick={handleClose}
            style={{
              background: '#0004ff',
              color: '#fff',
              border: 'none',
              padding: '12px 50px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '16px',
              transition: 'all 0.3s ease'
            }}
          >
            OK
          </button>
        </div>
      )}

      <Header />
      <Banner />
      <Posts />
      <Footer />

      {/* Animation Styles */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes fadeOut {
            from { opacity: 1; transform: scale(1); }
            to { opacity: 0; transform: scale(0.95); }
          }
        `}
      </style>
    </div>
  );
}

export default Home;


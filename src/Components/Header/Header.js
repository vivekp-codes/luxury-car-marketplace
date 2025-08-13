

import React, { useContext } from 'react';
import { useHistory } from 'react-router-dom';
import './Header.css';
import { FaUserCircle } from 'react-icons/fa';
import OlxLogo from '../../assets/OlxLogo';
import { AuthContext, FirebaseContext } from '../../Store/Context';

function Header() {
  const history = useHistory();
  const { user } = useContext(AuthContext);
  const { firebase } = useContext(FirebaseContext);

  return (
    <div className="headerParentDiv">
      <div className="brandName" onClick={() => history.push('/')}> 
          <OlxLogo />
        </div>
      <div className="headerChildDiv">
        
        {/* Login / Welcome with Icon */}
        <div className="loginPagehead">
          <button
            className="login-btnhead"
            onClick={() => {
              if (!user) history.push('/login');
            }}
          >
            <FaUserCircle style={{ color: 'rgba(255, 255, 255, 1)', marginRight: '6px', fontSize: '25px' }} />
            {user ? `Heyy, ${user.displayName || user.email}` : 'Login'}
          </button>
        </div>

        {/* Logout Button */}
        {user && (
          <button
            className="logout-btnhead"
            onClick={() => {
              firebase.auth().signOut();
              history.push('/login');
            }}
          >
            Logout
          </button>
        )}

        {/* Sell Button */}
        <div
          className="sellMenu"
          onClick={() => history.push('/create')}
        >
          
          <div className="sellMenuContent">
            
            <span>+</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Header;

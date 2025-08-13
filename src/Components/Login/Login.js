
import React, { useState, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { FirebaseContext } from '../../Store/Context';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Login.css';


export default function Login() {
  const history = useHistory();
  const { firebase } = useContext(FirebaseContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingSignup, setLoadingSignup] = useState(false); // For signup loading

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    firebase.auth().signInWithEmailAndPassword(email, password)
      .then(() => {
        toast.success('Login successful!');
        setTimeout(() => {
          setLoading(false);
          history.push('/');
        }, 2000);
      })
      .catch((error) => {
        setLoading(false);
        toast.error('Login failed: ' + error.message);
      });
  };

  const handleSignupClick = () => {
    setLoadingSignup(true);
    setTimeout(() => {
      history.push('/signup');
    }, 1000); // Show spinner for a moment
  };

  return (
    <div className="authPage">
    <div className="login-container">
      <div className="glass-card  left-panel ">
        <div >
          <h1 className='welcom'>Welcome Back!</h1>
          <p className='wel-content'>Log in to your account and keep discovering amazing local deals tailored just for you.
            Continue posting ads with ease and connect instantly with buyers and sellers near you.
            Manage your listings, respond to chats, and track your activity all in one place.
            Whether you're buying, selling, or just browsing, everything you need is right here.
            Stay in control, stay connected, and never miss a great opportunity around you.
            Sign in now and make the most of your local marketplace experience.</p>
        </div>
      </div>

      <div className="glass-card  right-panel">
        <h2>Login</h2>
        <form className="login-form" onSubmit={handleLogin}>
          <div className="input-group">
            <i className="fas fa-envelope"></i>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <i className="fas fa-lock"></i>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {(loading || loadingSignup) ? (
            <div className="spinner-wrapper">
              <div className="spinner2"></div>
            </div>
          ) : (
            <>
              <button type="submit" className="login-btn">LOGIN</button>
              <button type="button" className="signup-btn" onClick={handleSignupClick}>SIGN UP</button>

              {/* addon */}

              <div className="social-login">
                <p className="or-text">Or, continue with</p>
                <div className="social-buttons">
                  <button className="social-btn google">
                    <div className='g'> 
                       Google
                    </div>
                   
                  </button>
                  <button className="social-btn facebook">
                    <div className='f'>
                       Facebook
                    </div>
                    
                  </button>
                </div>
              </div>

              {/* end */}


            </>
          )}
        </form>
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          toastClassName="custom-toast"  
        />

      </div>
    </div>
    </div>
  );
}


import React, { useState, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { FirebaseContext } from '../../Store/Context';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Signup.css';

export default function Signup() {
  const history = useHistory();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { firebase } = useContext(FirebaseContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.warn('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    firebase.auth().createUserWithEmailAndPassword(email, password)
      .then((result) => {
        const user = result.user;

        return user.updateProfile({ displayName: username }).then(() => {
          return firebase.firestore().collection('users').doc(user.uid).set({
            id: user.uid, // Document ID = user.uid
            username: username,
            email: user.email,
            phone: phone,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        });
      })
      .then(() => {
        toast.success('Signup successful!');
        setTimeout(() => {
          setLoading(false);
          history.push('/login');
        }, 2000);
      })
      .catch((error) => {
        setLoading(false);
        toast.error('Signup failed: ' + error.message);
      });
  };

  const handleLoginRedirect = () => {
    setLoading(true);
    setTimeout(() => {
      history.push('/login');
    }, 2000);
  };

  return (
    <div className="authPage">
    <div className="signup-container">
      <div className="glass-card left-panel">
        <div >
          <h1 className='welcom'>Welcome Back !</h1>
          <p className='wel-content'>Create your account to unlock all features and start posting your own ads with just a few easy steps.
            Connect and chat directly with interested buyers and trusted sellers in a smooth, hassle-free experience.
            Manage your listings anytime and stay updated with real-time notifications and messages.
            Explore a wide range of great deals tailored to your location, interests, and needs.
            Enjoy a secure, reliable, and user-friendly platform designed to make local buying and selling easier.</p>
        </div>
      </div>

      <div className="glass-card right-panel">
        <h2>Create Account</h2>
        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <i className="fas fa-user"></i>
            <input
              type="text"
              placeholder="Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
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
            <i className="fas fa-phone"></i>
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
          <div className="input-grouplock">
            <i className="fas fa-lock"></i>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <small className="password-hint">
              Use at least 7 characters with a mix of letters and numbers for a secure password.
            </small>
          </div>
          

          {loading ? (
            <div className="spinner-wrapper">
              <div className="spinner2"></div>
            </div>
          ) : (
            <>
              <button type="submit" className="signup-btn1">SIGN UP</button>
              <button type="button" className="login1-btn" onClick={handleLoginRedirect}>LOGIN</button>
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
          toastClassName="custom-toastt"  
        />
      </div>
    </div>
    </div>
  );
}

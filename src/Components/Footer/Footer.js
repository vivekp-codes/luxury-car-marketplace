import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-heading">
          <h2>Meet the Developerr</h2>
          <p>Crafted with passion by Vivek P, a self-driven developer focused on building intuitive and scalable web experiences.
            This project reflects real-world skills in frontend and backend integration, responsive UI design, and a commitment to clean,
            maintainable code.</p>
        </div>
        <a
          href="https://vivekp-codes.github.io/Vivek-portfolio/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-cta-button"
        >
          Get in Touch
        </a>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <h3>About</h3>
          <p className="justified-text">
            This self-initiated project is built using React and Firebase to showcase practical skills in full-stack development. It offers a smooth and user-friendly platform for secondhand car selling, reflecting real-world application standards with clean code, responsive design, and accessibility in mind.          </p>
        </div>

        <div className="footer-links">
          <h4>Cars</h4>
          <ul>
            <li>Luxury</li>
            <li>SUV</li>
            <li>Hatchback</li>
            <li>Electric</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Careers</li>
            <li>Support</li>
          </ul>
        </div>

        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
            <i className="fab fa-x-twitter"></i>
            <i className="fab fa-linkedin-in"></i>
            <i className="fab fa-telegram-plane"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-github"></i>
            <i className="fab fa-youtube"></i>
            <i className="fab fa-discord"></i>
            <i className="fab fa-reddit"></i>
            <i className="fab fa-medium"></i>
          </div>
        </div>

        <div className="footer-tech">
          <h4>Technologies Used</h4>
          <div className="tech-section">
            <div className="tech-card">
              <img src="https://www.svgrepo.com/show/452092/react.svg" alt="React" />
              <p>React</p>
            </div>
            <div className="tech-card">
              <img src="https://www.svgrepo.com/show/353735/firebase.svg" alt="Firebase" />
              <p>Firebase</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} vivekp-codes | This is a self-learning project .</p>
      </div>
    </footer>
  );
}

export default Footer;

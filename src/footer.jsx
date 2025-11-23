
import logo from "./assets/Logo.gif"
import './sec2.css'
import "./home.css";
import Home from './news.jsx'



export default function sec2() {
 

  return (


<div>

    <div>
<Home/>
    </div>

    <section className="clients-section">
      <h2 className="clients-title">
        Our Trusted <span>Partners</span>
      </h2>
      <p className="clients-subtitle">
        Brands that trusted Bytech to deliver high-quality digital solutions
      </p>

      <div className="clients-grid">
        <div className="client-card">
          <img src={logo} alt="Client Logo" />
        </div>

        <div className="client-card">
          <img src={logo} alt="Client Logo" />
        </div>

        <div className="client-card">
          <img src={logo} alt="Client Logo" />
        </div>

        <div className="client-card">
          <img src={logo} alt="Client Logo" />
        </div>
      </div>
    </section>


    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-section">
          <h2 className="footer-logo">Byte<span style={{ color: "#6eabda" }}>ch</span></h2>
          <p className="footer-desc">
            Innovative digital solutions that empower your business to grow, transform, and succeed.
          </p>
        </div>

        {/* Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#news">News</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <ul>
            <li>Email: info@bytech.com</li>
            <li>Phone: +962 7X XXX XXXX</li>
            <li>Location: Amman, Jordan</li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="footer-social">
            <a href="#"><i className="fa-brands fa-facebook"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
            <a href="#"><i className="fa-brands fa-linkedin"></i></a>
            <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Bytech. All Rights Reserved.
      </div>
    </footer>


</div>






  )
}



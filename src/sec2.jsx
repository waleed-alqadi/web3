
import logo from "./assets/Logo.gif"
import './sec2.css'
import "./home.css";
import Home from './home.jsx'



export default function sec2() {
 

  return (


<div>

    <div>
<Home/>
    </div>
    <section id="G1" className="title container">
        <div className="row">
          <div className="col-md-12">
            <h1>
              <span style={{ color: "#6eabdabf" }}> Bytech</span> ABOUT
            </h1>
            <div className="seperator"></div>
          </div>
        </div>
      </section>
  
 <div className="about-section">
  <div className="about-container">
    <div className="about-image">
      <img src={logo} alt="Company Logo" />
    </div>
    <div className="about-text">
      <h2>About Us</h2>
      <p>
      Founded in Jordan, Bytech is a full-service technology company that delivers innovative digital
solutions for diverse industries. Our expertise combines cutting-edge technology, creativity, and
strategic thinking to help clients achieve measurable growth and digital excellence.
      </p>
      <button className="learn-more-btn">Learn More</button>
    </div>
  </div>
</div>



</div>






  )
}



import { useState } from "react";
import First from './tst1.jsx';
import "./home.css";

export default function Home() {
  // State للتحكم بالبوب اب لكل بطاقة
  const [popupIndex, setPopupIndex] = useState(null);

  // بيانات البطاقات
  const cards = [
    {
      title: "Publishing Solutions",
      preview:(  <>
      
    We specialize in transforming educational and publishing content
    <br /> into fully interactive digital experiences. 
      
      
      </>) ,
    details: (
  <>
    Our publishing services include:
    <br />
    1- Interactive Books
    <br />
    2- Animation & Video Integration for learning materials
    <br />
    3-Cloud-based book systems and secure LMS integrations
    <br />
    4-AI-powered tools for digital publishing and content management
  </>
)
    },
    {
      title: "IT Solutions",
      preview: (<>
      Our IT division provides robust, scalable,<br /> and intelligent systems tailored to your organization’s needs.
      
      </>),
      details:(<>
      We develop: 
      <br />
      1. Web and mobile applications using advanced frameworks    <br />
      2. AI applications  <br />
      3. Cloud infrastructure and data management systems <br/>
      4.Custom software for educational and enterprise solutions
      
      
      
      
      
      
      </>)
    },{
      title: "Social Media Services",
      preview:(  <>
      
    We build and manage your online presence with a strategic approach that aligns    <br />  with your brand
goals.
 
      
      
      </>) ,
    details: (
  <>
   Our services include:
    <br />
    1- Social media strategy and content planning
    <br />
    2- Creative design and motion graphics
    <br />
    3-Campaign management and performance analysis
    <br />
    4-SEO and digital advertising solutions
  </>
)
    }
  ];

  return (
    <div>
      <First />

      <section className="title container">
        <div className="row">
          <div className="col-md-12">
            <h1>
              <span style={{ color: "#6eabdabf" }}>Byte<span>ch</span></span> Services To Elevate Your Business
            </h1>
            <div className="seperator"></div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="row">
          {cards.map((card, index) => (
            <div key={index} className="col-md-6 item">
              <div className="item-in">
                <h4>{card.title}</h4>
                <div className="seperator"></div>
                <p>{card.preview}</p>
                <button
                  className="read-more-btn"
                  onClick={() => setPopupIndex(index)}
                >
                  Read More <i className="fa fa-long-arrow-right"></i>
                </button>
              </div>

              {/* Popup لكل بطاقة */}
              {popupIndex === index && (
                <div className="popup-overlay" onClick={() => setPopupIndex(null)}>
                  <div className="popup-content" onClick={e => e.stopPropagation()}>
                    <h4>{card.title}</h4>
                    <p>{card.details}</p>
                    <button className="close-btn" onClick={() => setPopupIndex(null)}>Close</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

      
      </div>
    </div>
  );
}

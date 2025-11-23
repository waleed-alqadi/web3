import logo from "./assets/Logo.gif";
import "./sec2.css";
import "./home.css";
import Home from './home.jsx';

export default function Sec2() {

  // بيانات الأخبار – يمكن تكرارها بسهولة
  const newsData = [
    {
      id: 1,
      title: "Bytech Launches New AI Service",
      date: "Jan 20, 2025",
      image: logo,
      text: "Bytech has officially launched its AI automation service to support businesses with smart digital transformation."
    },
    {
      id: 2,
      title: "New Partnership Announcement",
      date: "Feb 02, 2025",
      image: logo,
      text: "Bytech partners with leading education companies to deliver high-quality digital solutions."
    },
    {
      id: 3,
      title: "Company Expansion",
      date: "Feb 10, 2025",
      image: logo,
      text: "Bytech expands its development team to offer wider and faster services for regional clients."
    },
    {
      id: 4,
      title: "Company Expansion",
      date: "Feb 10, 2025",
      image: logo,
      text: "Bytech expands its development team to offer wider and faster services for regional clients."
    }
  ];

  return (
    <div>

      <Home />

      <section id="G1" className="title container">
        <div className="row">
          <div className="col-md-12">
            <h1>
              <span style={{ color: "#6eabdabf" }}>Bytech</span> ABOUT
            </h1>
            <div className="seperator"></div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <div className="about-section">
        <div className="about-container">
          <div className="about-image">
            <img src={logo} alt="Company Logo" />
          </div>

          <div className="about-text">
            <h2>About Us</h2>
            <p>
              Founded in Jordan, Bytech is a full-service technology company that delivers innovative
              digital solutions for diverse industries...
            </p>

            <button className="learn-more-btn">Learn More</button>
          </div>
        </div>
      </div>

      {/* NEWS SECTION */}
      <section className="news-section">
  <section id="G3" className="title container">
        <div className="row">
          <div className="col-md-12">
            <h1>
              <span style={{ color: "#6eabdabf" }}> Bytech</span> NEWS
            </h1>
            <div className="seperator"></div>
          </div>
        </div>
      </section>

        <div className="news-container">

          {newsData.map((item) => (
            <div className="news-card" key={item.id}>
              <img src={item.image} alt="News" className="news-img" />

              <div className="news-content">
                <span className="news-date">{item.date}</span>
                <h3 className="news-heading">{item.title}</h3>
                <p className="news-text">{item.text}</p>
         
              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

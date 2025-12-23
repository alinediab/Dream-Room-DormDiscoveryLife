import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-header">
          <h1>About Dream Room</h1>
          <p className="about-subtitle">
            Helping LAU Byblos students find their perfect dorm
          </p>
        </div>

        <div className="about-section">
          <div className="about-section-content">
            <h2>Our Mission</h2>
            <p>
              Dream Room was created to solve the common challenge that students
              face when searching for off-campus housing near Lebanese American
              University in Byblos. We connect students with dorm owners, making
              the housing search process simpler, faster, and more reliable.
            </p>
          </div>
          <div className="about-image">
            <img src="/laubyblos1.png" alt="LAU Byblos campus" />
          </div>
        </div>

        <div className="about-section reverse">
          <div className="about-section-content">
            <h2>How It Works</h2>
            <p>
              Our platform provides detailed listings of dorms near LAU Byblos
              campus, complete with photos, amenities, pricing, and contact
              information. Students can browse available options, select
              roommates using their unique IDs, and request bookings directly
              through our system.
            </p>
            <ul className="about-features">
              <li>Easy account creation with unique ID</li>
              <li>Detailed dorm listings with all essential information</li>
              <li>Roommate selection system</li>
              <li>Direct communication with dorm owners</li>
              <li>Streamlined booking process</li>
            </ul>
          </div>
          <div className="about-image">
            <img src="/laubyblos2.png" alt="University housing at night" />
          </div>
        </div>

        <div className="about-section">
          <div className="about-section-content">
            <h2>Our Team</h2>
            <p>
              Dream Room was created by fellow LAU students who understand the
              challenges of finding suitable housing. We're committed to
              continuously improving our platform based on feedback from
              students and dorm owners.
            </p>
            <p>
              Have questions or suggestions? We'd love to hear from you! Contact
              us at
              <a href="mailto:contact@laulife.com" className="about-contact">
                {" "}
                contact@dreamdorm.com
              </a>
            </p>
          </div>
          <div className="about-image">
            <img src="/laubyblos3.png" alt="Group of students" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

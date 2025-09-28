import React from "react";

const About = () => {
  return (
    <div className="about-section">
      <div className="container">
        <div className="row g-3">
          <div className="col-6">
            <h3 className="about-title">
              About<span>Brulon...</span>
            </h3>
            <div className="about-card-wrapper">
              <div className="about-card">
                <div className="aboutCard-title">
                  We make products that make dentistry better.
                </div>
                <div className="aboutCard-body">
                  BRULON has evolved through the expertise of dental
                  professionals over the past 70 years. Now in its third
                  generation, Brulon is deeply rooted in the dental trade of
                  India.
                </div>
                <div className="about-btn">
                  <button type="button" className="about-ReadMore">
                    Read More
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-6">
            <div className="stats-Container">
              <div className="stats-items">
                70
                <span>+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

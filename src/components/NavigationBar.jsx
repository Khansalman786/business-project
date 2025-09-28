import React from "react";

const NavigationBar = () => {
  return (
    <div className=" bg-white py-3">
      <div className="container">
        <div className="row">
          <div className="col-6 d-flex gap-2 justify-content-start align-items-center">
            <div className="nav-items">Clinical Solution</div>
            <div className="nav-items">Loboratory Solution</div>
            <div className="nav-items">About Us</div>
          </div>
          <div className="col-6 d-flex gap-2 justify-content-center align-items-center">
            <div className="nav-items">Downloads</div>
            <div className="nav-items">Insights</div>{" "}
            <div className="nav-items">Contact Us</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavigationBar;

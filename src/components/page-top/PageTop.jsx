import React from "react";
import "./PageTop.scss";

const PageTop = ({ title, details }) => {
  return (
    <>
      <div className="parent parent_pagetop">
        <div className="cont cont_pagetop">
          <p data-aos="fade-up" data-aos-delay="100">{title}</p>
          <h1 data-aos="fade-up" data-aos-delay="250">{details}</h1>
        </div>
      </div>
    </>
  );
};

export default PageTop;

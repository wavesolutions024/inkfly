import React from "react";
import "./PageTop.scss";

const PageTop = ({ title, details }) => {
  return (
    <>
      <div className="parent parent_pagetop">
        <div className="cont cont_pagetop">
          <p data-aos="fade-up" data-aos-delay="100">{title}</p>
          <h3 data-aos="fade-up" data-aos-delay="250">{details}</h3>
        </div>
      </div>
    </>
  );
};

export default PageTop;

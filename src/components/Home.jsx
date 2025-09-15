import React, { useEffect, useRef } from "react";
import pdf from "../pdf/SANJEEV KUMAR SRIVASTWA (2).pdf";
import image from "../components/Images/banner/sasa.jpg";
import Typed from "typed.js";



const Home = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const options = {
      strings: [
        "Welcome to my profile",
        "I am web-developer",
        "Mern-Stack Developer",
      ],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
      showCursor: false,
    };
    const typed = new Typed(typedRef.current, options);

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <>
      <div className="container home">
        <div
          className="home-lefts"
          data-aos="fade-up-right"
          data-aos-duration="1000"
        >
          <h1>Sanjeev Kumar Srivastwa</h1>
          <h1 ref={typedRef}></h1>
          <a
            href={pdf}
            download="resume.pdf"
            className="btn btn-outline-warning"
          >
            Download Resume
          </a>
        </div>

        <div
          className="right"
          data-aos="fade-up-left"
          data-aos-duration="1000"
        >
          <div className="image">
            <img src={image} alt="hero" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;

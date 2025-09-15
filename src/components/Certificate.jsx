
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import images7 from "../components/Images/certificate/node.png";
import images8 from "../components/Images/certificate/python.png";

const Certificate = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // global duration (can override in data-aos-duration)
      once: true, // animation only once
    });
  }, []);

  return (
    <section id="certificate" className="certificate-section container">
  <h2 className="section-title">📜 Certificates</h2>

  {/* Wrapper div with fade-up */}
  <div
    className="certificate-grid"
   
  >
    {/* Certificate 1 */}
    <div
      className="certificate-card"
      data-aos="zoom-out-right"
      data-aos-duration="1000"
    >
      <img src={images7} alt="Certificate 1" />
      <h3>React Developer</h3>
      <p>Issued by FreeCodeCamp</p>
    </div>

    {/* Certificate 2 */}
    <div
      className="certificate-card"
      data-aos="zoom-out-right"
      data-aos-duration="1000"
    >
      <img src={images7} alt="Certificate 2" />
      <h3>JavaScript Mastery</h3>
      <p>Issued by Coursera</p>
    </div>

    {/* Certificate 3 */}
    <div
      className="certificate-card"
      data-aos="zoom-out-left"
      data-aos-duration="1000"
    >
      <img src={images8} alt="Certificate 3" />
      <h3>Frontend Web Design</h3>
      <p>Issued by Udemy</p>
    </div>

    {/* Certificate 4 */}
    <div
      className="certificate-card"
      data-aos="zoom-out-left"
      data-aos-duration="1000"
    >
      <img src={images8} alt="Certificate 4" />
      <h3>Full-Stack Development</h3>
      <p>Issued by Coding Ninjas</p>
    </div>
  </div>
</section>

  );
};

export default Certificate;

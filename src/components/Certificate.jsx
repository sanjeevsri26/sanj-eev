import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import images7 from "../components/Images/certificate/html.jpg";
import images8 from "../components/Images/certificate/node.png";
import images9 from "../components/Images/certificate/web design.jpg";
import images10 from "../components/Images/certificate/python1.jpg";

const Certificate = () => {
  const [modalImage, setModalImage] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const showImage = (src) => {
    setModalImage(src);
  };

  const closeModal = () => {
    setModalImage(null);
  };

  return (
    <section id="certificate" className="certificate-section container">
      <h2 className="section-title">Certificates</h2>

      <div className="certificate-grid">
        {/* Certificate 1 */}
        <div
          className="certificate-card"
          data-aos="zoom-out-right"
          data-aos-duration="1000"
          onClick={() => showImage(images7)}
        >
          <img src={images7} alt="Certificate 1" />
          <h3>Html</h3>
          <p>Issued by Kg Coding</p>
        </div>

        {/* Certificate 2 */}
        <div
          className="certificate-card"
          data-aos="zoom-out-left"
          data-aos-duration="1000"
          onClick={() => showImage(images8)}
        >
          <img src={images8} alt="Certificate 2" />
          <h3>Node Js</h3>
          <p>Issued by Scaler Topics</p>
        </div>

        {/* Certificate 3 */}
        <div
          className="certificate-card"
          data-aos="zoom-out-right"
          data-aos-duration="1000"
          onClick={() => showImage(images9)}
        >
          <img src={images9} alt="Certificate 3" />
          <h3>Web Design</h3>
          <p>Issued by itronix solutions</p>
        </div>

        {/* Certificate 4 */}
        <div
          className="certificate-card"
          data-aos="zoom-out-left"
          data-aos-duration="1000"
          onClick={() => showImage(images10)}
        >
          <img src={images10} alt="Certificate 4" />
          <h3>Python Workshop</h3>
          <p>Issued by Lubix India Softech Pvt Ltd.</p>
        </div>
      </div>

      {/* Modal */}
      {modalImage && (
        <div className="image-modal" onClick={closeModal}>
          <span className="close">&times;</span>
          <img src={modalImage} alt="Full Certificate" />
        </div>
      )}
    </section>
  );
};

export default Certificate;

import React from "react";
import { FaCode, FaMobileAlt, FaCloud, FaShieldAlt } from "react-icons/fa"; // icons


const Services = () => {
  return (
    <section className="services container">
      <h2 className="services-title">Our Services</h2>
      <div className="services-row">
        
        {/* Service 1 */}
        <div className="service-card" data-aos="zoom-out-left"
          data-aos-duration="1000">
          <FaCode className="service-icon" />
          <h3>Web Development</h3>
          <p>
            We build responsive and modern websites using the latest technologies like 
            HTML5, CSS3, JavaScript, and React. Our goal is to deliver fast, secure, 
            and scalable websites tailored to your business needs.
          </p>
        </div>

        {/* Service 2 */}
        <div className="service-card" data-aos="zoom-out-right"
          data-aos-duration="1000">
          <FaMobileAlt className="service-icon" />
          <h3>App Development</h3>
          <p>
            From idea to launch, we create mobile applications for both Android and iOS. 
            Our apps are designed with user experience in mind, ensuring seamless 
            performance and engaging interfaces.
          </p>
        </div>

        {/* Service 3 */}
        <div className="service-card" data-aos="zoom-out-left"
          data-aos-duration="1000">
          <FaCloud className="service-icon" />
          <h3>Cloud Solutions</h3>
          <p>
            Our cloud services provide scalability, cost-efficiency, and reliability. 
            We help businesses migrate, deploy, and manage their applications in the 
            cloud with minimal downtime.
          </p>
        </div>

        {/* Service 4 */}
        <div className="service-card" data-aos="zoom-out-right"
          data-aos-duration="1000">
          <FaShieldAlt className="service-icon" />
          <h3>Cyber Security</h3>
          <p>
            Protecting your data and infrastructure is our priority. We provide 
            advanced security solutions including penetration testing, vulnerability 
            assessments, and 24/7 monitoring.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Services;

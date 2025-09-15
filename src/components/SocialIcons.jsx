import React from "react";
import { FaLinkedin, FaGithub,  } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

const SocialIcons = () => {
  return (
    <div className="social-icons">
      
      
      <a href="https://linkedin.com" target="_blank" rel="noreferrer">
        <FaLinkedin />
      </a>
      <a href="https://github.com" target="_blank" rel="noreferrer">
        <FaGithub />
      </a>
      <a href="mailto:example@mail.com" target="_blank" rel="noreferrer">
        <IoIosMail />
      </a>
    </div>
  );
};

export default SocialIcons;

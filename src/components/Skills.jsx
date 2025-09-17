import React from "react";

import images1 from '../components/Images/skills/css.png';
import images2 from '../components/Images/skills/react.png';
import images3 from '../components/Images/skills/firebase.png';
import images4 from '../components/Images/skills/html.png';
import images5 from '../components/Images/skills/node.png';
import images6 from '../components/Images/skills/javascript.png';

const Skills = () => {
  return (
    <div className="container skills" id="skills">
      <h1 className="text-center mb-3">SKILLS</h1>
      <div className="items">
        {/* Skill 1 */}
        <div
          className="item"
          data-aos="flip-left"
          data-aos-duration="1000"
        >
          <img src={images4} alt="HTML" />
          <h3>HTML</h3>
        </div>

        {/* Skill 2 */}
        <div
          className="item"
          data-aos="flip-left"
          data-aos-duration="1000"
        >
          <img src={images1} alt="CSS" />
          <h3>CSS</h3>
        </div>

        {/* Skill 3 */}
        <div
          className="item"
          data-aos="flip-left"
          data-aos-duration="1000"
        >
          <img src={images3} alt="JavaScript" />
          <h3>JavaScript</h3>
        </div>

        {/* Skill 4 */}
        <div
          className="item"
          data-aos="flip-left"
          data-aos-duration="1000"
        >
          <img src={images2} alt="React" />
          <h3>React</h3>
        </div>

        {/* Skill 5 */}
        <div
          className="item"
          data-aos="flip-left"
          data-aos-duration="1000"
        >
          <img src={images6} alt="JavaScript" />
          <h3>JavaScript</h3>
        </div>

        {/* Skill 6 */}
        <div
          className="item"
          data-aos="flip-left"
          data-aos-duration="1000"
        >
          <img src={images6} alt="React" />
          <h3>React</h3>
        </div>
      </div>
    </div>
  );
};

export default Skills;

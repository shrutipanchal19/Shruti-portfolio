import { skillsList } from "../data/portfolioData";
import SkillIcon from "./SkillIcon";
import "./Skills.css";

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-inner">
        <div className="skills-header-wrapper">
          <h2 className="skills-title">
            My <span className="text-gradient-pink">Skills </span>
          </h2>
        </div>

        <div className="skills-icon-grid">
          {skillsList.map((skill) => (
            <div className="skill-grid-item" key={skill.name}>
              <div className="skill-icon-box">
                <SkillIcon name={skill.name} className="skill-big-icon" />
              </div>
              <span className="skill-grid-name">{skill.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;



import { personalInfo } from "../data/portfolioData";
import "./About.css";

function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner about-inner">
        <div>
          <h2 className="section-title about-title">
            ABOUT <span className="text-gradient-pink">ME</span>
          </h2>
          <p className="about-text">{personalInfo.aboutme}</p>
        </div>
      </div>
    </section>
  );
}

export default About;


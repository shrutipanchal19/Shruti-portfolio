import { FaLinkedin, FaDownload } from "react-icons/fa6";
import { SiGmail, SiGithub } from "react-icons/si";
import { personalInfo } from "../data/portfolioData";
import "./Hero.css";

function Hero() {
  return (
    <section id="hero" className="hero section">
      <div className="section-inner hero-container">
        {/* Left Side Info */}
        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm,</p>
          <h1 className="hero-name">Shruti</h1>
          <h2 className="hero-role">
            <span className="text-gradient-pink">{personalInfo.role}</span>
          </h2>
          <p className="hero-summary">{personalInfo.summary}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Projects
            </a>
            <a
              href={personalInfo.resume}
              download="Shruti_Panchal_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <FaDownload /> Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="social-btn linkedin-btn"
            >
              <FaLinkedin />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="social-btn github-btn"
            >
              <SiGithub />
            </a>
          </div>
        </div>

        {/* Right Side Avatar with Glowing Purple Frame */}
        <div className="hero-avatar-wrapper">
          <div className="hero-avatar-glow">
            <img
              src="/shruti.png"
              alt={personalInfo.name}
              className="hero-avatar-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;


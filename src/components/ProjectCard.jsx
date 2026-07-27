import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import SkillIcon from "./SkillIcon";

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      {/* Top Banner Screenshot Area */}
      {project.image && (
        <div className="project-image-container">
          <img
            src={project.image}
            alt={project.title}
            className="project-banner-img"
          />
        </div>
      )}

      {/* Card Content Body */}
      <div className="project-card-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        {/* Detailed Highlights */}
        {project.highlights && (
          <ul className="project-highlights">
            {project.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        {/* Detailed Tech Languages with Brand Icons */}
        {project.tech && (
          <div className="project-tech">
            {project.tech.map((tech) => (
              <span className="tech-pill" key={tech}>
                <SkillIcon name={tech} className="tech-pill-icon" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        )}

        {/* Bottom Actions: Live Demo Button */}
        <div className="project-card-actions">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="project-link btn-demo"
            >
              Live Demo <FaArrowUpRightFromSquare />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;




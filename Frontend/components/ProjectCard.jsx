const fallbackImage =
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80";

const ProjectCard = ({ project }) => (
  <article className="project-card h-100 animate-fade-up">
    <img
      src={project.image || fallbackImage}
      alt={project.title}
      className="project-image"
      loading="lazy"
    />
    <div className="project-content">
      <h4>{project.title}</h4>
      <p>{project.description}</p>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {project.techStack?.map((tech) => (
          <span key={tech} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>
      <div className="d-flex gap-2">
        {project.githubLink ? (
          <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-outline-dark btn-sm">
            GitHub
          </a>
        ) : null}
        {project.liveLink ? (
          <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-brand btn-sm">
            Live Demo
          </a>
        ) : null}
      </div>
    </div>
  </article>
);

export default ProjectCard;

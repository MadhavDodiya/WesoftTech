import { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import projectService from "../services/projectService";

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadProjects = async () => {
      try {
        const data = await projectService.getProjects();
        if (isMounted) {
          setProjects(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-5">
      <div className="container">
        <SectionTitle
          eyebrow="PORTFOLIO"
          title="Selected Work"
          subtitle="A showcase of projects built with practical business outcomes and scalable architecture."
        />
        {loading ? (
          <LoadingSpinner text="Fetching projects..." />
        ) : error ? (
          <p className="text-center text-danger">{error}</p>
        ) : projects.length === 0 ? (
          <p className="text-center text-muted">No projects available yet.</p>
        ) : (
          <div className="row g-4">
            {projects.map((project) => (
              <div className="col-md-6 col-lg-4" key={project._id}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;

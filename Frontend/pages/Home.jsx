import { useEffect, useState } from "react";
import Hero from "../components/Hero.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import PricingCards from "../components/PricingCards.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import projectService from "../services/projectService";
import serviceService from "../services/serviceService";

const Home = () => {
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const [serviceData, projectData] = await Promise.all([
          serviceService.getServices(),
          projectService.getProjects()
        ]);
        if (isMounted) {
          setServices(serviceData.slice(0, 3));
          setProjects(projectData.slice(0, 3));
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

    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <Hero />

      <section className="py-5">
        <div className="container">
          <SectionTitle
            eyebrow="WHY WESOFTTECH"
            title="Built for Business Growth, Not Just Visuals"
            subtitle="Every section, feature, and workflow is designed to convert visitors into high-quality leads."
          />
          <div className="row g-4 mt-1">
            <div className="col-md-4">
              <div className="metric-card">
                <h3>95%+</h3>
                <p>Mobile performance and responsive score targets</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="metric-card">
                <h3>24/7</h3>
                <p>Reliable deployment-ready architecture and uptime-first delivery</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="metric-card">
                <h3>Full Stack</h3>
                <p>Frontend, backend, database, authentication, and API integrations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="SERVICES"
            title="Solutions Crafted for Freelance Client Acquisition"
            subtitle="From landing pages to custom web apps, services are tailored to your business model."
          />
          {loading ? (
            <LoadingSpinner text="Loading featured services..." />
          ) : error ? (
            <p className="text-center text-danger">{error}</p>
          ) : (
            <div className="row g-4">
              {services.map((service) => (
                <div className="col-md-6 col-lg-4" key={service._id}>
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <SectionTitle
            eyebrow="PORTFOLIO"
            title="Recent Projects"
            subtitle="A glimpse of practical, business-focused projects delivered with modern stacks."
          />
          {loading ? (
            <LoadingSpinner text="Loading featured projects..." />
          ) : error ? (
            <p className="text-center text-danger">{error}</p>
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

      <section className="py-5 section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="PRICING"
            title="Flexible Engagement Models"
            subtitle="Choose a package based on your goals, timeline, and business scale."
          />
          <PricingCards />
        </div>
      </section>
    </>
  );
};

export default Home;

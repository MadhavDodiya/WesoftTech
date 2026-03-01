import SectionTitle from "../components/SectionTitle.jsx";

const About = () => (
  <section className="py-5">
    <div className="container">
      <SectionTitle
        eyebrow="ABOUT"
        title="Engineering-Driven Freelance Studio"
        subtitle="WesoftTech Solution helps founders and businesses ship reliable web platforms quickly."
      />
      <div className="row g-4 mt-1">
        <div className="col-lg-7">
          <article className="glass-card h-100">
            <p>
              WesoftTech Solution delivers complete MERN-stack products with a focus on performance,
              clarity, and conversion. Projects are structured to support immediate client generation
              while keeping the architecture ready for long-term product growth.
            </p>
            <p className="mb-0">
              The delivery approach combines startup-speed execution with production-grade practices:
              secure authentication, clean APIs, maintainable codebase, and responsive UI systems.
            </p>
          </article>
        </div>
        <div className="col-lg-5">
          <article className="glass-card h-100">
            <h4>Core Principles</h4>
            <ul className="plan-list">
              <li>Business-first development decisions</li>
              <li>Scalable modular architecture</li>
              <li>Transparent communication and clean handoff</li>
              <li>Security and maintainability from day one</li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
);

export default About;

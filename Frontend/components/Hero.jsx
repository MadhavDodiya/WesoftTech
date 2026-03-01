import { Link } from "react-router-dom";

const Hero = () => (
  <section className="hero-section">
    <div className="container">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <div className="hero-pill animate-fade-up">Freelance MERN Development Partner</div>
          <h1 className="hero-title animate-fade-up delay-1">
            Build a Conversion-Focused Website That Turns Visitors Into Paying Clients
          </h1>
          <p className="hero-subtitle animate-fade-up delay-2">
            WesoftTech Solution crafts high-performing web products for startups, businesses, and
            founders ready to grow.
          </p>
          <div className="d-flex flex-wrap gap-3 animate-fade-up delay-3">
            <Link to="/contact" className="btn btn-brand btn-lg">
              Book a Free Consultation
            </Link>
            <Link to="/portfolio" className="btn btn-outline-dark btn-lg">
              Explore Work
            </Link>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="hero-card animate-fade-up delay-2">
            <h3>What you get</h3>
            <ul>
              <li>Fast, modern React + Node architecture</li>
              <li>SEO-friendly and mobile-first UI</li>
              <li>Lead generation forms and analytics-ready stack</li>
              <li>Scalable backend designed for SaaS evolution</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;

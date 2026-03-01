import { Link } from "react-router-dom";

const pricingPlans = [
  {
    title: "Starter Website",
    price: "$399+",
    description: "For personal brands, freelancers, and early-stage startups.",
    features: [
      "Up to 5 pages",
      "Responsive UI",
      "Contact form integration",
      "Basic SEO setup"
    ]
  },
  {
    title: "Business Website",
    price: "$899+",
    popular: true,
    description: "For growing businesses that need strong lead generation.",
    features: [
      "Up to 12 pages",
      "CMS-ready architecture",
      "Lead capture optimization",
      "Advanced performance setup"
    ]
  },
  {
    title: "Custom Web Application",
    price: "Custom",
    description: "For startups building productized services and SaaS MVPs.",
    features: [
      "Full MERN stack development",
      "JWT auth and role access",
      "Dashboard and integrations",
      "Deployment and scaling support"
    ]
  }
];

const PricingCards = () => (
  <div className="row g-4">
    {pricingPlans.map((plan) => (
      <div className="col-md-6 col-lg-4" key={plan.title}>
        <article className={`pricing-card h-100 ${plan.popular ? "popular" : ""}`}>
          {plan.popular ? <span className="popular-tag">Most Popular</span> : null}
          <h4>{plan.title}</h4>
          <h3>{plan.price}</h3>
          <p>{plan.description}</p>
          <ul className="plan-list">
            {plan.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <Link to="/contact" className={`btn w-100 ${plan.popular ? "btn-brand" : "btn-outline-dark"}`}>
            Start with {plan.title}
          </Link>
        </article>
      </div>
    ))}
  </div>
);

export default PricingCards;

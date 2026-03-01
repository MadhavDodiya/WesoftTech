import PricingCards from "../components/PricingCards.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

const Pricing = () => (
  <section className="py-5">
    <div className="container">
      <SectionTitle
        eyebrow="PRICING"
        title="Clear Packages, Flexible Scope"
        subtitle="Start with a package, then extend based on your growth roadmap."
      />
      <PricingCards />
    </div>
  </section>
);

export default Pricing;

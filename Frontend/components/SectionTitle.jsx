const SectionTitle = ({ eyebrow, title, subtitle, centered = true }) => (
  <div className={`section-title ${centered ? "text-center" : ""}`}>
    {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
    <h2>{title}</h2>
    {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
  </div>
);

export default SectionTitle;

const DashboardLayout = ({ title, subtitle, children }) => (
  <section className="container py-5">
    <header className="mb-4">
      <h1 className="dashboard-title">{title}</h1>
      {subtitle ? <p className="text-muted mb-0">{subtitle}</p> : null}
    </header>
    {children}
  </section>
);

export default DashboardLayout;

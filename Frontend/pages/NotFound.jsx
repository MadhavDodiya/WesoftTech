import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="py-5">
    <div className="container text-center">
      <h1 className="display-5 fw-bold">404</h1>
      <p className="text-muted">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-brand">
        Back to Home
      </Link>
    </div>
  </section>
);

export default NotFound;

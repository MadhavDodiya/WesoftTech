import { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import serviceService from "../services/serviceService";

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadServices = async () => {
      try {
        const data = await serviceService.getServices();
        if (isMounted) {
          setServices(data);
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

    loadServices();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-5">
      <div className="container">
        <SectionTitle
          eyebrow="SERVICES"
          title="Full-Stack Services for Growth-Focused Businesses"
          subtitle="Each service is designed to improve online presence, conversion, and operational efficiency."
        />
        {loading ? (
          <LoadingSpinner text="Fetching services..." />
        ) : error ? (
          <p className="text-center text-danger">{error}</p>
        ) : services.length === 0 ? (
          <p className="text-center text-muted">No services added yet.</p>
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
  );
};

export default Services;

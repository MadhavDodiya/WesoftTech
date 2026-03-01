import { useState } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import leadService from "../services/leadService";

const initialState = { name: "", email: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      await leadService.submitLead(formData);
      setSuccessMessage("Thanks for reaching out. We will contact you shortly.");
      setFormData(initialState);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-5">
      <div className="container">
        <SectionTitle
          eyebrow="CONTACT"
          title="Let’s Build Your Next Digital Product"
          subtitle="Share your project goals, timeline, and business context."
        />
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <form className="glass-card" onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="message">
                    Project Brief
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-control"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    minLength={10}
                    required
                  />
                </div>
                {successMessage ? <p className="text-success mb-0">{successMessage}</p> : null}
                {errorMessage ? <p className="text-danger mb-0">{errorMessage}</p> : null}
                <div className="col-12">
                  <button className="btn btn-brand" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

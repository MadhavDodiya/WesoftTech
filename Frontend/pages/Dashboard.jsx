import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import leadService from "../services/leadService";
import projectService from "../services/projectService";
import serviceService from "../services/serviceService";

const initialProjectForm = {
  title: "",
  description: "",
  techStack: "",
  image: "",
  githubLink: "",
  liveLink: ""
};

const initialServiceForm = {
  title: "",
  description: "",
  icon: ""
};

const formatDate = (value) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(
    new Date(value)
  );

const Dashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [leads, setLeads] = useState([]);
  const [projectForm, setProjectForm] = useState(initialProjectForm);
  const [serviceForm, setServiceForm] = useState(initialServiceForm);
  const [editingProjectId, setEditingProjectId] = useState("");
  const [editingServiceId, setEditingServiceId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submittingProject, setSubmittingProject] = useState(false);
  const [submittingService, setSubmittingService] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const setFeedback = (type, text) => {
    setMessageType(type);
    setMessage(text);
  };

  const clearFeedback = () => setMessage("");

  const loadDashboardData = async () => {
    try {
      const [projectData, serviceData, leadData] = await Promise.all([
        projectService.getProjects(),
        serviceService.getServices(),
        leadService.getLeads()
      ]);
      setProjects(projectData);
      setServices(serviceData);
      setLeads(leadData);
    } catch (error) {
      setFeedback("danger", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleProjectChange = (event) => {
    const { name, value } = event.target;
    setProjectForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (event) => {
    const { name, value } = event.target;
    setServiceForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleProjectSubmit = async (event) => {
    event.preventDefault();
    setSubmittingProject(true);
    clearFeedback();

    try {
      if (editingProjectId) {
        await projectService.updateProject(editingProjectId, projectForm);
        setFeedback("success", "Project updated successfully.");
      } else {
        await projectService.createProject(projectForm);
        setFeedback("success", "Project added successfully.");
      }

      setProjectForm(initialProjectForm);
      setEditingProjectId("");
      await loadDashboardData();
    } catch (error) {
      setFeedback("danger", error.message);
    } finally {
      setSubmittingProject(false);
    }
  };

  const handleServiceSubmit = async (event) => {
    event.preventDefault();
    setSubmittingService(true);
    clearFeedback();

    try {
      if (editingServiceId) {
        await serviceService.updateService(editingServiceId, serviceForm);
        setFeedback("success", "Service updated successfully.");
      } else {
        await serviceService.createService(serviceForm);
        setFeedback("success", "Service added successfully.");
      }

      setServiceForm(initialServiceForm);
      setEditingServiceId("");
      await loadDashboardData();
    } catch (error) {
      setFeedback("danger", error.message);
    } finally {
      setSubmittingService(false);
    }
  };

  const handleProjectEdit = (project) => {
    setEditingProjectId(project._id);
    setProjectForm({
      title: project.title || "",
      description: project.description || "",
      techStack: (project.techStack || []).join(", "),
      image: project.image || "",
      githubLink: project.githubLink || "",
      liveLink: project.liveLink || ""
    });
  };

  const handleServiceEdit = (service) => {
    setEditingServiceId(service._id);
    setServiceForm({
      title: service.title || "",
      description: service.description || "",
      icon: service.icon || ""
    });
  };

  const handleProjectDelete = async (id) => {
    const ok = window.confirm("Delete this project?");
    if (!ok) return;

    clearFeedback();
    try {
      await projectService.deleteProject(id);
      setFeedback("success", "Project deleted.");
      await loadDashboardData();
    } catch (error) {
      setFeedback("danger", error.message);
    }
  };

  const handleServiceDelete = async (id) => {
    const ok = window.confirm("Delete this service?");
    if (!ok) return;

    clearFeedback();
    try {
      await serviceService.deleteService(id);
      setFeedback("success", "Service deleted.");
      await loadDashboardData();
    } catch (error) {
      setFeedback("danger", error.message);
    }
  };

  const handleLeadDelete = async (id) => {
    const ok = window.confirm("Delete this lead?");
    if (!ok) return;

    clearFeedback();
    try {
      await leadService.deleteLead(id);
      setFeedback("success", "Lead deleted.");
      await loadDashboardData();
    } catch (error) {
      setFeedback("danger", error.message);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle={`Welcome, ${user?.name || "Admin"}. Manage your services, projects, and leads.`}
    >
      {message ? <div className={`alert alert-${messageType}`}>{message}</div> : null}

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="metric-card h-100">
            <h3>{projects.length}</h3>
            <p className="mb-0">Total Projects</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="metric-card h-100">
            <h3>{services.length}</h3>
            <p className="mb-0">Total Services</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="metric-card h-100">
            <h3>{leads.length}</h3>
            <p className="mb-0">Total Leads</p>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-lg-5">
          <form className="glass-card h-100" onSubmit={handleProjectSubmit}>
            <h4>{editingProjectId ? "Edit Project" : "Add New Project"}</h4>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                className="form-control"
                name="title"
                value={projectForm.title}
                onChange={handleProjectChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                rows="3"
                value={projectForm.description}
                onChange={handleProjectChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Tech Stack (comma separated)</label>
              <input
                className="form-control"
                name="techStack"
                value={projectForm.techStack}
                onChange={handleProjectChange}
                placeholder="React, Node.js, MongoDB"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Image URL</label>
              <input
                className="form-control"
                name="image"
                value={projectForm.image}
                onChange={handleProjectChange}
                placeholder="https://..."
              />
            </div>
            <div className="mb-3">
              <label className="form-label">GitHub Link</label>
              <input
                className="form-control"
                name="githubLink"
                value={projectForm.githubLink}
                onChange={handleProjectChange}
                placeholder="https://github.com/..."
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Live Link</label>
              <input
                className="form-control"
                name="liveLink"
                value={projectForm.liveLink}
                onChange={handleProjectChange}
                placeholder="https://example.com"
              />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-brand" disabled={submittingProject}>
                {submittingProject
                  ? "Saving..."
                  : editingProjectId
                    ? "Update Project"
                    : "Add Project"}
              </button>
              {editingProjectId ? (
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => {
                    setEditingProjectId("");
                    setProjectForm(initialProjectForm);
                  }}
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </form>
        </div>

        <div className="col-lg-7">
          <div className="glass-card h-100">
            <h4 className="mb-3">Projects</h4>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Tech</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center text-muted">
                        No projects added.
                      </td>
                    </tr>
                  ) : (
                    projects.map((project) => (
                      <tr key={project._id}>
                        <td>{project.title}</td>
                        <td>{(project.techStack || []).slice(0, 2).join(", ") || "N/A"}</td>
                        <td className="text-end">
                          <button
                            className="btn btn-sm btn-outline-dark me-2"
                            type="button"
                            onClick={() => handleProjectEdit(project)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            type="button"
                            onClick={() => handleProjectDelete(project._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-lg-5">
          <form className="glass-card h-100" onSubmit={handleServiceSubmit}>
            <h4>{editingServiceId ? "Edit Service" : "Add New Service"}</h4>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                className="form-control"
                name="title"
                value={serviceForm.title}
                onChange={handleServiceChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                rows="3"
                value={serviceForm.description}
                onChange={handleServiceChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Icon Key (react-icons/bs)</label>
              <input
                className="form-control"
                name="icon"
                value={serviceForm.icon}
                onChange={handleServiceChange}
                placeholder="BsCodeSlash"
              />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-brand" disabled={submittingService}>
                {submittingService
                  ? "Saving..."
                  : editingServiceId
                    ? "Update Service"
                    : "Add Service"}
              </button>
              {editingServiceId ? (
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => {
                    setEditingServiceId("");
                    setServiceForm(initialServiceForm);
                  }}
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </form>
        </div>

        <div className="col-lg-7">
          <div className="glass-card h-100">
            <h4 className="mb-3">Services</h4>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Icon</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center text-muted">
                        No services added.
                      </td>
                    </tr>
                  ) : (
                    services.map((service) => (
                      <tr key={service._id}>
                        <td>{service.title}</td>
                        <td>{service.icon}</td>
                        <td className="text-end">
                          <button
                            className="btn btn-sm btn-outline-dark me-2"
                            type="button"
                            onClick={() => handleServiceEdit(service)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            type="button"
                            onClick={() => handleServiceDelete(service._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card">
        <h4 className="mb-3">Lead Submissions</h4>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Date</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No leads yet.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td className="text-truncate dashboard-message-cell">{lead.message}</td>
                    <td>{formatDate(lead.createdAt)}</td>
                    <td className="text-end">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleLeadDelete(lead._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;

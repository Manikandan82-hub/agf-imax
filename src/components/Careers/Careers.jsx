import React, { useState } from "react";
import { Modal, Button, Accordion, Alert, Spinner } from "react-bootstrap";
import { FiArrowUpRight } from "react-icons/fi";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/Careers.css";

const roles = [
  {
    id: 1,
    title: "Frontend Developer",
    category: "Engineering",
    location: "Chennai",
    salary: "$100K - $120K",
    description:
      "Work on building interactive user interfaces using React, ensuring responsive and accessible web designs.",
  },
  {
    id: 2,
    title: "Backend Developer",
    category: "Engineering",
    location: "Chennai",
    salary: "$120K - $150K",
    description:
      "Develop robust backend APIs, manage databases, and ensure scalable, secure server-side operations.",
  },
];

const CareersSection = ({ id }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [show, setShow] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resume: null,
  });

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const handleClose = () => {
    setShow(false);
    setSelectedRole(null);
    setFormData({ name: "", email: "", resume: null });
    setAlert({ type: "", message: "" });
  };

  const handleShow = (role) => {
    setSelectedRole(role);
    setShow(true);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   setAlert({ type: "", message: "" });

  //   try {
  //     const form = new FormData();
  //     form.append("name", formData.name);
  //     form.append("email", formData.email);
  //     form.append("resume", formData.resume);
  //     form.append("role", selectedRole.title);

  //     const response = await fetch(
  //       "http://localhost:5000/api/apply",
  //       {
  //         method: "POST",
  //         body: form,
  //       }
  //     );

  //     const data = await response.json();
  //     if (data.success) {
  //       setAlert({ type: "success", message: data.message });
  //       setTimeout(() => {
  //         handleClose(); // Auto-close after success
  //       }, 2000);
  //     } else {
  //       setAlert({
  //         type: "danger",
  //         message: data.error || "Submission failed",
  //       });
  //     }
  //   } catch (error) {
  //     setAlert({
  //       type: "danger",
  //       message: "Server error. Try again later.",
  //     });
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <section id={id} className="careers-container">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false, amount: 0.3 }}
        className="mb-5 about-content"
      >
        <h1 className="services-heading">Careers at IMax Laser</h1>
        <div className="heading-underline mb-3"></div>
        {/* <h2 className="careers-intro">
          Become a part of our team and help us shape the future of laser
          technology. We are looking for passionate individuals who want to make
          an impact.
        </h2> */}
      </motion.div>

      <div className="careers-form">
        <h1 className="careers-heading">Job Openings</h1>

        <div className="careers-right">
          <Accordion alwaysOpen>
            {roles.map((role) => (
              <Accordion.Item
                eventKey={role.id.toString()}
                key={role.id}
                className="role-card"
              >
                <Accordion.Header>
                  <div className="header-row">
                    <div className="header-info">
                      <p className="role-label">OPEN ROLE</p>
                      <h2 className="role-title">{role.title}</h2>
                      <p className="role-meta">
                        Full Time &nbsp; | &nbsp; {role.salary} &nbsp; | &nbsp; {role.location}
                      </p>
                    </div>
                    <span
                      role="button"
                      tabIndex={0}
                    >
                      <a
                        href="/careers"
                        className="apply-btn"
                        onClick={(e) => e.stopPropagation()}
                        role="button"
                      >
                        Apply Now <FiArrowUpRight className="apply-icon" />
                      </a>
                    </span>
                  </div>
                </Accordion.Header>


                {/* <Accordion.Body>
                  <p className="role-description">{role.description}</p>
                </Accordion.Body> */}
              </Accordion.Item>
            ))}
          </Accordion>

        </div>
        <div className="text-center mt-5">
          <a href="/careers" className="view-works-btn">
            View all Openings
          </a>
        </div>
      </div>

      {/* Modal */}
      {/* <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Apply for {selectedRole?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {alert.message && <Alert variant={alert.type}>{alert.message}</Alert>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="form-group">
              <label>Resume:</label>
              <input
                type="file"
                name="resume"
                onChange={handleChange}
                className="form-control"
                accept=".pdf,.doc,.docx"
                required
              />
            </div>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
              <Button variant="primary" type="submit" disabled={loading}>
                {loading ? (
                  <Spinner size="sm" animation="border" />
                ) : (
                  "Submit"
                )}
              </Button>
            </Modal.Footer>
          </form>
        </Modal.Body>
      </Modal> */}
    </section>
  );
};

export default CareersSection;

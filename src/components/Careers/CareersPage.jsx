import React, { useState } from "react";
import { Modal, Button, Accordion, Alert, Spinner, Badge, Container, Row, Col, Card } from "react-bootstrap";
import { FiArrowUpRight } from "react-icons/fi";
import "../../styles/Careers.css";

const roles = [
    {
        id: 1,
        title: "Frontend Developer",
        category: "Engineering",
        location: "Chennai",
        mode: "Onsite",
        salary: "$100K - $120K",
        description: "Work on building interactive user interfaces using React.",
        requirements: [
            "3+ years of React experience",
            "Proficiency in HTML, CSS, JS",
            "Familiarity with REST APIs"
        ],
        skills: ["React", "JavaScript", "CSS", "HTML", "Responsive Design"]
    },
    {
        id: 2,
        title: "Backend Developer",
        category: "Engineering",
        location: "Chennai",
        mode: "Onsite",
        salary: "$120K - $150K",
        description: "Develop robust backend APIs and manage databases.",
        requirements: [
            "Experience with Node.js or Django",
            "Database management (MySQL, MongoDB)",
            "Understanding of REST API design"
        ],
        skills: ["Node.js", "Python", "SQL", "API Development", "Security"]
    },
    {
        id: 3,
        title: "UI/UX Designer",
        category: "Design",
        location: "Remote",
        mode: "Remote",
        salary: "$80K - $100K",
        description: "Design intuitive and user-friendly interfaces.",
        requirements: [
            "Strong portfolio of UI/UX projects",
            "Knowledge of Figma, Sketch, or Adobe XD",
            "Experience with user research and wireframing"
        ],
        skills: ["Figma", "Sketch", "Wireframing", "Prototyping", "UX Research"]
    },
    {
        id: 4,
        title: "Marketing Specialist",
        category: "Marketing",
        location: "Bangalore",
        mode: "Onsite",
        salary: "$70K - $90K",
        description: "Plan and execute marketing campaigns to improve brand visibility.",
        requirements: [
            "Experience in digital marketing",
            "Strong analytical skills",
            "Knowledge of SEO/SEM"
        ],
        skills: ["SEO", "Content Marketing", "Analytics", "Social Media", "Campaign Management"]
    },
];

const categoryColors = {
    Engineering: "primary",
    Design: "success",
    Marketing: "warning",
};

const CareersPage = () => {
    const [selectedRole, setSelectedRole] = useState(null);
    const [show, setShow] = useState(false);
    const [activeKeys, setActiveKeys] = useState([]);
    const [formData, setFormData] = useState({ name: "", email: "", resume: null });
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
        setFormData({ ...formData, [name]: files ? files[0] : value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setAlert({ type: "", message: "" });

        try {
            const form = new FormData();
            form.append("name", formData.name);
            form.append("email", formData.email);
            form.append("resume", formData.resume);
            form.append("role", selectedRole.title);

            const response = await fetch("http://localhost:5000/api/apply", { method: "POST", body: form });
            const data = await response.json();

            if (data.success) {
                setAlert({ type: "success", message: data.message });
                setTimeout(() => handleClose(), 2000);
            } else {
                setAlert({ type: "danger", message: data.error || "Submission failed" });
            }
        } catch (error) {
            setAlert({ type: "danger", message: "Server error. Try again later." });
        } finally {
            setLoading(false);
        }
    };

    const toggleAccordion = (key) => {
        if (activeKeys.includes(key)) {
            setActiveKeys(activeKeys.filter((k) => k !== key));
        } else {
            setActiveKeys([...activeKeys, key]);
        }
    };

    return (
        <Container className="careers-page-container my-5">
            <Row className="text-center mb-5">
                <Col className="about-content">
                    <h1 className="services-heading">Careers at IMax Laser</h1>
                    <div className="heading-underline mb-3"></div>
                    <p className="careers-intro">
                        Join our talented team and help shape the future of laser technology. Explore the roles below and apply to be part of our mission.
                    </p>
                </Col>
            </Row>

            <Row className="g-4">
                {roles.map((role) => (
                    <Col key={role.id} md={6} lg={4}>
                        <Card className="role-card shadow-sm hover-shadow h-100 border-0">
                            <Card.Body>
                                <Badge bg={categoryColors[role.category] || "secondary"} className="mb-2">{role.category}</Badge>
                                <Card.Title className="fw-bold">{role.title}</Card.Title>
                                <Card.Subtitle className="mb-2 text-muted">{role.location} | {role.salary}</Card.Subtitle>
                                <Card.Text className="text-secondary">{role.description}</Card.Text>
                                <Button variant="gradient" className="mt-3" onClick={() => handleShow(role)}>
                                    Apply Now <FiArrowUpRight />
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Modal show={show} onHide={handleClose} centered size="lg">
                <Modal.Header closeButton className="border-0">
                    <Modal.Title className="fw-bold" style={{ color: "var(--primary-color)" }}>
                        Apply for {selectedRole?.title}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedRole && (
                        <div className="d-flex flex-column flex-lg-row gap-4">
                            <div className="flex-fill">
                                <Card className="shadow-sm border-0 p-3" style={{ background: "#f8f9fa" }}>
                                    <div className="mb-2">
                                        <h6 className="fw-bold mb-1">{selectedRole.title}</h6>
                                        <Badge
                                            bg={categoryColors[selectedRole.category] || "secondary"}
                                            style={{ fontSize: "0.75rem", padding: "0.25em 0.6em" }}
                                            className="mb-2"
                                        >
                                            {selectedRole.category}
                                        </Badge>
                                    </div>

                                    <p className="mb-1 small">
                                        <strong>Location:</strong> {selectedRole.location} ({selectedRole.mode})
                                    </p>
                                    <p className="mb-1 small">
                                        <strong>Salary:</strong> {selectedRole.salary}
                                    </p>
                                    <p className="mb-2 small text-secondary">{selectedRole.description}</p>

                                    <p className="fw-semibold mb-1 small">Requirements:</p>
                                    <ul className="mb-2 small" style={{ paddingLeft: "1.2rem" }}>
                                        {selectedRole.requirements.map((req, idx) => (
                                            <li key={idx}>{req}</li>
                                        ))}
                                    </ul>

                                    <p className="fw-semibold mb-1 small">Skills:</p>
                                    <div className="d-flex flex-wrap gap-1">
                                        {selectedRole.skills.map((skill, idx) => (
                                            <Badge key={idx} bg="info" text="dark" className="py-1 px-2" style={{ fontSize: "0.7rem" }}>
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </Card>
                            </div>


                            <div className="flex-fill">
                                <Card className="shadow-sm border-0 p-3" style={{ background: "#ffffff" }}>
                                    {alert.message && <Alert variant={alert.type}>{alert.message}</Alert>}

                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-2">
                                            <label className="form-label small fw-semibold">Name:</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="form-control form-control-sm"
                                                placeholder="Full name"
                                                required
                                            />
                                        </div>
                                        <div className="mb-2">
                                            <label className="form-label small fw-semibold">Email:</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="form-control form-control-sm"
                                                placeholder="you@example.com"
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label small fw-semibold">Resume:</label>
                                            <input
                                                type="file"
                                                name="resume"
                                                onChange={handleChange}
                                                className="form-control form-control-sm"
                                                accept=".pdf,.doc,.docx"
                                                required
                                            />
                                        </div>

                                        <div className="d-flex justify-content-end gap-2">
                                            <Button className="btn-normal" size="sm" onClick={handleClose}>
                                                Close
                                            </Button>
                                            <Button className="btn-red" size="sm" type="submit" disabled={loading}>
                                                {loading ? <Spinner size="sm" animation="border" /> : "Submit"}
                                            </Button>
                                        </div>
                                    </form>
                                </Card>
                            </div>

                        </div>
                    )}
                </Modal.Body>
            </Modal>

        </Container >
    );
};

export default CareersPage;

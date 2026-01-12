import React, { useState } from "react";
import { Container, Row, Col, ListGroup, Button, Modal, Form, Spinner } from "react-bootstrap";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import '../../styles/ServicePage.css';

const ServicePage = ({ service, servicesList }) => {
    const [currentService, setCurrentService] = useState(service);

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: currentService.title,
        material: "",
        quantity: "",
        file: null,
        details: ""
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "file") {
            setFormData({ ...formData, file: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            alert("Request Submitted Successfully!");
            setShowModal(false);
            setFormData({
                name: "",
                email: "",
                phone: "",
                service: currentService.title,
                material: "",
                quantity: "",
                file: null,
                details: ""
            });
        }, 1500);
    };

    const handleGetQuoteClick = () => {
        setFormData({ ...formData, service: currentService.title });
        setShowModal(true);
    };

    return (
        <Container fluid className="service-page">
            <div className="service-page-wrapper d-flex">
            
                <Col md={3} className="sidebar d-none d-md-block">
                    <h5 className="sidebar-title">OUR SERVICES</h5>
                    <ListGroup variant="flush" className="service-list">
                        {servicesList.map((s, i) => (
                            <ListGroup.Item
                                key={i}
                                active={s.slug === currentService.slug}
                                style={{ cursor: "pointer" }}
                                onClick={() => setCurrentService(s)}
                            >
                                {s.title}
                            </ListGroup.Item>
                        ))}
                    </ListGroup>

                    <h5 className="sidebar-title mt-4">CONTACT US</h5>
                    <div className="contact-info">
                        <p><FaMapMarkerAlt /> K1, 7th Street,<br />Ambattur Industrial Estate,<br />Chennai - 58</p>
                        <p><FaPhoneAlt /> +91 - 8610874684</p>
                        <p><FaEnvelope /> imaxlaser22@gmail.com</p>
                    </div>
                </Col>

                {/* Main Content */}
                <Col md={9} className="content">
                    <div className="mb-1 page-content">
                        <h1 className="page-heading">{currentService.title}</h1>
                    </div>
                    <hr />
                    <Row className="justify-content-between">
                        <Col md={7} className="mt-2">
                            <p>{currentService.description}</p>

                            <h5>Features:</h5>
                            <ul className="features-list">
                                {currentService.features.map((f, i) => (
                                    <li key={i}>
                                        <FaCheckCircle /> {f}
                                    </li>
                                ))}
                            </ul>

                            <Button variant="primary" className="page-btn" onClick={handleGetQuoteClick}>
                                Get a Quote
                            </Button>
                        </Col>

                        <Col md={5}>
                            <img
                                src={currentService.icon}
                                alt={currentService.title}
                                className="service-img rounded mt-2"
                            />
                        </Col>
                    </Row>
                </Col>
            </div>

            {/* Modal Form */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>Get a Quote</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Row className="mb-3">
                            <Col md={6}>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    placeholder="Full Name / Company Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </Col>
                            <Col md={6}>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </Col>
                        </Row>

                        <Row className="mb-3">
                            <Col md={6}>
                                <Form.Control
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </Col>
                            <Col md={6}>
                                <Form.Control
                                    type="text"
                                    name="service"
                                    placeholder="Service"
                                    value={formData.service}
                                    readOnly
                                />
                            </Col>
                        </Row>

                        <Row className="mb-3">
                            <Col md={6}>
                                <Form.Control
                                    type="text"
                                    name="material"
                                    placeholder="Material & Thickness"
                                    value={formData.material}
                                    onChange={handleChange}
                                />
                            </Col>
                            <Col md={6}>
                                <Form.Select
                                    name="quantity"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                >
                                    <option value="">Quantity / Volume</option>
                                    <option value="Prototype">Prototype</option>
                                    <option value="Small Batch">Small Batch</option>
                                    <option value="Bulk">Bulk</option>
                                </Form.Select>
                            </Col>
                        </Row>

                        <Form.Group controlId="fileUpload" className="mb-3">
                            <Form.Control
                                type="file"
                                name="file"
                                accept=".pdf,.dxf,.dwg"
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Form.Group controlId="details" className="mb-3">
                            <Form.Control
                                as="textarea"
                                rows={4}
                                placeholder="Project Details / Requirements"
                                name="details"
                                value={formData.details}
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Button type="submit" disabled={loading} className="page-btn">
                            {loading ? <Spinner animation="border" size="sm" /> : "Submit Request"}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default ServicePage;

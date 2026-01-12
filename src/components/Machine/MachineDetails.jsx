import React, { useState } from "react";
import {
    Table,
    Carousel,
    Row,
    Col,
    Badge,
    Card,
    Accordion,
    Button,
    Modal,
    Form
} from "react-bootstrap";
import {
    FaCogs,
    FaIndustry,
    FaFileAlt,
    FaCheckCircle,
    FaBoxOpen,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";

const MachineDetails = ({ machine }) => {
    const [carouselIndex, setCarouselIndex] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: machine.name, // auto-filled
        material: "",
        quantity: "",
        file: null,
        details: "",
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs.send(
            "service_b2va6vn",
            "template_hhunzr6",
            {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                service: formData.service,
                material: formData.material,
                quantity: formData.quantity,
                details: formData.details,
            },
            "ZAEc1HFt8gaxSiv_e"
        ).then(() => {
            alert("✅ Quote request sent successfully!");
        }).catch((err) => {
            console.error(err);
            alert("❌ Failed to send. Check console.");
        });
    };

    return (
        <section className="machine-details container py-5">
            {/* Hero Section */}
            <div className="about-content mb-5">
                <h1 className="services-heading">{machine.name}</h1>
                <h2>{machine.description}</h2>
                <Button variant="primary" size="lg"
                    onClick={() => setShowModal(true)} style={{ backgroundColor: "var(--primary-color)", fontSize: "var(--font-sm)", border: "none", outline: "none" }}>
                    Request a Quote
                </Button>
            </div>

            <Row className="g-4 align-items-start">
                {/* Left: Carousel */}
                <Col md={6} xs={12}>
                    <Card className=" border-0 rounded-2 overflow-hidden">
                        <Carousel
                            activeIndex={carouselIndex}
                            onSelect={(idx) => setCarouselIndex(idx)}
                            indicators={false}
                            interval={null}
                        >
                            {machine.images.map((img, idx) => (
                                <Carousel.Item key={idx}>
                                    <img
                                        className="d-block w-100"
                                        src={img}
                                        alt={`${machine.name}-${idx}`}
                                        style={{
                                            height: "400px",
                                            objectFit: "contain",
                                            background: "#f9f9f9",
                                        }}
                                    />
                                </Carousel.Item>
                            ))}
                        </Carousel>

                        {/* Thumbnails */}
                        <div className="d-flex justify-content-center flex-wrap gap-2 p-3 bg-light">
                            {machine.images.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={img}
                                    alt={`thumb-${idx}`}
                                    onClick={() => setCarouselIndex(idx)}
                                    className={`rounded shadow-sm ${carouselIndex === idx ? "border border-3 border-primary" : ""
                                        }`}
                                    style={{
                                        width: "70px",
                                        height: "70px",
                                        objectFit: "cover",
                                        cursor: "pointer",
                                    }}
                                />
                            ))}
                        </div>
                    </Card>
                </Col>

                {/* Right: Machine Details */}
                <Col md={6} xs={12}>
                    <Card className=" border-0 rounded-2 p-4 h-100">
                        <h4 className="fw-semibold mb-3">
                            <FaCogs className="me-2 text-primary" />
                            Machine Overview
                        </h4>
                        <p className="text-secondary">{machine.overview}</p>

                        {machine.type && (
                            <p className="mb-2">
                                <FaIndustry className="me-2 text-success" />
                                <strong>Type:</strong> {machine.type}
                            </p>
                        )}

                        {machine.cuttingCapacity && (
                            <>
                                <h5 className="fw-semibold mt-4 mb-3">
                                    <FaBoxOpen className="me-2 text-danger" />
                                    Cutting Capacity
                                </h5>
                                <Table bordered responsive hover size="sm">
                                    <tbody>
                                        {Object.entries(machine.cuttingCapacity).map(
                                            ([material, value], idx) => (
                                                <tr key={idx}>
                                                    <td className="fw-medium">{material}</td>
                                                    <td>{value}</td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </Table>
                            </>
                        )}

                        {machine.bendingLength && (
                            <p>
                                <strong>Bending Length:</strong> {machine.bendingLength}
                            </p>
                        )}
                        {machine.bendingTonnage && (
                            <p>
                                <strong>Bending Tonnage:</strong> {machine.bendingTonnage}
                            </p>
                        )}

                        {machine.supportedMaterials?.length > 0 && (
                            <div className="mt-3">
                                <h6 className="fw-semibold mb-2">
                                    <FaCheckCircle className="me-2 text-info" />
                                    Supported Materials
                                </h6>
                                <div className="d-flex flex-wrap gap-2">
                                    {machine.supportedMaterials.map((mat, idx) => (
                                        <Badge key={idx} bg="dark" className="px-3 py-2">
                                            {mat}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}

                        {machine.fileFormats?.length > 0 && (
                            <div className="mt-3">
                                <h6 className="fw-semibold mb-2">
                                    <FaFileAlt className="me-2 text-warning" />
                                    Accepted File Formats
                                </h6>
                                <div className="d-flex flex-wrap gap-2">
                                    {machine.fileFormats.map((fmt, idx) => (
                                        <Badge key={idx} bg="secondary" className="px-3 py-2">
                                            {fmt}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}
                    </Card>
                </Col>
            </Row>

            {/* Features & Applications */}
            <Row className="mt-5">
                <Col md={12}>
                    <Accordion defaultActiveKey="0" className="rounded-2 border-0 overflow-hidden">
                        {machine.features?.length > 0 && (
                            <Accordion.Item eventKey="0">
                                <Accordion.Header>Key Features</Accordion.Header>
                                <Accordion.Body>
                                    <ul className="mb-0">
                                        {machine.features.map((feature, idx) => (
                                            <li key={idx} className="mb-2" style={{ listStyleType: "none" }}>
                                                <FaCheckCircle className="text-success me-2" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </Accordion.Body>
                            </Accordion.Item>
                        )}

                        {machine.application?.length > 0 && (
                            <Accordion.Item eventKey="1">
                                <Accordion.Header>Applications</Accordion.Header>
                                <Accordion.Body>
                                    <ul className="mb-0">
                                        {machine.application.map((app, idx) => (
                                            <li key={idx} className="mb-2" style={{ listStyleType: "none" }}>
                                                <FaCheckCircle className="text-primary me-2" />
                                                {app}
                                            </li>
                                        ))}
                                    </ul>
                                </Accordion.Body>
                            </Accordion.Item>
                        )}
                    </Accordion>
                </Col>
            </Row>

            {/* Quote Modal */}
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
        </section>
    );
};

export default MachineDetails;

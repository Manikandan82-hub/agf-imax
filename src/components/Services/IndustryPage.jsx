import React, { useState, useEffect } from "react";
import {
    Container,
    Row,
    Col,
    ListGroup,
    Button,
    Carousel,
    Table,
    Accordion,
    Modal,
    Form,
    Spinner,
} from "react-bootstrap";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/IndustryPage.css";

const IndustryPage = ({ service, servicesList }) => {
    const [currentService, setCurrentService] = useState(service);
    const [selectedProduct, setSelectedProduct] = useState(
        service.products ? service.products[0] : null
    );
    const [carouselIndex, setCarouselIndex] = useState(0);

    const [showModal, setShowModal] = useState(false);
    const [showBestPriceModal, setShowBestPriceModal] = useState(false);

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: currentService.title,
        material: "",
        quantity: "",
        file: null,
        details: "",
    });

    // Reset selectedProduct when changing industry
    useEffect(() => {
        setSelectedProduct(currentService.products ? currentService.products[0] : null);
        setCarouselIndex(0);
        setFormData({ ...formData, service: currentService.title });
    }, [currentService]);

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
                details: "",
            });
        }, 1500);
    };

    const handleGetQuoteClick = () => {
        setFormData({ ...formData, service: currentService.title });
        setShowModal(true);
    };

    return (
        <Container fluid className="service-page">
            <Row className="service-page-wrapper">
                {/* Sidebar */}
                <Col lg={3} className="sidebar d-none d-lg-block">
                    <h5 className="sidebar-title">OUR PRODUCTS</h5>
                    <ListGroup variant="flush" className="service-list">
                        {servicesList.map((s, i) => (
                            <ListGroup.Item
                                key={i}
                                active={s.slug === currentService.slug}
                                onClick={() => setCurrentService(s)}
                                style={{ cursor: "pointer" }}
                            >
                                {s.title}
                            </ListGroup.Item>
                        ))}
                    </ListGroup>

                    <h5 className="sidebar-title mt-4">CONTACT US</h5>
                    <div className="contact-info">
                        <p>
                            <FaMapMarkerAlt /> K1, 7th Street, Ambattur Industrial Estate, Chennai - 58
                        </p>
                        <p>
                            <FaPhoneAlt /> +91 - 8610874684
                        </p>
                        <p>
                            <FaEnvelope /> imaxlaser22@gmail.com
                        </p>
                    </div>
                </Col>

                {/* Main Content */}
                <Col lg={9} md={12} sm={12} className="content">
                    <div className="page-header mb-3 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                        <div>
                            <h1 className="page-heading">{currentService.title}</h1>
                            {/* Clickable product links in description */}
                            <h4 className="industry-intro">{currentService.explanation}</h4>
                            <p>
                                {currentService.products?.map((p, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        className={`product-link ${selectedProduct === p ? "active-product" : ""}`}
                                        onClick={() => {
                                            setSelectedProduct(p);
                                            setCarouselIndex(0);
                                        }}
                                    >
                                        {p.name}
                                        {idx < currentService.products.length - 1 ? ", " : ""}
                                    </button>
                                ))}
                            </p>
                        </div>
                        <Button
                            variant="primary"
                            size="lg"
                            className="page-btn mt-2 mt-md-0"
                            onClick={handleGetQuoteClick}
                        >
                            Get a Quote
                        </Button>
                    </div>

                    <hr />

                    <Row className="industry-row">
                        {/* Carousel */}
                        <Col md={6} sm={12} className="carousel-col mb-3 mb-md-0">
                            <Carousel
                                activeIndex={carouselIndex}
                                onSelect={setCarouselIndex}
                                indicators={false}
                            >
                                {selectedProduct?.images?.map((img, idx) => (
                                    <Carousel.Item key={idx}>
                                        <img
                                            className="d-block w-100 rounded"
                                            src={img}
                                            alt={`${selectedProduct.name} ${idx + 1}`}
                                            style={{ height: "300px", objectFit: "contain" }}
                                        />
                                    </Carousel.Item>
                                ))}
                            </Carousel>

                            {/* Product thumbnails */}
                            <div className="d-flex mt-2 gap-2 flex-wrap">
                                {currentService.products?.map((p, idx) => (
                                    <img
                                        key={idx}
                                        src={p.images[0]}
                                        alt={p.name}
                                        onClick={() => {
                                            setSelectedProduct(p);
                                            setCarouselIndex(0);
                                        }}
                                        className={`thumb-img ${selectedProduct === p ? "active-thumb" : ""}`}
                                        style={{ width: "60px", height: "60px", objectFit: "contain", cursor: "pointer", border: selectedProduct === p ? "2px solid blue" : "1px solid #ccc", borderRadius: "5px" }}
                                    />
                                ))}
                            </div>
                        </Col>

                        {/* Product Details */}
                        <Col lg={6} md={12} className="product-col">
                            {selectedProduct && (
                                <div className="product-details-box">
                                    <div className="product-price mb-3">
                                        <h5>Product Price:</h5>
                                        <div className="d-flex align-items-center gap-2">
                                            <h2>
                                                ₹ {selectedProduct.productPrice} <span>/Piece</span>
                                            </h2>
                                            <span
                                                className="price"
                                                style={{ cursor: "pointer" }}
                                                onClick={() => setShowBestPriceModal(true)}
                                            >
                                                Get Best Price
                                            </span>
                                        </div>
                                        <h6>Minimum Order Quantity: {selectedProduct.minOrder} Piece</h6>
                                    </div>

                                    <div className="product-scroll d-none d-md-block">
                                        <h5>Product Details:</h5>
                                        <Table borderless responsive className="product-table">
                                            <tbody>
                                                {selectedProduct.productDetails.map((row, idx) => (
                                                    <tr key={idx}>
                                                        <td className="table-data">{row.label}</td>
                                                        <td className="table-data">{row.value}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </div>
                                    <div className="d-block d-md-none">
                                        <Accordion>
                                            <Accordion.Item eventKey="0">
                                                <Accordion.Header>Product Details</Accordion.Header>
                                                <Accordion.Body>
                                                    <Table borderless responsive className="product-table">
                                                        <tbody>
                                                            {selectedProduct.productDetails.map((row, idx) => (
                                                                <tr key={idx}>
                                                                    <td className="table-data">{row.label}</td>
                                                                    <td className="table-data">{row.value}</td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </Table>
                                                </Accordion.Body>
                                            </Accordion.Item>
                                        </Accordion>
                                    </div>
                                </div>
                            )}
                        </Col>
                    </Row>
                </Col>
            </Row>

            {/* Get a Quote Modal */}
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
                                <Form.Select
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Service Required</option>
                                    {servicesList.map((s, i) => (
                                        <option key={i} value={s.title}>
                                            {s.title}
                                        </option>
                                    ))}
                                </Form.Select>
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

                        <Button type="submit" variant="primary" disabled={loading} className="page-btn">
                            {loading ? <Spinner animation="border" size="sm" /> : "Submit Request"}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>

            {/* Get Best Price Modal */}
            <Modal show={showBestPriceModal} onHide={() => setShowBestPriceModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Get CALLBACK for Best Price</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="text-center">
                        <img
                            src={selectedProduct?.images?.[0] || selectedProduct?.icon}
                            alt={selectedProduct?.name}
                            style={{
                                width: "100%",
                                maxHeight: "200px",
                                objectFit: "contain",
                                marginBottom: "10px",
                            }}
                        />
                        <h5>{selectedProduct?.name}</h5>

                        <Form>
                            <Form.Group>
                                <Form.Label>Enter your Mobile Number</Form.Label>
                                <div className="d-flex">
                                    <span className="px-3 d-flex align-items-center border border-end-0 rounded-start bg-light">
                                        +91
                                    </span>
                                    <Form.Control
                                        type="tel"
                                        placeholder="Enter your mobile"
                                        className="border-start-0 rounded-end"
                                        required
                                    />
                                </div>
                            </Form.Group>

                            <Button
                                className="mt-3 btn-red"
                                variant="success"
                                onClick={() => {
                                    alert("Callback request submitted!");
                                    setShowBestPriceModal(false);
                                }}
                            >
                                Submit Now
                            </Button>
                        </Form>
                    </div>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default IndustryPage;

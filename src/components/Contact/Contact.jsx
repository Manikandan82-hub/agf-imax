import React, { useState } from "react";
import { Spinner, Form, Row, Col, Button, Toast, ToastContainer } from "react-bootstrap";
import "../../styles/Contact.css";

const ContactForm = ({ id }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        material: "",
        quantity: "",
        minOrder: "",
        leadTime: "",
        deliveryOption: "",
        file: null,
        details: "",
    });

    const [loading, setLoading] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [toastVariant, setToastVariant] = useState("success");

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.email || !formData.phone) {
            setToastMessage("Email and phone number are mandatory.");
            setToastVariant("danger");
            setShowToast(true);
            return;
        }

        const formDataToSend = new FormData();
        Object.keys(formData).forEach((key) => {
            formDataToSend.append(key, formData[key]);
        });

        setLoading(true);
        try {
            const response = await fetch("http://localhost:5000/api/contact/send", {
                method: "POST",
                body: formDataToSend,
            });

            setLoading(false);

            if (response.ok) {
                setToastMessage("Your request has been sent successfully!");
                setToastVariant("success");
                setShowToast(true);
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    service: "",
                    material: "",
                    quantity: "",
                    minOrder: "",
                    leadTime: "",
                    deliveryOption: "",
                    file: null,
                    details: "",
                });
            } else {
                setToastMessage("Failed to send. Try again later.");
                setToastVariant("danger");
                setShowToast(true);
            }
        } catch (error) {
            console.error(error);
            setToastMessage("Error sending request.");
            setToastVariant("danger");
            setShowToast(true);
            setLoading(false);
        }
    };

    return (
        <div className="contact-wrapper" id={id}>
            <div className="mb-3 text-center">
                <h2 className="services-heading">Contact Us</h2>
                <div className="heading-underline"></div>
            </div>

            <div className="contact-container">
                <div className="why-choose-us">
                    <h2>Why Choose Us</h2>
                    <div className="choose-block">
                        <h3>Quality & Reliability</h3>
                        <p>Cut Material Waste. Cut Costs. Cut Lead Times. Here cut stays still other words should swap next to next.</p>
                    </div>

                    <div className="choose-block">
                        <h3>Client-Centric Approach</h3>
                        <ul>
                            <li>Precision Engineering – Advanced laser cutting, CNC bending, and fabrication with tight tolerances.</li>
                            <li>End-to-End Solutions – From prototyping to high-volume production, tailored to your needs.</li>
                            <li>Diverse Expertise – Serving automotive, construction, electrical, industrial, and more.</li>
                            <li>Quality & Reliability – Consistent results with a focus on durability and performance.</li>
                            <li>Faster Turnaround – Streamlined processes to deliver projects on time, every time.</li>
                        </ul>
                    </div>
                </div>

                <div className="form">
                    <h2 className="form-title">
                        Let’s bring your design to life - contact us today.
                    </h2>

                    <Form onSubmit={handleSubmit}>
                        <Row className="mb-3">
                            <Col>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    placeholder="Full Name / Company Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </Col>
                            <Col>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Email (mandatory)"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </Col>
                        </Row>

                        <Row className="mb-3">
                            <Col>
                                <Form.Control
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number (mandatory)"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </Col>
                            <Col>
                                <Form.Select
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Service Required</option>
                                    <option value="Laser Cutting">Laser Cutting</option>
                                    <option value="CNC Bending">CNC Bending</option>
                                    <option value="CAD Design">CAD Design</option>
                                    <option value="Fabrication Support">Fabrication Support</option>
                                    <option value="Other">Other</option>
                                </Form.Select>
                            </Col>
                        </Row>

                        <Row className="mb-3">
                            <Col>
                                <Form.Control
                                    type="text"
                                    name="material"
                                    placeholder="Material & Thickness"
                                    value={formData.material}
                                    onChange={handleChange}
                                />
                            </Col>
                            <Col>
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

                        <Row className="mb-3">
                            <Col>
                                <Form.Control
                                    type="number"
                                    name="minOrder"
                                    placeholder="Minimum Order Quantity"
                                    value={formData.minOrder}
                                    onChange={handleChange}
                                />
                            </Col>
                            <Col>
                                <Form.Control
                                    type="text"
                                    name="leadTime"
                                    placeholder="Lead Time / Turnaround Time"
                                    value={formData.leadTime}
                                    onChange={handleChange}
                                />
                            </Col>
                        </Row>

                        <Row className="mb-3">
                            <Col>
                                <Form.Select
                                    name="deliveryOption"
                                    value={formData.deliveryOption}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Delivery or Pickup</option>
                                    <option value="Delivery">Delivery</option>
                                    <option value="Pickup">Pickup</option>
                                </Form.Select>
                            </Col>
                            <Col>
                                <Form.Control
                                    type="file"
                                    name="file"
                                    accept=".pdf,.dxf,.dwg"
                                    onChange={handleChange}
                                />
                            </Col>
                        </Row>

                        <Form.Group className="mb-3">
                            <Form.Control
                                as="textarea"
                                name="details"
                                rows={4}
                                placeholder="Project Details / Requirements"
                                value={formData.details}
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <button type="submit" className="submit-btn">
                            {loading ? <Spinner animation="border" size="sm" /> : "Submit Request"}
                        </button>
                    </Form>
                </div>
            </div>

            <ToastContainer position="top-end" className="p-3">
                <Toast
                    bg={toastVariant}
                    onClose={() => setShowToast(false)}
                    show={showToast}
                    delay={3000}
                    autohide
                >
                    <Toast.Body className="text-white">{toastMessage}</Toast.Body>
                </Toast>
            </ToastContainer>
        </div>
    );
};

export default ContactForm;

import React from "react";
import { Card, Row, Col, Container } from "react-bootstrap";
import { motion } from "framer-motion";
import "../../styles/About.css";

const About = ({ id }) => {
    const aboutData = [
        { title: "50mm MS Laser Cutting Capacity", description: "High precision cutting for various materials" },
        { title: "4200mm CNC Bending Capacity", description: "Large component handling with precision" },
        { title: "Powder Coating & Finishing Services", description: "Durable and corrosion-resistant finishes" },
        { title: "Serving Multiple Industries", description: "Automotive, Wind Energy, Construction, Railways, and more" }
    ];

    return (
        <section id={id} className="about-section">
            <Container>
                <Row className="align-items-center">
                    {/* Left Content */}
                    <Col lg={6} className="mb-4 mb-lg-0">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="about-para"
                        >
                            <h1 className="services-heading">Engineering Precision Since Day One</h1>
                            <div className="heading-underline mb-3"></div>
                            <h2>
                                Located in Ambattur Industrial Estate, Chennai, our 10,000 sq. ft facility operates
                                round the clock with advanced laser machines, CNC bending presses, and skilled operators.
                            </h2>
                        </motion.div>

                        <Row className="mt-4">
                            {aboutData.map((data, index) => (
                                <Col xs={12} sm={6} key={index} className="mb-3 about-row">
                                    <Card className="about-card h-100">
                                        <Card.Body>
                                            <Card.Title className="text-left">
                                                {data.title}
                                            </Card.Title>
                                            <p>{data.description}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                    <Col lg={6}>
                        <img
                            src="/assets/hero-2.png"
                            alt="IMax Laser - About"
                            className="img-fluid rounded"
                            style={{ maxHeight: "400px", objectFit: "cover", width: "100%" }}
                        />
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default About;

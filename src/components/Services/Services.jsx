import React from "react";
import { Card, Col, Row, Container } from "react-bootstrap";
import { motion } from "framer-motion";
import '../../styles/Services.css'

const ServicesSection = ({ id }) => {
    const services = [
        {
            icon: "/assets/laser-cutting.png",
            title: "Laser Cutting",
            description: "Accurate cutting for thicknesses from 0.3mm to 50mm in Mild Steel, Carbon Steel, Stainless Steel, Aluminium, Brass & Copper.",
            slug: "laser-cutting",
        },
        {
            icon: "/assets/cnc-bending.png",
            title: "CNC Bending & Folding",
            description: "400-ton CNC bending machines with 4100 mm length capacity, delivering high-end bending and forming solutions.",
            slug: "cnc-folding",
        },
        {
            icon: "/assets/cad-design.png",
            title: "CAD Design & Prototyping",
            description: "End-to-end CAD support and prototype manufacturing to reduce time-to-market.",
            slug: "cad-design"
        },
        {
            icon: "/assets/fabrication.png",
            title: "Fabrication & Welding",
            description: "Complete fabrication and assembly with MIG, TIG, and Arc welding capabilities.",
            slug: "general-fabrication"
        },
        {
            icon: "/assets/powdercoating.png",
            title: "Powder Coating & Finishing",
            description: "Durable, corrosion-resistant finishing for industrial and automotive applications.",
            slug: "powder-coating"
        }
    ];

    return (
        <Container className="services-section py-5 text-center" id={id}>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.3 }}
                className="mb-5"
            >
                <h1 className="services-heading">Our Services</h1>
                <div className="heading-underline"></div>
            </motion.div>

            <Row className="g-4 align-items-center justify-content-center">
                {services.map((service, index) => (
                    <Col md={4} xs={12} sm={2} key={index} >
                        <motion.div
                            initial={{ opacity: 0, x: -80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: false, amount: 0.2 }}
                            className="serviceCardParent"
                        >
                            <a href={`/services/${service.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                                <Card className="service-card h-100 shadow-sm">
                                    <Card.Body>
                                        <img src={`${service.icon}`} alt={service.title} style={{ height: 80, width: 80, marginBottom: "10px" }} />
                                        <Card.Title>{service.title}</Card.Title>
                                        <Card.Text>{service.description}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </a>
                        </motion.div>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default ServicesSection;

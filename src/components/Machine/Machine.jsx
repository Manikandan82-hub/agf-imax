import React, { useState } from "react";
import { motion } from "framer-motion";
import { Modal, Table, Carousel, Row, Col } from "react-bootstrap";
import { machinesData } from "../../data/machinesData";
import "../../styles/Machines.css";

const Machines = ({ id }) => {
    const [selectedMachine, setSelectedMachine] = useState(null);
    const [carouselIndex, setCarouselIndex] = useState(0);

    return (
        <section className="machines-section" id={id}>
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.3 }}
                className="mb-5 about-content"
            >
                <h1 className="services-heading">Machines & Technology</h1>
                <div className="heading-underline mb-3"></div>
                <h2>We invest in world-class machines to deliver precision at scale.</h2>
            </motion.div>

            {/* Machines Grid */}
            <div className="machines-grid">
                {machinesData.map((machine) => (
                    <a

                        key={machine.id}
                        href={`/machines/${machine.id}`}
                        className="machine-card"
                        style={{ cursor: "pointer" }}
                    >
                        <img
                            src={machine.images[0]}
                            alt={machine.name}
                            className="machine-img"
                        />
                        <h4 className="machine-name">{machine.name}</h4>
                        <p className="machine-desc">{machine.description}</p>
                    </a>
                ))}
            </div>

            {/* Modal */}
            {/* {selectedMachine && (
                <Modal
                    show={true}
                    onHide={() => setSelectedMachine(null)}
                    size="lg"
                    centered
                    scrollable
                >
                    <Modal.Header closeButton>
                        <Modal.Title>{selectedMachine.name}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Row>
                            <Col md={6}>
                                <Carousel
                                    activeIndex={carouselIndex}
                                    onSelect={(idx) => setCarouselIndex(idx)}
                                    indicators={false}
                                >
                                    {selectedMachine.images.map((img, idx) => (
                                        <Carousel.Item key={idx}>
                                            <img
                                                className="d-block w-100 rounded"
                                                src={img}
                                                alt={`${selectedMachine.name}-${idx}`}
                                                style={{ height: "300px", objectFit: "contain" }}
                                            />
                                        </Carousel.Item>
                                    ))}
                                </Carousel>

                                <div className="d-flex mt-2 gap-2 flex-wrap">
                                    {selectedMachine.images.map((img, idx) => (
                                        <img
                                            key={idx}
                                            src={img}
                                            alt={`thumb-${idx}`}
                                            onClick={() => setCarouselIndex(idx)}
                                            className={`thumb-img ${carouselIndex === idx ? "active-thumb" : ""
                                                }`}
                                            style={{ width: "60px", cursor: "pointer" }}
                                        />
                                    ))}
                                </div>
                            </Col> */}

                            {/* Right: Machine Details */}
                            {/* <Col md={6}>
                                <p>{selectedMachine.description}</p>

                                {selectedMachine.type && (
                                    <p>
                                        <strong>Type:</strong> {selectedMachine.type}
                                    </p>
                                )}

                                {selectedMachine.cuttingCapacity && (
                                    <>
                                        <h5>Cutting Capacity:</h5>
                                        <Table borderless size="sm">
                                            <tbody>
                                                {Object.entries(
                                                    selectedMachine.cuttingCapacity
                                                ).map(([material, value], idx) => (
                                                    <tr key={idx}>
                                                        <td>{material}</td>
                                                        <td>{value}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </>
                                )}

                                {selectedMachine.bendingLength && (
                                    <p>
                                        <strong>Bending Length:</strong>{" "}
                                        {selectedMachine.bendingLength}
                                    </p>
                                )}

                                {selectedMachine.bendingTonnage && (
                                    <p>
                                        <strong>Bending Tonnage:</strong>{" "}
                                        {selectedMachine.bendingTonnage}
                                    </p>
                                )}

                                {selectedMachine.supportedMaterials && (
                                    <p>
                                        <strong>Supported Materials:</strong>{" "}
                                        {selectedMachine.supportedMaterials.join(", ")}
                                    </p>
                                )}

                                {Array.isArray(selectedMachine.fileFormats) &&
                                    selectedMachine.fileFormats.length > 0 && (
                                        <p>
                                            <strong>Accepted File Formats:</strong>{" "}
                                            {selectedMachine.fileFormats.join(", ")}
                                        </p>
                                    )}
                            </Col>
                        </Row>
                    </Modal.Body>
                </Modal>
            )} */}
        </section>
    );
};

export default Machines;

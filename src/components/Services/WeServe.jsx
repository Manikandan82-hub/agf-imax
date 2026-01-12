import React from "react";
import { Card, Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import '../../styles/WeServe.css'
import { industries } from "./industries";
const IndustriesSection = ({ id }) => {
    return (
        <Container className="services-section py-5 text-center" id={id}>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.3 }}
                className="mb-5 about-content"
            >
                <h1 className="services-heading">Industries We Serve</h1>
                <div className="heading-underline mb-3"></div>
                <h2>At IMax, our fabrication expertise extends across diverse sectors, delivering precision, durability, and fast turnaround for both prototypes and large-scale production.
                </h2>
            </motion.div>

            <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                breakpoints={{
                    576: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    992: { slidesPerView: 4 },
                }}
                style={{ height: "350px" }}
            >
                {industries.map((industry) => (
                    <SwiperSlide key={industry.slug}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="weserve-card"
                        >
                            <a href={`/products/${industry.slug}`} style={{ textDecoration: "none", color: "black" }}>
                                <div className="industry-card">
                                    <img src={industry.icon} alt={industry.title} height={"100px"} weight={"150px"} />
                                    <h3>{industry.title}</h3>
                                    <p>{industry.description}</p>
                                </div>
                            </a>
                        </motion.div>
                    </SwiperSlide>
                ))}
            </Swiper>


            {/* JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Service",
                        "serviceType": "Laser Cutting & Fabrication",
                        "provider": {
                            "@type": "Organization",
                            "name": "IMax Laser",
                            "address": {
                                "@type": "PostalAddress",
                                "addressLocality": "Chennai",
                                "addressRegion": "Tamil Nadu",
                                "addressCountry": "India"
                            }
                        },
                        "areaServed": { "@type": "Place", "name": "Chennai, India" },
                        "offers": industries.map((ind) => ({ "@type": "Offer", name: ind.title }))
                    })
                }}
            />
        </Container>
    );
};

export default IndustriesSection;

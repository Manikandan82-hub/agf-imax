import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import "../../styles/HeroSection.css";
import { Link } from "react-scroll";
import { Button } from "react-bootstrap";


export default function HeroSection({ id }) {
    // 🔹 Only images in array (dynamic)
    const images = ['/assets/laset-cutting-bg.png', '/assets/laser-cutting-2.png', '/assets/laser-cutting-3.png'];

    return (
        <section className="hero-carousel" id={id} style={{ position: "relative" }}>
            <div className="hero-slide">
                {/* 🔹 Static Content (always visible, does not swipe) */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="slide-content"
                    style={{ flex: 1, textAlign: "start" }}
                >
                    <h1>Prototype to Production - Precision Metal Parts in Days!</h1>
                    <p>Faster product development with IMax’s high-speed laser cutting, CNC bending & finishing — backed by ISO quality and sub-0.5 mm tolerances.</p>
                    <p style={{ fontSize: "var(--font-small)" }}>ISO 9001 certified • 10,000 sq ft facility • Serving 8+ industries
                    </p>
                    <div className="btnParent">
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            offset={-70}
                            className="btnRed"
                        >
                            Get a Quote Now
                        </Link>
                        <Link
                            to="machine"
                            smooth={true}
                            duration={500}
                            offset={-70}
                            className="btnBlue"
                        >View Capabilities
                        </Link>
                    </div>
                </motion.div>

                {/* 🔹 Dynamic Swiper (images only) */}
                <div className="slide-parent" style={{ position: "relative", textAlign: "right", width: "50%" }}>
                    <div className="image-blob">
                        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                            <path fill="var(--primary-color)" d="M38.8,-64.2C48.8,-54,54.4,-40.7,60.6,-27.5C66.8,-14.4,73.7,-1.4,74.7,12.7C75.6,26.7,70.7,41.8,59.5,47.6C48.3,53.3,30.9,49.6,15.3,56.1C-0.3,62.5,-14.2,78.9,-24.6,78.4C-35,77.8,-42,60.1,-51.6,46.2C-61.2,32.4,-73.5,22.4,-74.6,11.1C-75.7,-0.3,-65.7,-12.8,-58.2,-25.4C-50.7,-38,-45.6,-50.6,-36.3,-61C-27,-71.5,-13.5,-79.8,0.5,-80.5C14.4,-81.2,28.9,-74.3,38.8,-64.2Z" transform="translate(100 100)" />
                        </svg>
                    </div>
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        loop={true} effect="fade"
                        fadeEffect={{ crossFade: true }}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        pagination={false} // no dots, you can enable if needed
                        slidesPerView={1}
                    >
                        {images.map((img, index) => (
                            <SwiperSlide key={index}>
                                <motion.div
                                    className="slide-image"
                                    initial={{ opacity: 0, x: 100 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                >
                                    <img
                                        src={img}
                                        alt={`Hero Slide ${index + 1}`}
                                        className="image"
                                    />
                                </motion.div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}

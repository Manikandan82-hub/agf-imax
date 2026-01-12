import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import { FaStar, FaRegStar } from "react-icons/fa";  // ⭐ import icons
import "../../styles/Testimonials.css";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
    {
        name: "Arun Kumar",
        role: "Client - Automotive",
        feedback:
            "Great service and very professional team. The precision and quality were excellent.",
        img: 'https://randomuser.me/api/portraits/men/82.jpg',
        rating: 5,
    },
    {
        name: "Priya Sharma",
        role: "Client - Construction",
        feedback:
            "They delivered on time and maintained top-notch quality. Highly recommend!",
        img: 'https://randomuser.me/api/portraits/men/81.jpg',
        rating: 4,
    },
    {
        name: "Vijay Patel",
        role: "Client - Manufacturing",
        feedback:
            "Very efficient and reliable. Their expertise really shows in the work.",
        img: 'https://randomuser.me/api/portraits/men/80.jpg',
        rating: 5,
    },
    {
        name: "Vijay Patel",
        role: "Client - Manufacturing",
        feedback:
            "Very efficient and reliable. Their expertise really shows in the work.",
        img: 'https://randomuser.me/api/portraits/men/80.jpg',
        rating: 5,
    },
];

const Testimonials = () => {
    return (
        <section className="testimonials-section">
            <h2
                className="services-heading"
            >
                What Our Clients Say
            </h2>
            <div className="heading-underline mb-3"></div>

            <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={15}   // use 10–20 for neat spacing
                slidesPerView={1}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                breakpoints={{
                    768: { slidesPerView: 2, spaceBetween: 20 },
                    1024: { slidesPerView: 4, spaceBetween: 25 },
                }}
            >

                {testimonials.map((t, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="testimonial-bubble-design"
                        >
                            <div style={{ display: "flex", alignItems: 'center' }}>
                                <p className="feedback-bubble">“{t.feedback}”</p>

                                <img src={t.img} alt={t.name} className="user-img" />
                            </div>

                            <div className="rating">
                                {[...Array(5)].map((_, i) =>
                                    i < t.rating ? <FaStar key={i} color="#F39C12" /> : <FaRegStar key={i} color="#ccc" />
                                )}
                            </div>

                            <h4 className="name">{t.name}</h4>
                            <span className="position">{t.role}</span>
                        </div>
                    </SwiperSlide>

                ))}
            </Swiper>
        </section>
    );
};

export default Testimonials;

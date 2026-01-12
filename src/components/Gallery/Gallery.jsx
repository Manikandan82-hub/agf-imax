import React, { useState } from "react";
import { motion } from "framer-motion";
import { galleryData } from "../../data/galleryData";
import "../../styles/Gallery.css";

const GallerySection = ({ id, limit }) => {
    const categories = Object.keys(galleryData);
    const [activeCategory, setActiveCategory] = useState(categories[0]);

    // 👇 Show limited images on homepage
    const images = limit
        ? galleryData[activeCategory].slice(0, limit)
        : galleryData[activeCategory];

    return (
        <motion.div className="gallery-page" id={id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}>
            <div
            >
                <h1 className="services-heading">Our Gallery</h1>
                <div className="heading-underline"></div>

                <div className="category-buttons">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`category-btn ${activeCategory === cat ? "active" : ""}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div
                className="gallery-grid"
            >
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`${activeCategory}-${index}`}
                        className="gallery-img"
                    />
                ))}
            </div>

            {/* 👇 Show "View Our Works" button ONLY if limited */}
            {
                limit && (
                    <div className="text-center mt-5">
                        <a href="/gallery" className="view-works-btn">
                            View Our Works
                        </a>
                    </div>
                )
            }
        </motion.div >
    );
};

export default GallerySection;

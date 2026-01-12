import React, { useState } from "react";
import { motion } from "framer-motion";
import { galleryData } from "../../data/galleryData";  // 👈 Import data
import "../../styles/GalleryPage.css";

const GalleryPage = ({ id }) => {
    const categories = Object.keys(galleryData);
    const [activeCategory, setActiveCategory] = useState(categories[0]);

    return (
        <div className="gallery-page" id={id}>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
            >
                <h1 className="services-heading">Full Gallery</h1>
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
            </motion.div>

            <motion.div
                className="gallery-grid"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
            >
                {galleryData[activeCategory].map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`${activeCategory}-${index}`}
                        className="gallery-img"
                    />
                ))}
            </motion.div>
        </div>
    );
};

export default GalleryPage;

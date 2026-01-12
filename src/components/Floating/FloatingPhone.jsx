import React, { useState, useEffect } from "react";
import { FiPhone, FiMessageSquare } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const FloatingContacts = () => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setShow(true); // show when scrolled down
            } else {
                setShow(false); // hide at top
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    style={styles.container}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    transition={{ duration: 0.3 }}
                >
                    {/* Phone button */}
                    <motion.a
                        href="tel:+918610874684"
                        style={styles.buttonWrapper}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <FiPhone size={24} color="white" />
                    </motion.a>

                    {/* WhatsApp button */}
                    <motion.a
                        href="https://wa.me/918610874684?text=Hello!%20I%20want%20to%20chat."
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.buttonWrapper}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <FiMessageSquare size={24} color="white" />
                    </motion.a>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const styles = {
    container: {
        position: "fixed",
        right: "20px",
        bottom: "20px", // show at bottom when scrolling
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        zIndex: 1000,
    },
    buttonWrapper: {
        backgroundColor: "var(--primary-color)",
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
        textDecoration: "none",
    },
};

export default FloatingContacts;

import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { HiMenuAlt3 } from "react-icons/hi";
import { animateScroll as scroll } from "react-scroll";
import '../../styles/Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            // Update the URL hash without reloading
            window.history.replaceState(null, '', id === 'hero' ? '/' : `/#${id}`);
        }
    };

    return (
        <Navbar
            expand="lg"
            sticky="top"
            className={`shadow-sm header-navbar ${scrolled ? "scrolled" : ""}`}
        >
            <Container fluid className="d-flex align-items-center justify-content-between header">

                <Navbar.Brand
                    onClick={() => {
                        // If we are on home page, scroll to top
                        if (window.location.pathname === '/') {
                            scroll.scrollToTop();
                        } else {
                            // Otherwise navigate to homepage
                            window.location.href = '/';
                        }
                    }}
                    className="fw-bold"
                    style={{ color: "var(--primary-color)", cursor: 'pointer', padding: '0' }}
                >
                    <img
                        src="/assets/imaxlogo.svg"
                        alt="Imax Logo"
                        height={"65px"}
                        width={"95px"}
                        className="headerLogo"
                        style={{ objectFit: "cover", objectPosition: "center", position: "relative" }}
                    />
                </Navbar.Brand>


                <Navbar.Toggle aria-controls="basic-navbar-nav">
                    <span className="custom-toggler-icon">
                        <HiMenuAlt3 size={28} color="black" />
                    </span>
                </Navbar.Toggle>

                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <a
                            className="navLink"
                            onClick={() => {
                                if (window.location.pathname === '/') {
                                    scrollToSection("hero");
                                } else {
                                    window.location.href = '/';
                                }
                            }}
                        >
                            Home
                        </a>
                        <a className="navLink" onClick={() => scrollToSection("about")}>About Us</a>
                        <a className="navLink" onClick={() => scrollToSection("services")}>Services</a>
                        <a className="navLink" onClick={() => scrollToSection("gallery")}>Gallery</a>
                        <a className="navLink" onClick={() => scrollToSection("careers")}>Careers</a>
                        <a className="navLink" onClick={() => scrollToSection("contact")}>Contact</a>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;

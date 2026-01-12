import React from "react";
import "../../styles/Footer.css";
import { FiPhone, FiMail } from "react-icons/fi";
import SocialLinks from "../SocialLinks/SocialIcons";
import { services } from "../../data/services";
import { Button } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About + Logo */}
        <div className="footer-section about">
          <img
            src="/assets/imaxlogo.svg"
            alt="IMax Laser Logo"
            height={"160px"}
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <SocialLinks />
        </div>

        {/* Contact Info */}
        <div className="footer-section contact">
          <h3>Contact Info</h3>
          <p>
            K1, 7th Street, Ambattur Industrial Estate,
            <br /> Chennai - 58
          </p>
          <p>
            <FiPhone style={{ marginRight: "8px" }} /> +91 - 8610874684
          </p>
          <p>
            <FiMail style={{ marginRight: "8px" }} /> imaxlaser22@gmail.com
          </p>

        </div>

        {/* Core Services */}
        <div className="footer-section services">
          <h3>Core Services</h3>
          <ul>
            {services.map((data, ind) => (
              <li key={ind}>{data.title}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 IMax Laser. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

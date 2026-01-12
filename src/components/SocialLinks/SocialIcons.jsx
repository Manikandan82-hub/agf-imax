"use client";
import React from "react";
import { SocialIcon } from "react-social-icons";
import '../../styles/SocialLinks.css'

const SocialLinks = () => {
  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <a href="https://www.facebook.com/profile.php?id=61580172004746" target="_blank">
        <img
          src="/assets/facebook.png"
          width={40}
          height={40}
          alt="fb"
          className="icon"
        />
      </a>
      <a
        href="https://www.instagram.com/imax_laser_/"
        target="_blank"
      >
        <img
          src="/assets/instagram.png"
          width={40}
          height={40}
          alt="insta"
          style={{
            height: "38px !important",
            width: "38px !important",
            objectFit: "contain",
          }}
        />
      </a>
      <a
        href="https://www.linkedin.com/company/imax-laser/"
        target="_blank"
      >
        <img
          src="/assets/linkedin.png"
          width={38}
          height={38}
          alt="ln"
          className="linkedin"
        />
      </a>
      <SocialIcon
        url="https://wa.me/918610874684"
        network="whatsapp"
        bgColor="#25D366"
        fgColor="#fff"
        style={{ height: 33, width: 33 }}
        target="_blank"
      />
      <a
        href="https://www.youtube.com/@ImaxLaser"
        target="_blank"
      >
        <img
          src="/assets/youtube.png"
          width={40}
          height={40}
          alt="yb"
          className="icon"
        />
      </a>
    </div>
  );
};

export default SocialLinks;

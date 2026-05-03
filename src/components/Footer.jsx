import React from "react";
import {
  FaFacebook,
  FaTiktok,
  FaTelegram,
  FaTwitter,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

import myPhoto from "../assets/GCTV746.JPG"; // <-- put your image here

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left - Image and About */}
        <div className="footer-about">
          <img src={myPhoto} alt="Yoal Gatluak" className="footer-img" />
          <p className="about-text">
            Hi, I'm Yoal Gatluak, the creator of Gowdiit Language School. I
            built this free platform to help students learn, practice, improve,
            and test their English language skills without any cost.
          </p>
        </div>

        {/* Right - Social Links */}
        <div className="footer-social">
          <h3>Connect with me</h3>
          <div className="social-icons">
            <a
              href="https://web.facebook.com/yoal.gatluak.3"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.tiktok.com/@gowdiit5"
              target="_blank"
              rel="noreferrer"
            >
              <FaTiktok />
            </a>
            <a href="https://t.me/gowdiit" target="_blank" rel="noreferrer">
              <FaTelegram />
            </a>
            <a
              href="https://twitter.com/yoalgatluak"
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.linkedin.com/in/yoalgatluak"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://wa.me/251922982783"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Gowdiit Language School — Free English Learning Platform</p>
        <p>Learn English Online | Free Courses | Practice Tests</p>
      </div>
    </footer>
  );
};

export default Footer;

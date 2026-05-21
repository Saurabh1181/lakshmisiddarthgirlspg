import React from "react";
import "./Footer.css";
import { HiLocationMarker } from "react-icons/hi";
import { FiInstagram, FiTwitter, FiFacebook, FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <div className="f-wrapper">
      <div className="paddings innerWidth f-container">
        <div className="flexColStart f-brand">
          <img src="/logo.png" alt="Rental logo" className="f-logo" />
          <span className="secondaryText f-brandText">
            Our vision is to make everyone find a cozy, affordable home they love.
          </span>
          <div className="flexCenter f-social">
            <a href="#" aria-label="Instagram">
              <FiInstagram size={20} />
            </a>
            <a href="#" aria-label="Twitter">
              <FiTwitter size={20} />
            </a>
            <a href="#" aria-label="Facebook">
              <FiFacebook size={20} />
            </a>
          </div>
        </div>

        <div className="flexColStart f-links">
          <span className="sectionTitle">Quick Links</span>
          <a href="#residencies">Residencies</a>
          <a href="#services">Services</a>
          <a href="#location">Location</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="flexColStart f-contact">
          <span className="sectionTitle">Contact</span>
          <div className="contactItem">
            <HiLocationMarker color="var(--blue)" size={22} />
            <span>Bangalore, India</span>
          </div>
          <div className="contactItem">
            <FiMail size={20} />
            <span>bhaskarkumarsingh2013@gmail.com</span>
          </div>
          <div className="newsletter">
            <span className="newsletterTitle">Get rental alerts</span>
            <div className="newsletterInput">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      <div className="f-bottom flexCenter">
        <span>© 2026 Rental. All Right Reserved By lakshmisiddarthagirlspg.</span>
        <div className="flexCenter f-bottomMenu">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </div>
  );
};

export default Footer;

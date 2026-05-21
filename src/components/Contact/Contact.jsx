import React from "react";
import "./Contact.css";
import { MdCall } from "react-icons/md";
import { MdOutlineAttachEmail } from "react-icons/md";
import {HiChatBubbleBottomCenter} from 'react-icons/hi2';
import { MdWhatsapp } from "react-icons/md";
const Contact = () => {
  return (
    <div id="contact-us" className="c-wrapper">
      <div className="paddings innerWidth flexCenter c-container">
        {/* left side */}
        <div className="flexColStart c-left">
          <span className="orangeText">Our Contact Us</span>
          <span className="primaryText">Easy to contact us</span>
          <span className="secondaryText">
            We always ready to help by providijng the best services for you. We
            beleive a good blace to live can make your life better{" "}
          </span>

          <div className="flexColStart contactModes">
            {/* first row */}
            <div className="flexStart row">
              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <MdCall size={25} />
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Call</span>
                    <span className="secondaryText">+91 7892227039</span>
                  </div>
                </div>
                <a href="tel:+917892227039" className="flexCenter button">Call now</a>
              </div>

              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <MdWhatsapp size={25} />
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">WhatsApp</span>
                    <span className="secondaryText">+91 7892227039</span>
                  </div>
                </div>
                <a href="https://wa.me/917892227039" target="_blank" rel="noreferrer" className="flexCenter button">WhatsApp now</a>
              </div>
            </div>

            {/* second row */}
            <div className="flexStart row">
              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <MdOutlineAttachEmail size={25} />
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">E-mail</span>
                    <span className="secondaryText">email your query</span>
                  </div>
                </div>
                <a href="mailto:bhaskarkumarsingh2013@gmail.com?subject=Enquiry" className="flexCenter button">Email Now</a>
              </div>

              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <HiChatBubbleBottomCenter size={25} />
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Message</span>
                    <span className="secondaryText">+91 7892227039</span>
                  </div>
                </div>
                <a href="sms:+917892227039" className="flexCenter button">Message now</a>
              </div>
            </div>
          </div>
        </div>

        {/* right side */}
        <div className="flexEnd c-right">
          <div className="image-container">
            <img src="/contact.jpg" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

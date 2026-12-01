
import { ArrowUpRight, Phone, Mail, Heart, MapPin } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo" aria-label="TEDDY EVENTS home">
            <span>TEDDY</span>
            <small>EVENTS</small>
          </a>

          <p>
            TEDDY EVENTS – Creating Moments. Crafting Memories.
            We provide wedding celebrations, birthday decorations,
            event photography and videography in Nellore,
            Andhra Pradesh, creating beautiful experiences
            worth remembering.
          </p>

          <a
            href="https://www.instagram.com/teddy_events_and_photography?evlk=enc1bXBhdjN3MGc2"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social"
            aria-label="Visit TEDDY EVENTS on Instagram"
          >
            <FaInstagram size={19} />
          </a>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Our Services</a>
          <a href="#gallery">Our Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Our Services</h3>
          <a href="#services">Wedding Celebrations</a>
          <a href="#services">Birthday Celebrations</a>
          <a href="#services">Engagement Ceremonies</a>
          <a href="#services">Reception Events</a>
          <a href="#services">Photography & Videography</a>
          <a href="#services">Complete Event Management</a>
        </div>

        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <a href="tel:+918978024363">
            <Phone size={17} />
            +91 89780 24363
          </a>

          <a href="mailto:saiteddy2000@gmail.com">
            <Mail size={17} />
            saiteddy2000@gmail.com
          </a>

          <a
            href="https://wa.me/918978024363"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Us
            <ArrowUpRight size={17} />
          </a>

          <p className="footer-location">
            <MapPin size={17} />
            Nellore, Andhra Pradesh, India
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} TEDDY EVENTS. All Rights Reserved.
        </p>

        <p className="footer-made">
          Made with <Heart size={14} fill="currentColor" /> for celebrations.
        </p>

        <a href="#home" className="footer-back-top">
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}

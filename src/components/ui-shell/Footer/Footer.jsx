"use client";

import { useState } from "react";

const companyLinks = ["About Us", "Why Us", "Testimonials", "Promotions"];
const helpLinks = ["Contact Us", "Our Venues", "My Account"];
const jobLinks = ["Design Industry", "Development Industry", "Marketing Industry", "Other Industry"];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="footer__top">

        <div className="footer__brand">
          <div className="footer__logo-placeholder" />
          <a href="mailto:reception@loremipsum.com" className="footer__contact-link">
            reception@loremipsum.com
          </a>
          <a href="tel:1800350012" className="footer__contact-link">
            1800 350 012
          </a>
          <div className="footer__socials">
            <a href="#" className="footer__social-icon" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" className="footer__social-icon" aria-label="Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a href="#" className="footer__social-icon" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer__nav-columns">
          <div className="footer__column">
            <h4 className="footer__column-title">Company</h4>
            <ul>
              {companyLinks.map((link) => (
                <li key={link}><a href="#" className="footer__column-link">{link}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer__column">
            <h4 className="footer__column-title">Help</h4>
            <ul>
              {helpLinks.map((link) => (
                <li key={link}><a href="#" className="footer__column-link">{link}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer__column">
            <h4 className="footer__column-title">Jobs</h4>
            <ul>
              {jobLinks.map((link) => (
                <li key={link}><a href="#" className="footer__column-link">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__newsletter">
          <form className="footer__subscribe-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Your Email Address"
              className="footer__email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="footer__subscribe-btn">Subscribe</button>
          </form>
        </div>

      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">© Copyright 2026 Immploy. All Right Reserved</p>
        <div className="footer__legal">
          <a href="#" className="footer__legal-link">Term &amp; Condition</a>
          <a href="#" className="footer__legal-link">Privacy &amp; Policy</a>
        </div>
      </div>
    </footer>
  );
}
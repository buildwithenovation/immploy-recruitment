"use client";

import { useState, useRef, useEffect } from "react";

const categories = [
  "Engineering",
  "Technology",
  "Finance",
  "Marketing",
  "Operations",
  "Human Resources",
];

export default function Header() {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCategoryOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="header">
      <div className="header__logo">
        {/* Replace with your <Image> logo */}
        <span className="header__logo-text">YourBrand</span>
      </div>

      <nav className="header__nav">
        <div
          className="header__dropdown"
          ref={dropdownRef}
        >
          <button
            className={`header__dropdown-trigger ${categoryOpen ? "header__dropdown-trigger--active" : ""}`}
            onClick={() => setCategoryOpen((prev) => !prev)}
            aria-expanded={categoryOpen}
            aria-haspopup="true"
          >
            Category
            <svg
              className={`header__chevron ${categoryOpen ? "header__chevron--open" : ""}`}
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 4L6 8L10 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {categoryOpen && (
            <div className="header__dropdown-menu" role="menu">
              {categories.map((cat) => (
                <a
                  key={cat}
                  href="#"
                  className="header__dropdown-item"
                  role="menuitem"
                  onClick={() => setCategoryOpen(false)}
                >
                  {cat}
                </a>
              ))}
            </div>
          )}
        </div>

        <a href="#" className="header__nav-link">About</a>
        <a href="#" className="header__nav-link">Divisions</a>
        <a href="#" className="header__nav-link">Services</a>
        <a href="#" className="header__nav-link">Contact</a>

        {/* Globe / language switcher */}
        <button className="header__globe-btn" aria-label="Change language">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.4" />
            <ellipse cx="12" cy="12" rx="3.8" ry="9.5" stroke="currentColor" strokeWidth="1.4" />
            <line x1="2.5" y1="9" x2="21.5" y2="9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="2.5" y1="15" x2="21.5" y2="15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>

        <a href="#" className="header__cta">Find a Job</a>
      </nav>
    </header>
  );
}
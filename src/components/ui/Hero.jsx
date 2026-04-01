"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const employmentTypes = [
  { label: "Select Employment Type", value: "" },
  { label: "Locum",              value: "locum" },
  { label: "Fixed-term contract",               value: "fixed-term-contract" },
];

const industries = [
  { label: "Select Industry",                    slug: "" },
  { label: "Doctors",                            slug: "doctors" },
  { label: "Assisted Care",                      slug: "assisted-care" },
  { label: "Clinical Training and Development",  slug: "clinical-training-and-development" },
  { label: "Occupational Health",                slug: "occupational-health" },
  { label: "Hospitality and General",            slug: "hospitality-and-general" },
  { label: "Nursing",                            slug: "nursing" },
  { label: "Allied Health",                      slug: "allied-health" },
  { label: "Radiology",                          slug: "radiology" },
  { label: "Permanent and Contract Placements",  slug: "permanent-and-contract-placements" },
  { label: "Temporary Employment Services",      slug: "temporary-employment-services" },
  { label: "Out-of-Hours Support",               slug: "out-of-hours-support" },
];

export default function Hero() {
  const router = useRouter();

  const [activeTab,      setActiveTab]      = useState("job"); 
  const [keyword,        setKeyword]        = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [industrySlu,    setIndustrySlug]   = useState("");
  const [errors,         setErrors]         = useState({});

  const validate = () => {
    const newErrors = {};
    if (!employmentType) newErrors.employmentType = "Please select an employment type";
    if (!industrySlu)    newErrors.industry       = "Please select an industry";
    return newErrors;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    const base = activeTab === "job" ? "/candidates/divisions" : "/clients/vacancies";
    router.push(`${base}/${industrySlu}`, { scroll: false });
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setErrors({});
  };

  return (
    <section className="hero">
      {/* Background image — place your image in /public e.g. /public/hero-bg.jpg */}
      <div className="hero__bg" aria-hidden="true">
        <Image
          src="/hero-bg.png"
          alt=""
          fill
          priority
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Dark overlay */}
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__title">
          The Best Career Development<br />Platform For You
        </h1>
        <p className="hero__subtitle">
          Make the best decision for your career or build your dream team!
        </p>

        {/* Tab toggle */}
        <div className="hero__tabs" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === "job"}
            className={`hero__tab ${activeTab === "job" ? "hero__tab--active" : ""}`}
            onClick={() => handleTabChange("job")}
          >
            Find a Job
          </button>
          <button
            role="tab"
            aria-selected={activeTab === "employee"}
            className={`hero__tab ${activeTab === "employee" ? "hero__tab--active" : ""}`}
            onClick={() => handleTabChange("employee")}
          >
            Find an Employee
          </button>
        </div>

        {/* Search bar */}
        <form className="hero__search-bar" onSubmit={handleSearch} noValidate>

          {/* Keyword — optional */}
          <div className="hero__search-field">
            <label className="hero__search-label">Enter Keyword</label>
            <input
              type="text"
              className="hero__search-input"
              placeholder="Job title, keywords, company"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          <div className="hero__search-divider" aria-hidden="true" />

          {/* Employment Type — required */}
          <div className={`hero__search-field ${errors.employmentType ? "hero__search-field--error" : ""}`}>
            <label className="hero__search-label">
              Employment Type
              <span className="hero__required" aria-hidden="true"> *</span>
            </label>
            <div className="hero__select-wrapper">
              <select
                className="hero__select"
                value={employmentType}
                onChange={(e) => {
                  setEmploymentType(e.target.value);
                  setErrors((prev) => ({ ...prev, employmentType: undefined }));
                }}
                aria-required="true"
                aria-invalid={!!errors.employmentType}
              >
                {employmentTypes.map((type) => (
                  <option key={type.value} value={type.value} disabled={type.value === ""}>
                    {type.label}
                  </option>
                ))}
              </select>
              <svg className="hero__select-chevron" width="14" height="14" viewBox="0 0 12 12" fill="none">
                <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            {errors.employmentType && (
              <span className="hero__error-msg">{errors.employmentType}</span>
            )}
          </div>

          <div className="hero__search-divider" aria-hidden="true" />

          {/* Industry — required */}
          <div className={`hero__search-field ${errors.industry ? "hero__search-field--error" : ""}`}>
            <label className="hero__search-label">
              Industry
              <span className="hero__required" aria-hidden="true"> *</span>
            </label>
            <div className="hero__select-wrapper">
              <select
                className="hero__select"
                value={industrySlu}
                onChange={(e) => {
                  setIndustrySlug(e.target.value);
                  setErrors((prev) => ({ ...prev, industry: undefined }));
                }}
                aria-required="true"
                aria-invalid={!!errors.industry}
              >
                {industries.map((ind) => (
                  <option key={ind.slug} value={ind.slug} disabled={ind.slug === ""}>
                    {ind.label}
                  </option>
                ))}
              </select>
              <svg className="hero__select-chevron" width="14" height="14" viewBox="0 0 12 12" fill="none">
                <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            {errors.industry && (
              <span className="hero__error-msg">{errors.industry}</span>
            )}
          </div>

          {/* Search button */}
          <button type="submit" className="hero__search-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
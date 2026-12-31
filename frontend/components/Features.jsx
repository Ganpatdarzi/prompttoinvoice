"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { featuresStyles } from "@/assets/dummyStyles";

const FeatureCard = ({ title, desc, icon, delay = 0 }) => (
  <div
    className={featuresStyles.featureCard}
    style={{ transitionDelay: `${delay}ms` }}
  >
    <div className={featuresStyles.featureCardGradient}></div>
    <div className={featuresStyles.featureCardBorder}></div>
    <div className={featuresStyles.featureCardContent}>
      <div className={featuresStyles.featureCardIconContainer}>{icon}</div>
      <div className={featuresStyles.featureCardTextContainer}>
        <h4 className={featuresStyles.featureCardTitle}>{title}</h4>
        <p className={featuresStyles.featureCardDescription}>{desc}</p>
      </div>
    </div>
  </div>
);

const Features = () => {
  const router = useRouter();
  const features = [
    {
      title: "AI Invoice Parsing",
      desc: "Paste freeform text and let AI extract client details, line items, and totals into a draft invoice in seconds.",
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14,2 14,8 20,8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10,9 9,9 8,9" />
        </svg>
      ),
    },
    {
      title: "Pakistan-Ready Invoices",
      desc: "Create invoices in PKR with GST/NTN fields, business branding, and clean totals for local clients.",
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      ),
    },
    {
      title: "Preview & Manage",
      desc: "Save drafts, preview invoices, update statuses, and keep your business profile ready for the next invoice.",
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14,2 14,8 20,8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10,9 9,9 8,9" />
        </svg>
      ),
    },
  ];

  return (
    <section id="features" className={featuresStyles.section}>
      <div className={featuresStyles.backgroundBlob1}></div>
      <div className={featuresStyles.backgroundBlob2}></div>
      <div className={featuresStyles.backgroundBlob3}></div>

      <div className={featuresStyles.container}>
        <div className={featuresStyles.headerContainer}>
          <div className={featuresStyles.badge}>
            <span className={featuresStyles.badgeDot}></span>
            <span className={featuresStyles.badgeText}>Powerful Features</span>
          </div>

          <h2 className={featuresStyles.title}>
            Built for{" "}
            <span className={featuresStyles.titleGradient}>Speed & Clarity</span>
          </h2>

          <p className={featuresStyles.subtitle}>
            A simple, focused workflow to create, manage, and preview invoices
            without unnecessary complexity.
          </p>
        </div>

        <div className={featuresStyles.featuresGrid}>
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              desc={feature.desc}
              icon={feature.icon}
              delay={index * 100}
            />
          ))}
        </div>

        <div className={featuresStyles.bottomCtaContainer}>
          <button
            type="button"
            className={featuresStyles.bottomCtaButton}
            onClick={() => router.push("/signup?from=%2Fapp%2Fcreate-invoice")}
          >
            <span>Start creating invoices</span>
            <svg
              className={featuresStyles.bottomCtaButtonIcon}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { pricingStyles, pricingCardStyles } from "@/assets/dummyStyles";
import { SignedIn, SignedOut, useAuth } from "@/context/AuthContext";

const PricingCard = ({
  title,
  price,
  period,
  description,
  features = [],
  isPopular = false,
  isAnnual = false,
  delay = 0,
  onCtaClick,
}) => (
  <div
    className={`${pricingCardStyles.card} ${
      isPopular ? pricingCardStyles.cardPopular : pricingCardStyles.cardRegular
    }`}
    style={{ transitionDelay: `${delay}ms` }}
  >
    {isPopular && (
      <div className={pricingCardStyles.popularBadge}>
        <div className={pricingCardStyles.popularBadgeContent}>Most Popular</div>
      </div>
    )}
    {isPopular && <div className={pricingCardStyles.gradientOverlay} />}
    <div className={pricingCardStyles.animatedBorder}></div>

    <div className={pricingCardStyles.content}>
      <div className={pricingCardStyles.header}>
        <h3
          className={`${pricingCardStyles.title} ${
            isPopular ? pricingCardStyles.titlePopular : pricingCardStyles.titleRegular
          }`}
        >
          {title}
        </h3>
        <p className={pricingCardStyles.description}>{description}</p>
      </div>
      <div className={pricingCardStyles.priceContainer}>
        <div className={pricingCardStyles.priceWrapper}>
          <span
            className={`${pricingCardStyles.price} ${
              isPopular ? pricingCardStyles.pricePopular : pricingCardStyles.priceRegular
            }`}
          >
            {price}
          </span>
          {period && <span className={pricingCardStyles.period}>/{period}</span>}
        </div>
        {isAnnual && (
          <div className={pricingCardStyles.annualBadge}>Save 20% annually</div>
        )}
      </div>
      <ul className={pricingCardStyles.featuresList}>
        {features.map((feature, index) => (
          <li key={index} className={pricingCardStyles.featureItem}>
            <div
              className={`
                ${pricingCardStyles.featureIcon}
                ${
                  isPopular
                    ? pricingCardStyles.featureIconPopular
                    : pricingCardStyles.featureIconRegular
                }
              `}
            >
              <svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className={pricingCardStyles.featureText}>{feature}</span>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 12 }}>
        <SignedIn>
          <button
            type="button"
            onClick={() => onCtaClick && onCtaClick({ title, isPopular, isAnnual })}
            className={`
              ${pricingCardStyles.ctaButton}
              ${
                isPopular
                  ? pricingCardStyles.ctaButtonPopular
                  : pricingCardStyles.ctaButtonRegular
              }
            `}
          >
            <span
              className={`
                ${pricingCardStyles.ctaButtonText}
                ${
                  isPopular
                    ? pricingCardStyles.ctaButtonTextPopular
                    : pricingCardStyles.ctaButtonTextRegular
                }
              `}
            >
              {isPopular ? "Get Started" : "Choose Plan"}
            </span>
          </button>
        </SignedIn>

        <SignedOut>
          <button
            type="button"
            onClick={() =>
              onCtaClick &&
              onCtaClick({ title, isPopular, isAnnual }, { openSignInFallback: true })
            }
            className={`
              ${pricingCardStyles.ctaButton}
              ${pricingCardStyles.ctaButtonRegular}
            `}
          >
            <span className={pricingCardStyles.ctaButtonText}>
              Sign in to get started
            </span>
          </button>
        </SignedOut>
      </div>
    </div>

    {isPopular && (
      <>
        <div className={pricingCardStyles.cornerAccent1}></div>
        <div className={pricingCardStyles.cornerAccent2}></div>
      </>
    )}
  </div>
);

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState("monthly");
  const { isSignedIn } = useAuth();
  const router = useRouter();

  const plans = {
    monthly: [
      {
        title: "Starter",
        price: "Rs 0",
        period: "month",
        description: "Perfect for freelancers and small businesses in Pakistan",
        features: [
          "5 invoices per month",
          "AI invoice parsing",
          "PKR invoicing",
          "PDF/print-ready preview",
          "Business profile & logo",
        ],
        isPopular: false,
      },
      {
        title: "Professional",
        price: "Rs 2,999",
        period: "month",
        description: "For growing teams that invoice regularly",
        features: [
          "Unlimited invoices",
          "Advanced AI parsing",
          "Custom branding",
          "GST/NTN fields",
          "Dashboard insights",
          "Priority support",
        ],
        isPopular: true,
      },
      {
        title: "Business",
        price: "Rs 7,999",
        period: "month",
        description: "For agencies and larger operations",
        features: [
          "Everything in Professional",
          "Team-ready workflow",
          "Multiple business profiles (planned)",
          "Dedicated support",
          "Custom onboarding",
        ],
        isPopular: false,
      },
    ],
    annual: [
      {
        title: "Starter",
        price: "Rs 0",
        period: "month",
        description: "Perfect for freelancers and small businesses in Pakistan",
        features: [
          "5 invoices per month",
          "AI invoice parsing",
          "PKR invoicing",
          "PDF/print-ready preview",
          "Business profile & logo",
        ],
        isPopular: false,
        isAnnual: false,
      },
      {
        title: "Professional",
        price: "Rs 2,399",
        period: "month",
        description: "For growing teams that invoice regularly",
        features: [
          "Unlimited invoices",
          "Advanced AI parsing",
          "Custom branding",
          "GST/NTN fields",
          "Dashboard insights",
          "Priority support",
        ],
        isPopular: true,
        isAnnual: true,
      },
      {
        title: "Business",
        price: "Rs 6,399",
        period: "month",
        description: "For agencies and larger operations",
        features: [
          "Everything in Professional",
          "Team-ready workflow",
          "Multiple business profiles (planned)",
          "Dedicated support",
          "Custom onboarding",
        ],
        isPopular: false,
        isAnnual: true,
      },
    ],
  };
  const currentPlans = plans[billingPeriod];

  function handleCtaClick(planMeta, flags = {}) {
    const destination = "/app/create-invoice";
    const selectedPlan = planMeta?.title || "";
    if (flags.openSignInFallback || !isSignedIn) {
      const params = new URLSearchParams({ from: destination });
      if (selectedPlan) params.set("plan", String(selectedPlan));
      router.push(`/login?${params.toString()}`);
      return;
    }
    router.push(destination);
  }

  return (
    <section id="pricing" className={pricingStyles.section}>
      <div className={pricingStyles.bgElement1}></div>
      <div className={pricingStyles.bgElement2}></div>
      <div className={pricingStyles.bgElement3}></div>

      <div className={pricingStyles.container}>
        <div className={pricingStyles.headerContainer}>
          <div className={pricingStyles.badge}>
            <span className={pricingStyles.badgeDot}></span>
            <span className={pricingStyles.badgeText}>Simple Pricing</span>
          </div>

          <h2 className={pricingStyles.title}>
            Simple,{" "}
            <span className={pricingStyles.titleGradient}>Fair Pricing</span>
          </h2>
          <p className={pricingStyles.description}>
            Start free and upgrade as you grow. Prices shown in PKR.
          </p>
          <div style={{ marginTop: 12 }} className={pricingStyles.billingToggle}>
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`${pricingStyles.billingButton} ${
                billingPeriod === "monthly"
                  ? pricingStyles.billingButtonActive
                  : pricingStyles.billingButtonInactive
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setBillingPeriod("annual")}
              className={`${pricingStyles.billingButton} ${
                billingPeriod === "annual"
                  ? pricingStyles.billingButtonActive
                  : pricingStyles.billingButtonInactive
              }`}
            >
              Annual
              <span className={pricingStyles.billingBadge}>Save 20%</span>
            </button>
          </div>
        </div>

        <div className={pricingStyles.grid}>
          {currentPlans.map((plan, index) => (
            <PricingCard
              key={`${billingPeriod}-${plan.title}`}
              {...plan}
              delay={index * 100}
              onCtaClick={handleCtaClick}
            />
          ))}
        </div>
        <div className={pricingStyles.additionalInfo}>
          <div className={pricingStyles.featuresCard}>
            <h3 className={pricingStyles.featuresTitle}>All plans include</h3>
            <div className={pricingStyles.featuresGrid}>
              {[
                "Secure account access",
                "Mobile-friendly interface",
                "PKR currency support",
                "GST/NTN tax fields",
                "Invoice preview & print",
                "Business profile branding",
              ].map((feature, index) => (
                <div key={index} className={pricingStyles.featureItem}>
                  <div className={pricingStyles.featureDot}></div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={pricingStyles.faqCta}>
          <p className={pricingStyles.faqText}>
            Have questions about pricing?{" "}
            <a className={pricingStyles.contactLink} href="mailto:support@prompttoinvoice.local">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

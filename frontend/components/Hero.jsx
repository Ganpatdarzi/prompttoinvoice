"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { heroStyles } from "@/assets/dummyStyles";
import { SignedIn, SignedOut } from "@/context/AuthContext";

const Hero = () => {
  const router = useRouter();

  const handleSignedInPrimary = () => {
    router.push("/app/create-invoice");
  };

  const handleSignedOutPrimary = () => {
    router.push(`/signup?from=${encodeURIComponent("/app/create-invoice")}`);
  };

  return (
    <section className={heroStyles.section}>
      <div className={heroStyles.bgElement1}></div>
      <div className={heroStyles.bgElement2}></div>
      <div className={heroStyles.bgElement3}></div>

      <div className={heroStyles.gridPattern}></div>

      <div className={heroStyles.container}>
        <div className={heroStyles.grid}>
          {/* LEFT SIDE */}
          <div className={heroStyles.content}>
            <div className={heroStyles.contentInner}>
              <div className={heroStyles.badge}>
                <div className={heroStyles.badgeDot}></div>
                <span className={heroStyles.badgeText}>
                  AI-Powered Invoicing for Pakistan
                </span>
              </div>

              <h1 className={heroStyles.heading}>
                <span className={heroStyles.headingLine1}>Professional</span>
                <br />
                <span className={heroStyles.headingLine2}>Invoices</span>
                <br />
                <span className={heroStyles.headingLine3}>in Seconds</span>
              </h1>

              <p className={heroStyles.description}>
                Turn plain text into professional invoices in PKR.{" "}
                <span className={heroStyles.descriptionHighlight}>
                  Paste any text
                </span>{" "}
                and let AI extract items, calculate totals, and prepare a
                ready-to-send invoice.
              </p>

              {/* CTA */}
              <div className={heroStyles.ctaContainer}>
                <SignedIn>
                  <button
                    type="button"
                    onClick={handleSignedInPrimary}
                    className={heroStyles.primaryButton}
                  >
                    <div className={heroStyles.primaryButtonOverlay}></div>
                    <span className={heroStyles.primaryButtonText}>
                      Create Invoice
                    </span>
                    <svg
                      className={heroStyles.primaryButtonIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14m-7-7l7 7-7 7" />
                    </svg>
                  </button>
                </SignedIn>

                <SignedOut>
                  <button
                    type="button"
                    onClick={handleSignedOutPrimary}
                    className={heroStyles.primaryButton}
                  >
                    <div className={heroStyles.primaryButtonOverlay}></div>
                    <span className={heroStyles.primaryButtonText}>
                      Start Free
                    </span>
                    <svg
                      className={heroStyles.primaryButtonIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14m-7-7l7 7-7 7" />
                    </svg>
                  </button>
                </SignedOut>

                <a href="#features" className={heroStyles.secondaryButton}>
                  <span>Explore Features</span>
                  <svg
                    className={heroStyles.secondaryButtonIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </a>
              </div>

              {/* Features */}
              <div className={heroStyles.featuresGrid}>
                {[
                  {
                    label: "AI-Powered",
                    desc: "Smart text parsing",
                    icon: (
                      <svg
                        className="w-6 h-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
                        <path d="M19 16l0.8 2.2L22 19l-2.2 0.8L19 22l-0.8-2.2L16 19l2.2-0.8L19 16z" />
                      </svg>
                    ),
                  },
                  {
                    label: "Pakistan Ready",
                    desc: "PKR & local tax fields",
                    icon: (
                      <svg
                        className="w-6 h-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M9 8v8M15 8v8M9 12h6" />
                        <path d="M5 7h14M5 17h14" />
                      </svg>
                    ),
                  },
                  {
                    label: "Professional",
                    desc: "Clean invoice preview",
                    icon: (
                      <svg
                        className="w-6 h-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="8" y1="13" x2="16" y2="13" />
                        <line x1="8" y1="17" x2="13" y2="17" />
                      </svg>
                    ),
                  },
                ].map((feature, index) => (
                  <div key={index} className={heroStyles.featureItem}>
                    <div className={heroStyles.featureIcon}>{feature.icon}</div>
                    <div className={heroStyles.featureText}>
                      <div className={heroStyles.featureLabel}>
                        {feature.label}
                      </div>
                      <div className={heroStyles.featureDesc}>
                        {feature.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className={heroStyles.demoColumn}>
            <div className={heroStyles.demoFloating1}></div>
            <div className={heroStyles.demoFloating2}></div>

            <div className={heroStyles.demoContainer}>
              <div className={heroStyles.demoCard}>
                <div className={heroStyles.cardHeader}>
                  <div className="space-y-1">
                    <div className={heroStyles.cardLogoContainer}>
                      <div className={heroStyles.cardLogo}>
                        <svg
                          className="w-5 h-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
                        </svg>
                      </div>
                      <div>
                        <div className={heroStyles.cardClientName}>
                          Karachi Digital Services
                        </div>
                        <div className={heroStyles.cardClientGst}>
                          NTN: 1234567-8
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={heroStyles.cardInvoiceInfo}>
                    <div className={heroStyles.cardInvoiceLabel}>Invoice</div>
                    <div className={heroStyles.cardInvoiceNumber}>
                      #INV-1024
                    </div>
                    <div className={heroStyles.cardStatus}>Paid</div>
                  </div>
                </div>
                <div className={heroStyles.itemsContainer}>
                  {[
                    {
                      description: "Website Design & Development",
                      amount: "Rs 250,000",
                    },
                    { description: "Consultation (2 hours)", amount: "Rs 15,000" },
                    { description: "Hosting Setup", amount: "Rs 10,000" },
                  ].map((item, index) => (
                    <div key={index} className={heroStyles.itemRow}>
                      <div className="flex items-center gap-3">
                        <div className={heroStyles.itemDot}></div>

                        <span className={heroStyles.itemDescription}>
                          {item.description}
                        </span>
                        <span className={heroStyles.itemAmount}>
                          {item.amount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={heroStyles.calculationContainer}>
                  <div className={heroStyles.calculationRow}>
                    <span className={heroStyles.calculationLabel}>Subtotal</span>
                    <span className={heroStyles.calculationValue}>Rs 275,000</span>
                  </div>
                  <div className={heroStyles.calculationRow}>
                    <span className={heroStyles.calculationLabel}>GST (0%)</span>
                    <span className={heroStyles.calculationValue}>Rs 0</span>
                  </div>
                  <div className={heroStyles.totalRow}>
                    <span className={heroStyles.totalLabel}>Total Amount</span>
                    <span className={heroStyles.totalValue}>Rs 275,000</span>
                  </div>
                </div>

                <div className={heroStyles.actionButtons}>
                  <button className={heroStyles.previewButton} type="button">
                    <span className={heroStyles.previewButtonText}>Preview</span>
                  </button>
                  <button className={heroStyles.sendButton} type="button">
                    <span className={heroStyles.sendButtonText}>Send Invoice</span>
                  </button>
                </div>
              </div>

              <div className={heroStyles.aiIndicator}>
                <div className={heroStyles.aiIndicatorContent}>
                  <div className={heroStyles.aiIndicatorDot}></div>
                  <span>AI parsed from:</span>
                  <span className={heroStyles.aiIndicatorText}>
                    &quot;Invoice for web design - Rs 250,000&quot;
                  </span>
                </div>
              </div>
              <div className={heroStyles.cornerAccent1}></div>
              <div className={heroStyles.cornerAccent2}></div>
            </div>
            <div className={heroStyles.cardBackground}></div>
          </div>
        </div>

        <div className={heroStyles.scrollIndicator}>
          <div className={heroStyles.scrollContainer}>
            <span className={heroStyles.scrollText}>Scroll to explore</span>
            <div className={heroStyles.scrollBar}>
              <div className={heroStyles.scrollDot}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

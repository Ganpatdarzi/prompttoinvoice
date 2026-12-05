"use client";

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { navbarStyles } from '@/assets/dummyStyles';
import { SignedOut, useAuth } from '@/context/AuthContext';

const Navbar = () => {

    const [mobileOpen, setMobileOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const { isSignedIn } = useAuth();

    const router = useRouter();
    const profileRef = useRef(null);

    useEffect(() => {
        if (isSignedIn) {
            const pathname = window.location.pathname || "/";
            if (
                pathname === '/login' ||
                pathname === '/signup' ||
                pathname.startsWith('/auth') ||
                pathname === "/"
            ) {
                router.replace("/app/dashboard");
            }
        }
    }, [isSignedIn, router]);

    useEffect(() => {
        function onDocClick(e) {
            if (!profileRef.current) return;
            if (!profileRef.current.contains(e.target)) {
                setProfileOpen(false);
            }
        }

        if (profileOpen) {
            document.addEventListener("mousedown", onDocClick);
            document.addEventListener("touchstart", onDocClick);
        }

        return () => {
            document.removeEventListener("mousedown", onDocClick);
            document.removeEventListener("touchstart", onDocClick);
        };
    }, [profileOpen]);

    function goToAuth(page) {
        const from =
            typeof window !== "undefined"
                ? `${window.location.pathname}${window.location.search}`
                : "/app/dashboard";
        setMobileOpen(false);
        router.push(`${page}?from=${encodeURIComponent(from)}`);
    }

    function openSignIn() {
        goToAuth("/login");
    }

    function openSignUp() {
        goToAuth("/signup");
    }

    return (
        <>
            <header className={navbarStyles.header}>
                <div className={navbarStyles.container}>
                    <nav className={navbarStyles.nav}>
                        <div className={navbarStyles.logoSection}>
                            <Link href='/' className={navbarStyles.logoLink} onClick={() => setMobileOpen(false)}>
                                <img src="/logo.png" alt="logo" className={navbarStyles.logoImage} />
                                <span className={navbarStyles.logoText}>
                                    PromptToInvoice
                                </span>
                            </Link>

                            <div className={navbarStyles.desktopNav}>
                                <a href='#features' className={navbarStyles.navLink}>
                                    Features
                                </a>
                                <a href='#pricing' className={navbarStyles.navLinkInactive}>
                                    Pricing
                                </a>
                            </div>
                        </div>

                        <div className='flex items-center gap-4'>
                            <div className={navbarStyles.authSection}>
                                <SignedOut>
                                    <button onClick={openSignIn} className={navbarStyles.signInButton} type='button'>
                                        Sign in
                                    </button>
                                    <button onClick={openSignUp} className={navbarStyles.signUpButton} type='button'>
                                        <div className={navbarStyles.signUpOverlay}></div>
                                        <span className={navbarStyles.signUpText}>Get Started</span>
                                        <svg
                                            className={navbarStyles.signUpIcon}
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <path d="M5 12h14m-7-7l7 7-7 7" />
                                        </svg>
                                    </button>
                                </SignedOut>
                                {isSignedIn && (
                                    <Link href="/app/dashboard" className={navbarStyles.signInButton}>
                                        Dashboard
                                    </Link>
                                )}
                            </div>

                            <button
                                onClick={() => setMobileOpen((value) => !value)}
                                className={navbarStyles.mobileMenuButton}
                                type="button"
                                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                                aria-expanded={mobileOpen}
                            >
                                <div className={navbarStyles.mobileMenuIcon}>
                                    <span className={`${navbarStyles.mobileMenuLine1}${mobileOpen ? navbarStyles.mobileMenuLine1Open : navbarStyles.mobileMenuLine1Closed}`}></span>
                                    <span className={`${navbarStyles.mobileMenuLine2}${mobileOpen ? navbarStyles.mobileMenuLine2Open : navbarStyles.mobileMenuLine2Closed}`}></span>
                                    <span className={`${navbarStyles.mobileMenuLine3}${mobileOpen ? navbarStyles.mobileMenuLine3Open : navbarStyles.mobileMenuLine3Closed}`}></span>
                                </div>
                            </button>
                        </div>
                    </nav>
                </div>

                {mobileOpen && (
                    <div className={`${navbarStyles.mobileMenu} relative z-10`}>
                        <div className={`${navbarStyles.mobileMenuContainer} relative`}>
                            <button
                                type="button"
                                aria-label="Close menu"
                                onClick={() => setMobileOpen(false)}
                                className="absolute right-4 top-3 p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                            >
                                <svg
                                    className="w-5 h-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                >
                                    <path d="M6 6l12 12M18 6L6 18" />
                                </svg>
                            </button>

                            <a
                                href='#features'
                                className={navbarStyles.mobileNavLink}
                                onClick={() => setMobileOpen(false)}
                            >
                                Features
                            </a>
                            <a
                                href='#pricing'
                                className={navbarStyles.mobileNavLink}
                                onClick={() => setMobileOpen(false)}
                            >
                                Pricing
                            </a>

                            <div className={navbarStyles.mobileAuthSection}>
                                <SignedOut>
                                    <button onClick={openSignIn} className={navbarStyles.mobileSignIn} type='button'>
                                        Sign in
                                    </button>

                                    <button onClick={openSignUp} className={navbarStyles.mobileSignIn} type='button'>
                                        Get Started
                                    </button>
                                </SignedOut>
                                {isSignedIn && (
                                    <Link
                                        href="/app/dashboard"
                                        className={navbarStyles.mobileSignIn}
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {mobileOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/40 md:hidden"
                    aria-hidden="true"
                    onClick={() => setMobileOpen(false)}
                />
            )}
        </>
    )
}

export default Navbar;

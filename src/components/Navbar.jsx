'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './Icon';
import { API_ENDPOINTS } from '../config/api';
import { mobileMenu, mobileMenuOverlay, staggerContainer, staggerItem } from '../utils/animations';
import { colors, spacing, shadows, zIndex, borderRadius, typography } from '../styles/designSystem';

function Navbar() {
  const [collapsed, setCollapsed] = useState(true);
  const pathname = usePathname();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (path) => pathname === path;

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.CONTACT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        });
        const data = await response.json();
        if (data.success && data.contactus?.phoneOne) {
          setPhoneNumber(data.contactus.phoneOne);
        } else {
          setPhoneNumber('');
        }
      } catch (error) {
        console.error('Error fetching contact number:', error);
        setPhoneNumber('');
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Format phone number with spaces for display (e.g., 98666 00720)
  const formattedPhone = phoneNumber ? phoneNumber.replace(/(\d{5})(\d{5})/, '$1 $2') : '';

  // Only show the phone link when we actually have a number
  const hasPhoneNumber = !loading && Boolean(phoneNumber);

  const closeMenu = () => setCollapsed(true);

  return (
    <>
      {/* <motion.header
        className="modern-navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: zIndex.sticky,
          backgroundColor: scrolled ? 'rgba(11, 21, 48, 0.95)' : '#0b1530',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          boxShadow: scrolled ? '0 4px 20px rgba(0, 0, 0, 0.3)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          borderBottom: scrolled ? '1px solid rgba(255, 194, 14, 0.1)' : 'none',
        }}
      > */}
      <motion.header
        className="modern-navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1100,
          backgroundColor: '#0b1530',
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.15)',
          transition: 'all 0.3s ease',
          borderBottom: '1px solid rgba(255, 194, 14, 0.08)',
        }}
      >
        <div className="container-fluid">
          {/* <nav
            className="navbar-modern"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: scrolled ? '6px 0' : '8px 0',
              gap: spacing[3],
              transition: 'padding 0.3s ease',
            }}
          > */}
          <nav
            className="navbar w-100"
            // style={{
            //   backgroundColor: scrolled
            //     ? 'rgba(11, 21, 48, 0.95)'
            //     : '#0e1935',
            //   backdropFilter: scrolled ? 'blur(12px)' : 'none',
            //   WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
            //   transition: 'background-color 0.3s ease, backdrop-filter 0.3s ease',
            //   boxShadow: scrolled
            //     ? '0 4px 20px rgba(0,0,0,0.15)'
            //     : 'none',
            //   zIndex: 1050,
            // }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              minHeight: '60px',
              padding: '6px 0',
              gap: '20px',
              backgroundColor: 'transparent',
              position: 'relative',
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              style={{
                zIndex: zIndex.sticky + 1,
                flexShrink: 0,
                backgroundColor: '#ffffff',
                padding: '6px 12px',
                borderRadius: borderRadius.md,
                display: 'inline-flex',
                alignItems: 'center',
                boxShadow: shadows.sm,
              }}
            >
              <motion.img
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="img-fluid logo"
                src="/assets/images/logo/gk_logo.png"
                alt="GK Cabs Logo"
                style={{
                  height: '30px',
                  width: 'auto',
                  transition: 'height 0.3s ease',
                  display: 'block',
                }}
              />
            </Link>

            {/* Desktop Navigation */}
            <div
              className="desktop-nav"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: spacing[2],
                flex: 1,
                justifyContent: 'center',
              }}
            >
              <ul
                className="nav-links-modern"
                style={{
                  display: 'flex',
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  gap: spacing[1],
                  alignItems: 'center',
                }}
              >
                {[
                  { path: '/', label: 'Home' },
                  { path: '/about', label: 'About Us' },
                  { path: '/contact', label: 'Contact Us' },
                  { path: '/safety', label: 'Safety' },
                  { path: '/media', label: 'Media' },
                ].map((item) => (
                  <motion.li
                    key={item.path}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link
                      href={item.path}
                      className="nav-link-modern"
                      style={{
                        position: 'relative',
                        padding: `6px 12px`,
                        color: isActive(item.path) ? colors.accent.gold : colors.text.inverse,
                        fontSize: typography.fontSize.sm,
                        fontWeight: isActive(item.path) ? typography.fontWeight.semiBold : typography.fontWeight.medium,
                        textDecoration: 'none',
                        borderRadius: borderRadius.lg,
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        display: 'inline-block',
                        letterSpacing: '0.3px',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(255, 215, 0, 0.12)';
                        e.currentTarget.style.color = colors.accent.gold;
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.transform = 'translateY(0)';
                        if (!isActive(item.path)) {
                          e.currentTarget.style.color = colors.text.inverse;
                        }
                      }}
                    >
                      {item.label}
                      {isActive(item.path) && (
                        <motion.div
                          layoutId="activeIndicator"
                          style={{
                            position: 'absolute',
                            bottom: spacing[1],
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '28px',
                            height: '3px',
                            backgroundColor: colors.accent.gold,
                            borderRadius: borderRadius.full,
                            boxShadow: `0 0 10px ${colors.accent.gold}`,
                          }}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right Section: Phone & CTA */}
            <div
              className="navbar-actions"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: spacing[3],
                flexShrink: 0,
              }}
            >
              {hasPhoneNumber && (
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={`tel:+91${phoneNumber}`}
                  className="contact-number-modern"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: spacing[2],
                    padding: `6px 12px`,
                    backgroundColor: 'rgba(255, 215, 0, 0.08)',
                    borderRadius: borderRadius.lg,
                    color: colors.accent.gold,
                    textDecoration: 'none',
                    fontSize: typography.fontSize.sm,
                    fontWeight: typography.fontWeight.semiBold,
                    border: `1.5px solid rgba(255, 215, 0, 0.3)`,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: '0 2px 8px rgba(255, 215, 0, 0.1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 215, 0, 0.15)';
                    e.currentTarget.style.borderColor = colors.accent.gold;
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 215, 0, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 215, 0, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 215, 0, 0.3)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(255, 215, 0, 0.1)';
                  }}
                >
                  <Icon name="phone" size={18} />
                  <span className="phone-text">+91 {formattedPhone}</span>
                </motion.a>
              )}
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                target="_blank"
                rel="noopener noreferrer"
                href="https://play.google.com/store/apps/details?id=com.gkcabs.user"
                className="btn-get-app-modern"
                aria-label="Get App on Google Play"
                title="Get App Now"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  padding: 0,
                  backgroundColor: colors.accent.gold,
                  color: colors.primary.main,
                  borderRadius: borderRadius.lg,
                  textDecoration: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: shadows.base,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = colors.accent.amber;
                  e.currentTarget.style.boxShadow = shadows.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = colors.accent.gold;
                  e.currentTarget.style.boxShadow = shadows.base;
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.998.61-1.34z" fill="#00D2FF" />
                  <path d="M17.213 8.58l-3.42 3.42 3.42 3.42 3.868-2.203c.72-.41.72-1.424 0-1.834L17.213 8.58z" fill="#FFCE00" />
                  <path d="M13.793 12L3.61 22.186c.385.344.95.443 1.464.15l12.139-6.916L13.793 12z" fill="#FF3A44" />
                  <path d="M13.793 12l3.42-3.42L5.074 1.664c-.514-.293-1.08-.194-1.464.15L13.793 12z" fill="#00F076" />
                </svg>
              </motion.a>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="mobile-menu-toggle"
                type="button"
                onClick={() => setCollapsed(!collapsed)}
                aria-controls="mobileMenu"
                aria-expanded={!collapsed}
                aria-label="Toggle navigation"
                style={{
                  display: 'none',
                  padding: spacing[2.5],
                  backgroundColor: 'transparent',
                  border: `2px solid ${colors.accent.gold}`,
                  borderRadius: borderRadius.lg,
                  color: colors.accent.gold,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 215, 0, 0.1)';
                  e.currentTarget.style.borderColor = colors.accent.amber;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderColor = colors.accent.gold;
                }}
              >
                <Icon name={collapsed ? 'text-align-left' : 'x-mark'} size={24} />
              </motion.button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {!collapsed && (
          <>
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={mobileMenuOverlay}
              className="mobile-menu-overlay"
              onClick={closeMenu}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                zIndex: zIndex.modal - 1,
                backdropFilter: 'blur(8px)',
              }}
            />
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={mobileMenu}
              className="mobile-menu-panel"
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: '85%',
                maxWidth: '400px',
                backgroundColor: colors.primary.main,
                zIndex: zIndex.modal,
                overflowY: 'auto',
                boxShadow: shadows['2xl'],
                borderLeft: `2px solid rgba(255, 215, 0, 0.2)`,
              }}
            >
              <div style={{ padding: spacing[6] }}>
                {/* Header with Logo and Close */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: spacing[8],
                    paddingBottom: spacing[4],
                    borderBottom: `1px solid rgba(255, 215, 0, 0.1)`,
                  }}
                >
                  <img
                    src="/assets/images/logo/gk_logo.png"
                    alt="GK Cabs"
                    style={{ height: '40px', width: 'auto' }}
                  />
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={closeMenu}
                    style={{
                      padding: spacing[2],
                      backgroundColor: 'rgba(255, 215, 0, 0.1)',
                      border: `1.5px solid rgba(255, 215, 0, 0.3)`,
                      borderRadius: borderRadius.lg,
                      color: colors.accent.gold,
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Icon name="x-mark" size={24} />
                  </motion.button>
                </div>

                {/* Mobile Navigation Links */}
                <motion.ul
                  variants={staggerContainer}
                  initial="initial"
                  animate="animate"
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: spacing[2],
                  }}
                >
                  {[
                    { path: '/', label: 'Home' },
                    { path: '/about', label: 'About Us' },
                    { path: '/contact', label: 'Contact Us' },
                    { path: '/safety', label: 'Safety' },
                    { path: '/media', label: 'Media' },
                  ].map((item) => (
                    <motion.li
                      key={item.path}
                      variants={staggerItem}
                      whileHover={{ x: 8 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link
                        href={item.path}
                        onClick={closeMenu}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: `${spacing[4]} ${spacing[5]}`,
                          color: isActive(item.path) ? colors.accent.gold : colors.text.inverse,
                          fontSize: typography.fontSize.lg,
                          fontWeight: isActive(item.path) ? typography.fontWeight.bold : typography.fontWeight.medium,
                          textDecoration: 'none',
                          borderRadius: borderRadius.xl,
                          backgroundColor: isActive(item.path) ? 'rgba(255, 215, 0, 0.12)' : 'transparent',
                          borderLeft: isActive(item.path) ? `4px solid ${colors.accent.gold}` : '4px solid transparent',
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          boxShadow: isActive(item.path) ? '0 4px 12px rgba(255, 215, 0, 0.15)' : 'none',
                        }}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Mobile CTA Section */}
                {hasPhoneNumber && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    style={{
                      marginTop: spacing[8],
                      padding: spacing[5],
                      backgroundColor: 'rgba(255, 215, 0, 0.08)',
                      borderRadius: borderRadius.xl,
                      border: `1.5px solid rgba(255, 215, 0, 0.2)`,
                    }}
                  >
                    <p style={{
                      color: colors.neutral[400],
                      fontSize: typography.fontSize.sm,
                      marginBottom: spacing[3],
                      fontWeight: typography.fontWeight.medium,
                    }}>
                      Need assistance?
                    </p>
                    <a
                      href={`tel:+91${phoneNumber}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: spacing[2],
                        color: colors.accent.gold,
                        fontSize: typography.fontSize.lg,
                        fontWeight: typography.fontWeight.bold,
                        textDecoration: 'none',
                      }}
                    >
                      <Icon name="phone" size={20} />
                      +91 {formattedPhone}
                    </a>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        header.modern-navbar,
        header.modern-navbar.sticky {
          background-color: #0b1530 !important;
        }

        header.modern-navbar.sticky::after {
          display: none !important;
          content: none !important;
        }

        header.modern-navbar .nav-link-modern {
          opacity: 1 !important;
          visibility: visible !important;
        }

        @media (max-width: 1199px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: block !important;
          }
        }

        @media (max-width: 768px) {
          .contact-number-modern .phone-text {
            display: none;
          }
          .contact-number-modern {
            padding: ${spacing[2.5]} !important;
            min-width: 44px;
            justify-content: center;
          }
          .btn-get-app-modern {
            padding: ${spacing[2.5]} ${spacing[4]} !important;
            font-size: ${typography.fontSize.xs} !important;
          }
        }

        @media (max-width: 480px) {
          .navbar-actions {
            gap: ${spacing[2]} !important;
          }
          .btn-get-app-modern {
            padding: ${spacing[2]} ${spacing[3]} !important;
          }
        }

        /* Smooth scrollbar for mobile menu */
        .mobile-menu-panel {
          scrollbar-width: thin;
          scrollbar-color: ${colors.accent.gold} ${colors.primary.main};
        }

        .mobile-menu-panel::-webkit-scrollbar {
          width: 6px;
        }

        .mobile-menu-panel::-webkit-scrollbar-track {
          background: ${colors.primary.main};
        }

        .mobile-menu-panel::-webkit-scrollbar-thumb {
          background: ${colors.accent.gold};
          border-radius: ${borderRadius.full};
        }

        .mobile-menu-panel::-webkit-scrollbar-thumb:hover {
          background: ${colors.accent.amber};
        }
      `}</style>
    </>
  );
}

export default Navbar;
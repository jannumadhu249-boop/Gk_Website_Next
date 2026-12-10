'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Icon from './Icon';
import { API_ENDPOINTS } from '../config/api';
import { staggerContainer, staggerItem } from '../utils/animations';
import { colors, spacing, typography, borderRadius } from '../styles/designSystem';

function Footer() {
  const [contactData, setContactData] = useState(null);

  useEffect(() => {
    fetch(API_ENDPOINTS.CONTACT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setContactData(data.contactus);
        }
      })
      .catch((err) => console.error('Footer API fetch error:', err));
  }, []);

  const address = contactData?.addressLineOne || '';
  const phone = contactData?.phoneTwo || '';
  const email = contactData?.emailOne || '';
  const copyrightText = contactData?.copyRightText || '';

  const socialLinks = contactData
    ? {
        facebook: contactData.facebook,
        instagram: contactData.instagram,
        youtube: contactData.youtube,
        twitter: contactData.twitter,
        whatsapp: contactData.whatsapp,
        linkedin: contactData.linkedin,
      }
    : {};

  const footerHeadingStyle = {
    color: '#ffffff',
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing[5],
    letterSpacing: '0.4px',
    position: 'relative',
    display: 'inline-block',
  };

  const footerLinkStyle = {
    color: 'rgba(255, 255, 255, 0.85)',
    textDecoration: 'none',
    fontSize: typography.fontSize.sm,
    transition: 'all 0.25s ease',
    display: 'inline-block',
    fontWeight: typography.fontWeight.medium,
  };

  const socialIconStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    border: '1px solid rgba(255, 255, 255, 0.22)',
    color: '#ffffff',
    transition: 'all 0.25s ease',
    cursor: 'pointer',
  };

  return (
    <footer style={{ position: 'relative', backgroundColor: '#0b1530' }}>
      {/* Top City Skyline Silhouette (matching reference) */}
      <div style={{ width: '100%', overflow: 'hidden', lineHeight: 0, backgroundColor: '#0b1530' }} aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          style={{ display: 'block', width: '100%', height: '64px' }}
        >
          <path
            d="M0 72 L0 44 L55 44 L55 24 L105 24 L105 48 L150 48 L150 10 L205 10 L205 42 L265 42 L265 34 L330 34 L330 16 L385 16 L385 46 L450 46 L450 28 L510 28 L510 4 L575 4 L575 40 L635 40 L635 22 L695 22 L695 46 L765 46 L765 18 L825 18 L825 40 L890 40 L890 30 L945 30 L945 14 L1005 14 L1005 44 L1075 44 L1075 32 L1135 32 L1135 20 L1195 20 L1195 46 L1265 46 L1265 26 L1325 26 L1325 52 L1440 52 L1440 72 Z"
            fill="#1d4ed8"
          />
        </svg>
      </div>

      {/* Main Royal Blue Footer Body */}
      <div
        style={{
          background: 'linear-gradient(180deg, #1d4ed8 0%, #1e3a8a 100%)',
          paddingTop: spacing[8],
          paddingBottom: spacing[5],
          position: 'relative',
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <div className="row" style={{ rowGap: spacing[6] }}>
              {/* Branding & Socials */}
              <motion.div className="col-lg-4 col-md-6" variants={staggerItem}>
                <Link
                  href="/"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: spacing[3],
                    backgroundColor: '#ffffff',
                    padding: '6px 14px',
                    borderRadius: borderRadius.lg,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  }}
                >
                  <img
                    className="img-fluid"
                    src="/assets/images/logo/gk_logo.png"
                    alt="GK Cabs Logo"
                    style={{ width: '40px', height: 'auto', display: 'block' }}
                  />
                </Link>
                <p
                  style={{
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: typography.fontSize.sm,
                    lineHeight: typography.lineHeight.relaxed,
                    marginBottom: spacing[4],
                    maxWidth: '360px',
                  }}
                >
                  Connecting you with comfort, safety, and reliability on every journey. Gk Cabs is
                  your trusted partner for city and outstation travel.
                </p>

                {/* Social Links */}
                <ul
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: spacing[2.5],
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                  }}
                >
                  {socialLinks.facebook && (
                    <li>
                      <motion.a
                        whileHover={{ scale: 1.12, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        href={socialLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        style={socialIconStyle}
                      >
                        <Icon name="facebook" size={18} />
                      </motion.a>
                    </li>
                  )}
                  {socialLinks.instagram && (
                    <li>
                      <motion.a
                        whileHover={{ scale: 1.12, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        href={socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        style={socialIconStyle}
                      >
                        <Icon name="instagram" size={18} />
                      </motion.a>
                    </li>
                  )}
                  {socialLinks.youtube && (
                    <li>
                      <motion.a
                        whileHover={{ scale: 1.12, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        href={socialLinks.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="YouTube"
                        style={socialIconStyle}
                      >
                        <Icon name="youtube" size={18} />
                      </motion.a>
                    </li>
                  )}
                  {socialLinks.twitter && (
                    <li>
                      <motion.a
                        whileHover={{ scale: 1.12, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        href={socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X"
                        style={socialIconStyle}
                      >
                        <Icon name="x-twitter" size={18} />
                      </motion.a>
                    </li>
                  )}
                  <li>
                    <motion.a
                      whileHover={{ scale: 1.12, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      href={socialLinks.whatsapp || 'https://wa.me/919866610415'}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      style={socialIconStyle}
                    >
                      <Icon name="whatsapp" size={18} />
                    </motion.a>
                  </li>
                  {socialLinks.linkedin && (
                    <li>
                      <motion.a
                        whileHover={{ scale: 1.12, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        style={socialIconStyle}
                      >
                        <Icon name="linkedin" size={18} />
                      </motion.a>
                    </li>
                  )}
                </ul>
              </motion.div>

              {/* Quick Links */}
              <motion.div className="col-lg-2 col-md-6" variants={staggerItem}>
                <h4 style={footerHeadingStyle}>
                  Quick Links
                  <span
                    style={{
                      display: 'block',
                      position: 'absolute',
                      bottom: '-8px',
                      left: 0,
                      width: '36px',
                      height: '3px',
                      backgroundColor: colors.accent.gold,
                      borderRadius: borderRadius.full,
                    }}
                  />
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: spacing[2.5] }}>
                  <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    <Link href="/" style={footerLinkStyle}>Home</Link>
                  </motion.li>
                  <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    <Link href="/about" style={footerLinkStyle}>About Us</Link>
                  </motion.li>
                  <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    <Link href="/contact" style={footerLinkStyle}>Contact Us</Link>
                  </motion.li>
                </ul>
              </motion.div>

              {/* Information */}
              <motion.div className="col-lg-2 col-md-6" variants={staggerItem}>
                <h4 style={footerHeadingStyle}>
                  Information
                  <span
                    style={{
                      display: 'block',
                      position: 'absolute',
                      bottom: '-8px',
                      left: 0,
                      width: '36px',
                      height: '3px',
                      backgroundColor: colors.accent.gold,
                      borderRadius: borderRadius.full,
                    }}
                  />
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: spacing[2.5] }}>
                  <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    <Link href="/terms-conditions" style={footerLinkStyle}>Terms &amp; Conditions</Link>
                  </motion.li>
                  <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    <Link href="/privacy-policy" style={footerLinkStyle}>Privacy Policy</Link>
                  </motion.li>
                  <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    <Link href="/refund-policy" style={footerLinkStyle}>Refund Policy</Link>
                  </motion.li>
                </ul>
              </motion.div>

              {/* Contact Us */}
              <motion.div className="col-lg-4 col-md-6" variants={staggerItem}>
                <h4 style={footerHeadingStyle}>
                  Contact Us
                  <span
                    style={{
                      display: 'block',
                      position: 'absolute',
                      bottom: '-8px',
                      left: 0,
                      width: '36px',
                      height: '3px',
                      backgroundColor: colors.accent.gold,
                      borderRadius: borderRadius.full,
                    }}
                  />
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: spacing[3] }}>
                  {phone && (
                    <motion.li
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: 'flex', gap: spacing[3], alignItems: 'center' }}
                    >
                      <div
                        style={{
                          color: colors.accent.gold,
                          flexShrink: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 255, 255, 0.14)',
                        }}
                      >
                        <Icon name="phone" size={16} color={colors.accent.gold} />
                      </div>
                      <a
                        href={`tel:${phone.replace(/\s/g, '')}`}
                        style={{
                          ...footerLinkStyle,
                          fontWeight: typography.fontWeight.semiBold,
                        }}
                      >
                        {phone}
                      </a>
                    </motion.li>
                  )}
                  {address && (
                    <motion.li
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: 'flex', gap: spacing[3], alignItems: 'flex-start' }}
                    >
                      <div
                        style={{
                          flexShrink: 0,
                          color: colors.accent.gold,
                          marginTop: '2px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 255, 255, 0.14)',
                        }}
                      >
                        <Icon name="location" size={16} color={colors.accent.gold} />
                      </div>
                      <span
                        style={{
                          color: 'rgba(255, 255, 255, 0.85)',
                          fontSize: typography.fontSize.sm,
                          lineHeight: typography.lineHeight.relaxed,
                        }}
                      >
                        {address}
                      </span>
                    </motion.li>
                  )}
                  {email && (
                    <motion.li
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: 'flex', gap: spacing[3], alignItems: 'center' }}
                    >
                      <div
                        style={{
                          color: colors.accent.gold,
                          flexShrink: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 255, 255, 0.14)',
                        }}
                      >
                        <Icon name="direct-notification" size={16} color={colors.accent.gold} />
                      </div>
                      <a
                        href={`mailto:${email}`}
                        style={{
                          ...footerLinkStyle,
                          wordBreak: 'break-word',
                        }}
                      >
                        {email}
                      </a>
                    </motion.li>
                  )}
                </ul>
              </motion.div>
            </div>

            {/* Footer Bottom */}
            <div
              style={{
                marginTop: spacing[6],
                paddingTop: spacing[4],
                borderTop: '1px solid rgba(255, 255, 255, 0.18)',
              }}
            >
              <div className="row align-items-center">
                <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                  <p style={{ color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.85rem', margin: 0 }}>
                    {copyrightText || '© 2026 GK Cabs. All rights reserved.'}
                  </p>
                </div>
                <div className="col-md-6 text-center text-md-end">
                  <p style={{ color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.85rem', margin: 0 }}>
                    Designed &amp; Developed By{' '}
                    <a
                      href="https://moironix.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: colors.accent.gold, textDecoration: 'none', fontWeight: 600 }}
                    >
                      Moironix Software Solutions
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

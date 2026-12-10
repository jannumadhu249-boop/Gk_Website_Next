'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Icon from '../components/Icon';
import { API_ENDPOINTS, BASE_URL } from '../config/api';
import { staggerContainer, staggerItem } from '../utils/animations';
import { colors, borderRadius, shadows } from '../styles/designSystem';

function Contact() {
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const res = await fetch(API_ENDPOINTS.CONTACT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        });
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        const data = await res.json();
        if (data.success) {
          setContactData(data.contactus);
        } else {
          throw new Error(data.message || 'Failed to load contact data');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchContact();
  }, []);

  useEffect(() => {
    if (contactData) {
      document.title = 'Contact Us - Gk Cabs';

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Get in touch with Gk Cabs for any queries, bookings, or support. We are available 24/7 to assist you.'
        );
      }

      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute(
          'content',
          'contact Gk Cabs, taxi support, cab booking help, Riders service'
        );
      }
    }
  }, [contactData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        subject: formData.subject,
        description: formData.message,
      };

      const res = await fetch(API_ENDPOINTS.ENQUIRY, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (result.success) {
        alert('Enquiry submitted successfully! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      alert('Submission error: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <motion.div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: '300px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        className="alert alert-danger m-4"
        role="alert"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Error loading contact information: {error}
      </motion.div>
    );
  }

  const heroImage = contactData?.image ? `${BASE_URL}${contactData.image}` : null;
  const mapEmbedUrl = `${contactData?.map || ''}`;

  const inputStyle = (fieldName) => ({
    borderRadius: borderRadius.lg,
    border: `1.5px solid ${focusedField === fieldName ? colors.accent.gold : '#cbd5e1'}`,
    padding: '0.75rem 1rem',
    fontSize: '0.95rem',
    backgroundColor: '#f8fafc',
    boxShadow: focusedField === fieldName ? '0 0 0 3px rgba(255, 215, 0, 0.2)' : 'none',
    transition: 'all 0.2s ease',
  });

  return (
    <div style={{ backgroundColor: colors.background.secondary }}>
      {/* Hero Section */}
      <section
        className="position-relative overflow-hidden py-5 text-center"
        style={{
          background: heroImage
            ? `linear-gradient(135deg, rgba(30, 58, 110, 0.9) 0%, rgba(23, 43, 82, 0.92) 100%), url(${heroImage}) center/cover no-repeat`
            : 'linear-gradient(135deg, #1e3a6e 0%, #274b8f 55%, #1d3566 100%)',
        }}
      >
        <div className="container position-relative py-3" style={{ zIndex: 1 }}>
          {/* <motion.span
            className="badge mb-3 d-inline-block"
            style={{
              backgroundColor: colors.accent.gold,
              color: '#0f172a',
              padding: '0.45rem 1.15rem',
              borderRadius: '999px',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            24/7 Support
          </motion.span> */}
          <motion.h1
            className="text-white fw-bold mb-3"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            Get In Touch
          </motion.h1>
          <motion.nav
            aria-label="breadcrumb"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item">
                <Link href="/" style={{ color: colors.accent.gold, textDecoration: 'none', fontWeight: 600 }}>
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item active text-white-50" aria-current="page">
                Contact Us
              </li>
            </ol>
          </motion.nav>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-5">
        <div className="container">
          <motion.div
            className="row g-4 justify-content-center"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {contactData?.addressLineOne && (
              <motion.div className="col-lg-3 col-md-6" variants={staggerItem}>
                <motion.div
                  className="h-100 p-4 position-relative"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: borderRadius['2xl'],
                    border: '1px solid #e2e8f0',
                    boxShadow: shadows.md,
                    overflow: 'hidden',
                  }}
                  whileHover={{ y: -6, borderColor: colors.accent.gold, boxShadow: shadows.xl }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: borderRadius.xl,
                      backgroundColor: '#1e3a6e',
                      color: colors.accent.gold,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem',
                    }}
                  >
                    <Icon name="location" size={24} color={colors.accent.gold} />
                  </div>
                  <h5 className="fw-bold mb-2" style={{ color: '#0f172a' }}>Head Office</h5>
                  <p className="mb-0" style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    {contactData.addressLineOne}
                  </p>
                </motion.div>
              </motion.div>
            )}

            {contactData?.addressLineTwo && (
              <motion.div className="col-lg-3 col-md-6" variants={staggerItem}>
                <motion.div
                  className="h-100 p-4 position-relative"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: borderRadius['2xl'],
                    border: '1px solid #e2e8f0',
                    boxShadow: shadows.md,
                    overflow: 'hidden',
                  }}
                  whileHover={{ y: -6, borderColor: colors.accent.gold, boxShadow: shadows.xl }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: borderRadius.xl,
                      backgroundColor: '#1e3a6e',
                      color: colors.accent.gold,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem',
                    }}
                  >
                    <Icon name="location" size={24} color={colors.accent.gold} />
                  </div>
                  <h5 className="fw-bold mb-2" style={{ color: '#0f172a' }}>Branch Office</h5>
                  <p className="mb-0" style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    {contactData.addressLineTwo}
                  </p>
                </motion.div>
              </motion.div>
            )}

            {(contactData?.phoneOne || contactData?.phoneTwo) && (
              <motion.div className="col-lg-3 col-md-6" variants={staggerItem}>
                <motion.div
                  className="h-100 p-4 position-relative"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: borderRadius['2xl'],
                    border: '1px solid #e2e8f0',
                    boxShadow: shadows.md,
                    overflow: 'hidden',
                  }}
                  whileHover={{ y: -6, borderColor: colors.accent.gold, boxShadow: shadows.xl }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: borderRadius.xl,
                      backgroundColor: '#1e3a6e',
                      color: colors.accent.gold,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem',
                    }}
                  >
                    <Icon name="phone" size={24} color={colors.accent.gold} />
                  </div>
                  <h5 className="fw-bold mb-2" style={{ color: '#0f172a' }}>Phone Numbers</h5>
                  {contactData?.phoneOne && (
                    <p className="mb-1" style={{ fontSize: '0.95rem' }}>
                      <a href={`tel:${contactData.phoneOne}`} style={{ color: '#1e3a6e', fontWeight: 600 }}>
                        {contactData.phoneOne}
                      </a>
                    </p>
                  )}
                  {contactData?.phoneTwo && (
                    <p className="mb-0" style={{ fontSize: '0.95rem' }}>
                      <a href={`tel:${contactData.phoneTwo}`} style={{ color: '#1e3a6e', fontWeight: 600 }}>
                        {contactData.phoneTwo}
                      </a>
                    </p>
                  )}
                </motion.div>
              </motion.div>
            )}

            {(contactData?.emailOne || contactData?.emailTwo) && (
              <motion.div className="col-lg-3 col-md-6" variants={staggerItem}>
                <motion.div
                  className="h-100 p-4 position-relative"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: borderRadius['2xl'],
                    border: '1px solid #e2e8f0',
                    boxShadow: shadows.md,
                    overflow: 'hidden',
                  }}
                  whileHover={{ y: -6, borderColor: colors.accent.gold, boxShadow: shadows.xl }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: borderRadius.xl,
                      backgroundColor: '#1e3a6e',
                      color: colors.accent.gold,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem',
                    }}
                  >
                    <Icon name="direct-notification" size={24} color={colors.accent.gold} />
                  </div>
                  <h5 className="fw-bold mb-2" style={{ color: '#0f172a' }}>Email Addresses</h5>
                  {contactData?.emailOne && (
                    <p className="mb-1" style={{ fontSize: '0.92rem', wordBreak: 'break-word' }}>
                      <a href={`mailto:${contactData.emailOne}`} style={{ color: '#1e3a6e', fontWeight: 600 }}>
                        {contactData.emailOne}
                      </a>
                    </p>
                  )}
                  {contactData?.emailTwo && (
                    <p className="mb-0" style={{ fontSize: '0.92rem', wordBreak: 'break-word' }}>
                      <a href={`mailto:${contactData.emailTwo}`} style={{ color: '#1e3a6e', fontWeight: 600 }}>
                        {contactData.emailTwo}
                      </a>
                    </p>
                  )}
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Split Map + Contact Form Section */}
      <section className="pb-5">
        <div className="container pb-3">
          <div className="row g-4 align-items-stretch">
            {/* Map Column */}
            <motion.div
              className="col-lg-5"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="h-100 d-flex flex-column"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: borderRadius['2xl'],
                  border: '1px solid #e2e8f0',
                  boxShadow: shadows.lg,
                  overflow: 'hidden',
                }}
              >
                <div className="px-4 py-3" style={{ backgroundColor: '#1e3a6e', color: '#ffffff' }}>
                  <h5 className="mb-0 fw-bold text-white">Find Us on Map</h5>
                </div>
                <div className="flex-grow-1" style={{ minHeight: '420px' }}>
                  <iframe
                    className="w-100 h-100 border-0"
                    style={{ minHeight: '420px', display: 'block' }}
                    title="GK Cabs Location"
                    src={mapEmbedUrl}
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </motion.div>

            {/* Enquiry Form Column */}
            <motion.div
              className="col-lg-7"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="h-100 p-4 p-md-5"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: borderRadius['2xl'],
                  border: '1px solid #e2e8f0',
                  boxShadow: shadows.lg,
                }}
              >
                <div className="mb-4">
                  <span
                    className="badge mb-2 d-inline-block"
                    style={{
                      backgroundColor: `${colors.accent.gold}25`,
                      color: '#1e3a6e',
                      padding: '0.35rem 0.9rem',
                      borderRadius: '999px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      border: `1px solid ${colors.accent.gold}`,
                    }}
                  >
                    Quick Enquiry
                  </span>
                  <h2 className="fw-bold mb-2" style={{ color: '#0f172a', fontSize: '1.85rem' }}>
                    Send Us a Message
                  </h2>
                  <p className="mb-0" style={{ color: '#64748b', fontSize: '0.98rem' }}>
                    Fill out the form below and we&apos;ll get back to you as soon as possible.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label fw-semibold" style={{ color: '#334155', fontSize: '0.9rem' }}>
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => handleFocus('name')}
                        onBlur={handleBlur}
                        style={inputStyle('name')}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label fw-semibold" style={{ color: '#334155', fontSize: '0.9rem' }}>
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => handleFocus('email')}
                        onBlur={handleBlur}
                        style={inputStyle('email')}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="phone" className="form-label fw-semibold" style={{ color: '#334155', fontSize: '0.9rem' }}>
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        className="form-control"
                        placeholder="Enter your phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => handleFocus('phone')}
                        onBlur={handleBlur}
                        style={inputStyle('phone')}
                        maxLength={10}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="subject" className="form-label fw-semibold" style={{ color: '#334155', fontSize: '0.9rem' }}>
                        Subject
                      </label>
                      <input
                        id="subject"
                        type="text"
                        name="subject"
                        className="form-control"
                        placeholder="Enter Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onFocus={() => handleFocus('subject')}
                        onBlur={handleBlur}
                        style={inputStyle('subject')}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="message" className="form-label fw-semibold" style={{ color: '#334155', fontSize: '0.9rem' }}>
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className="form-control"
                        rows="4"
                        placeholder="How can we help you?"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => handleFocus('message')}
                        onBlur={handleBlur}
                        style={inputStyle('message')}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12 pt-2">
                      <motion.button
                        type="submit"
                        className="btn px-5 py-3 w-100 w-sm-auto"
                        disabled={submitting}
                        style={{
                          backgroundColor: colors.accent.gold,
                          color: '#0f172a',
                          fontWeight: 700,
                          borderRadius: borderRadius.xl,
                          border: 'none',
                          boxShadow: shadows.md,
                        }}
                        whileHover={{ scale: submitting ? 1 : 1.03 }}
                        whileTap={{ scale: submitting ? 1 : 0.97 }}
                      >
                        {submitting ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Sending...
                          </>
                        ) : (
                          'Send Message'
                        )}
                      </motion.button>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;

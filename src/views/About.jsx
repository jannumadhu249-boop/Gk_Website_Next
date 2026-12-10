'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../components/Icon';
import IPhoneMockup from '../components/IPhoneMockup';
import { HeroRoadAnimation, CardRoadTrack } from '../components/RoadCarAnimation';
import { API_ENDPOINTS, base_url, getHomeScreenData, getCachedHomeData } from '../config/api';
import { slideInFromLeft, slideInFromRight, staggerContainer, staggerItem, fadeUp } from '../utils/animations';
import { colors, borderRadius, shadows } from '../styles/designSystem';
import '../styles/About.css';
import '../styles/Home.css';

function About() {
  const [homeData, setHomeData] = useState(getCachedHomeData);
  const [aboutUs, setAboutUs] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [heroExpanded, setHeroExpanded] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [aboutRes, homeJson] = await Promise.all([
          fetch(API_ENDPOINTS.ABOUT_US, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
          }),
          getHomeScreenData()
        ]);

        if (!aboutRes.ok) throw new Error(`About API error: ${aboutRes.status}`);

        const aboutJson = await aboutRes.json();

        if (aboutJson.success) {
          setAboutUs(aboutJson.aboutus);
        } else {
          throw new Error(aboutJson.message || 'Failed to load about data');
        }

        if (homeJson && homeJson.success) {
          setHomeData(homeJson);
        }

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (aboutUs) {
      document.title = aboutUs.title || "About Us - Gk Cabs";
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', "Learn more about Gk Cabs, our mission, and why we are India's leading taxi service provider.");
      }

      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute('content', "Gk Cabs mission, about taxi service, professional drivers, reliable transport");
      }
    }
  }, [aboutUs]);

  useEffect(() => {
    if (homeData) {
      const timer = setTimeout(() => {
        const heroSwiperConfig = {
          direction: 'vertical',
          slidesPerView: 1,
          loop: true,
          speed: 800,
          autoplay: { delay: 2200, disableOnInteraction: false },
          lazy: true,
        };

        if (document.querySelector('#aboutHeroUserSlider')) {
          new window.Swiper('#aboutHeroUserSlider', heroSwiperConfig);
        }
        if (document.querySelector('#aboutHeroDriverSlider')) {
          new window.Swiper('#aboutHeroDriverSlider', heroSwiperConfig);
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [homeData]);

  // Loading state
  if (loading) {
    return (
      <motion.div 
        className="d-flex flex-column justify-content-center align-items-center" 
        style={{ minHeight: '400px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted">Loading...</p>
      </motion.div>
    );
  }

  // Error state
  if (error) {
    return (
      <motion.div 
        className="alert alert-danger m-4" 
        role="alert"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Error: {error}
      </motion.div>
    );
  }

  // Only require aboutUs, homeData is optional for hero
  if (!aboutUs) {
    return (
      <motion.div 
        className="alert alert-warning m-4" 
        role="alert"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Unable to load about content. Please refresh the page.
      </motion.div>
    );
  }

  const { homepage, contactus } = homeData || {};
  const imageBaseUrl = base_url;

  return (
    <div className="about-page-container overflow-hidden">
      {/* ΓöÇΓöÇ Hero Section (Matching Home Hero) ΓöÇΓöÇ */}
      {homeData && homepage && (
        <section
          className="hero-section position-relative overflow-hidden d-flex flex-column justify-content-between"
          id="about-hero"
          style={{
            background: 'linear-gradient(180deg, #0b1530 0%, #1e3a8a 50%, #2563eb 100%)',
            minHeight: 'calc(100vh - 60px)',
            paddingTop: '24px',
            paddingBottom: '0px',
          }}
        >
          <div className="container position-relative my-auto" style={{ zIndex: 3 }}>
            <div className="row align-items-center g-5">
              <div className="col-xl-6 col-lg-6">
                <motion.div
                  className="hero-content"
                  initial="initial"
                  animate="animate"
                  variants={slideInFromLeft}
                >
                  <motion.span
                    className="badge px-3 py-2 mb-3 d-inline-block"
                    style={{
                      backgroundColor: colors.accent.gold,
                      color: colors.primary.main,
                      borderRadius: borderRadius['2xl'],
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      letterSpacing: '0.5px',
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {homepage?.mainName}
                  </motion.span>

                  <motion.h1
                    className="fw-bold mb-3"
                    style={{
                      color: colors.text.inverse,
                      fontSize: 'clamp(1.85rem, 4.2vw, 3rem)',
                      lineHeight: 1.15,
                      letterSpacing: '-0.02em',
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <span style={{ color: colors.accent.gold }}>{homepage?.heroSubTitle}</span>{' '}
                    {homepage?.subTitle}
                  </motion.h1>

                  {homepage?.mainDecription && (
                    <motion.div
                      className="mb-4 position-relative"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div
                        style={{
                          color: 'rgba(255,255,255,0.88)',
                          fontSize: '0.92rem',
                          lineHeight: 1.55,
                          maxHeight: heroExpanded ? 'none' : '84px',
                          overflow: heroExpanded ? 'visible' : 'hidden',
                          position: 'relative',
                        }}
                        dangerouslySetInnerHTML={{ __html: homepage.mainDecription }}
                      />
                      {!heroExpanded && (
                        <div
                          style={{
                            position: 'absolute',
                            bottom: '34px',
                            left: 0,
                            right: 0,
                            height: '34px',
                            background: 'linear-gradient(180deg, transparent 0%, rgba(32, 62, 118, 0.95) 100%)',
                            pointerEvents: 'none',
                          }}
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => setHeroExpanded((prev) => !prev)}
                        className="btn btn-sm mt-2 px-3 py-1 position-relative"
                        style={{
                          zIndex: 5,
                          backgroundColor: 'rgba(255, 215, 0, 0.16)',
                          color: colors.accent.gold,
                          border: `1px solid rgba(255, 215, 0, 0.5)`,
                          borderRadius: '999px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {heroExpanded ? 'View Less Γû▓' : 'View More Γû╝'}
                      </button>
                    </motion.div>
                  )}

                  {contactus && (
                    <motion.div
                      className="d-flex flex-wrap gap-3 align-items-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <motion.a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={contactus.userAppLink}
                        className="btn btn-lg px-5 py-3 d-inline-flex align-items-center gap-2"
                        style={{
                          backgroundColor: colors.accent.gold,
                          color: colors.primary.main,
                          border: 'none',
                          borderRadius: borderRadius.xl,
                          fontWeight: 600,
                          boxShadow: shadows.lg,
                          transition: 'all 0.3s ease',
                        }}
                        whileHover={{ scale: 1.05, boxShadow: shadows.xl }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon name="user-group" size={20} color={colors.primary.main} />
                        User App
                      </motion.a>

                      <motion.a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={contactus.driverAppLink}
                        className="btn btn-lg px-5 py-3 d-inline-flex align-items-center gap-2"
                        style={{
                          backgroundColor: 'transparent',
                          color: colors.text.inverse,
                          border: `2px solid ${colors.accent.gold}`,
                          borderRadius: borderRadius.xl,
                          fontWeight: 600,
                          transition: 'all 0.3s ease',
                        }}
                        whileHover={{
                          scale: 1.05,
                          backgroundColor: 'rgba(255, 215, 0, 0.1)',
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon name="car" size={20} />
                        Driver App
                      </motion.a>
                    </motion.div>
                  )}
                </motion.div>
              </div>

              <div className="col-xl-6 col-lg-6">
                <motion.div
                  className="hero-phones d-none d-lg-flex justify-content-center align-items-start gap-4 position-relative"
                  initial="initial"
                  animate="animate"
                  variants={slideInFromRight}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -35%)',
                      width: '280px',
                      height: '280px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(255, 215, 0, 0.32) 0%, transparent 70%)',
                      filter: 'blur(12px)',
                      pointerEvents: 'none',
                      zIndex: 0,
                    }}
                  />

                  {/* User App iPhone (Vertical Scroll) */}
                  <motion.div
                    className="d-flex flex-column align-items-center position-relative"
                    style={{ zIndex: 1 }}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <IPhoneMockup width={220} height={430}>
                      <div className="screen-slider swiper" id="aboutHeroUserSlider" style={{ width: '100%', height: '100%', backgroundColor: '#ffffff' }}>
                        <div className="swiper-wrapper">
                          {homepage?.userAppImages?.map((img, i) => (
                            <div className="swiper-slide" key={i} style={{ height: '100%' }}>
                              <img
                                src={`${imageBaseUrl}${img}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                alt="User App"
                                loading="lazy"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </IPhoneMockup>
                    <span
                      className="mt-3 px-3 py-1"
                      style={{
                        backgroundColor: 'rgba(11, 21, 48, 0.85)',
                        color: '#ffffff',
                        borderRadius: '999px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        border: '1px solid rgba(255,255,255,0.18)',
                      }}
                    >
                      User App
                    </span>
                  </motion.div>

                  {/* Driver App iPhone (Vertical Scroll) */}
                  <motion.div
                    className="d-flex flex-column align-items-center position-relative"
                    style={{ zIndex: 1, marginTop: '24px' }}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <IPhoneMockup width={220} height={430}>
                      <div className="screen-slider swiper" id="aboutHeroDriverSlider" style={{ width: '100%', height: '100%', backgroundColor: '#ffffff' }}>
                        <div className="swiper-wrapper">
                          {homepage?.driverAppImages?.map((img, i) => (
                            <div className="swiper-slide" key={i} style={{ height: '100%' }}>
                              <img
                                src={`${imageBaseUrl}${img}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                alt="Driver App"
                                loading="lazy"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </IPhoneMockup>
                    <span
                      className="mt-3 px-3 py-1"
                      style={{
                        backgroundColor: 'rgba(11, 21, 48, 0.85)',
                        color: colors.accent.gold,
                        borderRadius: '999px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        border: `1px solid ${colors.accent.gold}50`,
                      }}
                    >
                      Driver App
                    </span>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Decorative Glows */}
          <div
            className="position-absolute"
            style={{
              top: '-10%',
              right: '-5%',
              width: '500px',
              height: '500px',
              background: `radial-gradient(circle, ${colors.accent.gold}20 0%, transparent 70%)`,
              borderRadius: '50%',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          />
          <div
            className="position-absolute"
            style={{
              bottom: '-15%',
              left: '-10%',
              width: '600px',
              height: '600px',
              background: `radial-gradient(circle, ${colors.secondary.light}30 0%, transparent 70%)`,
              borderRadius: '50%',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          />

          <HeroRoadAnimation />
        </section>
      )}

      {/* ΓöÇΓöÇ About Content & Highlight Cards ΓöÇΓöÇ */}
      <section
        className="content-section py-5"
        style={{
          position: 'relative',
          zIndex: 2,
          backgroundColor: colors.background.secondary,
        }}
      >
        <div className="container py-3">
          {/* Section Header */}
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span
              className="badge mb-3"
              style={{
                backgroundColor: `${colors.accent.gold}25`,
                color: colors.primary.main,
                padding: '0.5rem 1.25rem',
                borderRadius: borderRadius.xl,
                fontSize: '0.9rem',
                fontWeight: 700,
                border: `1px solid ${colors.accent.gold}`,
              }}
            >
              Our Story
            </span>
            <h2
              className="fw-bold mb-2"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: colors.text.primary,
              }}
            >
              {aboutUs?.title || 'About GK Cabs'}
            </h2>
          </motion.div>

          {/* Main API Description Card */}
          <motion.div
            className="position-relative mb-5"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '28px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 12px 32px rgba(22, 41, 107, 0.12)',
              overflow: 'hidden',
            }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -6, boxShadow: '0 16px 48px rgba(22, 41, 107, 0.18)' }}
          >
            <div
              style={{
                height: '5px',
                background: `linear-gradient(90deg, ${colors.primary.main}, ${colors.accent.gold}, ${colors.primary.main})`,
              }}
            />
            <div
              className="about-content"
              style={{
                padding: '3rem 2.5rem',
                color: '#1e293b',
                lineHeight: 1.85,
                fontSize: '1.08rem',
              }}
              dangerouslySetInnerHTML={{ __html: aboutUs?.description || '' }}
            />
          </motion.div>
        </div>
      </section>

      {/* Section 2: Our Goal */}
      <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <motion.div
            className="position-relative p-5 text-center"
            style={{
              backgroundColor: colors.primary.main,
              borderRadius: '28px',
              border: `3px solid ${colors.accent.gold}`,
              boxShadow: shadows.xl,
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="fw-bold mb-0"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                color: colors.text.inverse,
                lineHeight: 1.4,
              }}
            >
              Make booking transportation easy, convenient and accessible for everyone.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Your Journey, Our Service */}
      <section className="py-5" style={{ backgroundColor: colors.background.secondary }}>
        <div className="container">
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: colors.text.primary,
              }}
            >
              Your Journey, Our Service
            </h2>
            <p
              className="mx-auto"
              style={{
                maxWidth: '700px',
                fontSize: '1.05rem',
                color: colors.text.secondary,
              }}
            >
              Every journey is different. Pick the category that fits your plan — subject to availability and service area.
            </p>
          </motion.div>

          <motion.div
            className="row g-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { num: '01', title: 'City Rides', desc: 'Quick trips around town', vehicles: 'Bike · Auto · Sedan · SUV' },
              { num: '02', title: 'Airport Transfers', desc: 'Reliable pickup and drop-off', vehicles: 'Sedan · SUV · Premium' },
              { num: '03', title: 'One-Way Cabs', desc: 'Single-direction outstation travel', vehicles: 'Sedan · SUV' },
              { num: '04', title: 'Round-Trip Cabs', desc: 'Return journey included', vehicles: 'Sedan · SUV' },
              { num: '05', title: 'Hourly Rentals', desc: 'Book by the hour for errands', vehicles: 'Sedan · SUV' },
              { num: '06', title: 'Outstation Travel', desc: 'Long-distance comfort', vehicles: 'Sedan · SUV · Premium' },
              { num: '07', title: 'Family & Group', desc: 'Space for everyone', vehicles: 'SUV · Traveller' },
              { num: '08', title: 'Tempo Traveller & Bus', desc: 'Large groups and events', vehicles: '12-seater · 17-seater · Bus' },
              { num: '09', title: 'Goods & Commercial', desc: 'Transport cargo and supplies', vehicles: 'Pickup · Mini Truck' },
            ].map((service, i) => (
              <motion.div
                key={i}
                className="col-lg-4 col-md-6"
                variants={staggerItem}
              >
                <motion.div
                  className="h-100 p-4"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s ease',
                  }}
                  whileHover={{
                    y: -6,
                    boxShadow: '0 12px 32px rgba(22, 41, 107, 0.12)',
                  }}
                >
                  <div
                    className="mb-3"
                    style={{
                      display: 'inline-block',
                      padding: '0.5rem 1rem',
                      backgroundColor: `${colors.accent.gold}25`,
                      color: colors.accent.gold,
                      borderRadius: '12px',
                      fontSize: '1rem',
                      fontWeight: 700,
                    }}
                  >
                    {service.num}
                  </div>
                  <h5
                    className="fw-bold mb-2"
                    style={{ color: colors.text.primary, fontSize: '1.3rem' }}
                  >
                    {service.title}
                  </h5>
                  <p
                    className="mb-3"
                    style={{ color: colors.text.secondary, fontSize: '0.95rem' }}
                  >
                    {service.desc}
                  </p>
                  <p
                    style={{
                      color: colors.text.tertiary,
                      fontSize: '0.85rem',
                      marginBottom: 0,
                    }}
                  >
                    {service.vehicles}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 4: Convenient Booking */}
      <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: colors.text.primary,
              }}
            >
              Convenient Booking
            </h2>
            <p
              className="mx-auto"
              style={{
                maxWidth: '700px',
                fontSize: '1.05rem',
                color: colors.text.secondary,
              }}
            >
              We believe booking transportation should be straightforward.
            </p>
          </motion.div>

          <motion.div
            className="row g-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { icon: 'map-pin', title: 'Share your trip', desc: 'Enter pickup, destination, and when you need to go.' },
              { icon: 'car', title: 'Choose a vehicle', desc: 'Select from bike, auto, sedan, SUV or larger options.' },
              { icon: 'check-circle', title: 'Ride with confidence', desc: 'Track your driver live and pay your way.' },
            ].map((step, i) => (
              <motion.div
                key={i}
                className="col-lg-4"
                variants={staggerItem}
              >
                <motion.div
                  className="h-100 p-4 text-center"
                  style={{
                    backgroundColor: colors.background.secondary,
                    borderRadius: '20px',
                    border: '1px solid #e2e8f0',
                    transition: 'all 0.3s ease',
                  }}
                  whileHover={{ y: -4 }}
                >
                  <div
                    className="mb-3 mx-auto"
                    style={{
                      width: '64px',
                      height: '64px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: `${colors.accent.gold}25`,
                      borderRadius: '16px',
                    }}
                  >
                    <Icon name={step.icon} size={32} color={colors.accent.gold} />
                  </div>
                  <h5
                    className="fw-bold mb-2"
                    style={{ color: colors.text.primary, fontSize: '1.2rem' }}
                  >
                    {step.title}
                  </h5>
                  <p
                    style={{ color: colors.text.secondary, fontSize: '0.95rem', marginBottom: 0 }}
                  >
                    {step.desc}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 5: Built Around Your Travel */}
      <section className="py-5" style={{ backgroundColor: colors.background.secondary }}>
        <div className="container">
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: colors.text.primary,
              }}
            >
              Built Around Your Travel
            </h2>
            <p
              className="mx-auto"
              style={{
                maxWidth: '700px',
                fontSize: '1.05rem',
                color: colors.text.secondary,
              }}
            >
              Comfort, professionalism and choice on every ride.
            </p>
          </motion.div>

          <motion.div
            className="row g-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { icon: 'car', title: 'Multiple Vehicle Choices', desc: 'From bikes to buses, choose what suits your trip and budget.' },
              { icon: 'user-group', title: 'Professional Drivers', desc: 'Experienced, courteous drivers who know the routes.' },
              { icon: 'briefcase', title: 'Business & Corporate Travel', desc: 'Reliable, punctual service for work trips and meetings.' },
              { icon: 'users', title: 'Family Travel & Pilgrimage', desc: 'Safe, comfortable vehicles for family outings and spiritual journeys.' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="col-lg-6"
                variants={staggerItem}
              >
                <motion.div
                  className="h-100 p-4"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s ease',
                  }}
                  whileHover={{
                    y: -4,
                    boxShadow: '0 12px 32px rgba(22, 41, 107, 0.12)',
                  }}
                >
                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="flex-shrink-0"
                      style={{
                        width: '56px',
                        height: '56px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: `${colors.accent.gold}25`,
                        borderRadius: '14px',
                      }}
                    >
                      <Icon name={feature.icon} size={28} color={colors.accent.gold} />
                    </div>
                    <div className="flex-grow-1">
                      <h5
                        className="fw-bold mb-2"
                        style={{ color: colors.text.primary, fontSize: '1.2rem' }}
                      >
                        {feature.title}
                      </h5>
                      <p
                        style={{ color: colors.text.secondary, fontSize: '0.95rem', marginBottom: 0 }}
                      >
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 6: Why Choose GK CABS? */}
      <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: colors.text.primary,
              }}
            >
              Why Choose GK CABS?
            </h2>
            <p
              className="mx-auto"
              style={{
                maxWidth: '700px',
                fontSize: '1.05rem',
                color: colors.text.secondary,
              }}
            >
              Convenience and choice, together on one platform.
            </p>
          </motion.div>

          <motion.div
            className="p-5"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="row g-4">
              {[
                'Multiple vehicle categories',
                'Local & outstation travel',
                'Airport transfers',
                'One-way & round trips',
                'Hourly rentals',
                'Family & group travel',
                'Goods transportation',
                'Convenient booking',
              ].map((item, i) => (
                <div key={i} className="col-lg-6">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#10b981',
                        borderRadius: '50%',
                        flexShrink: 0,
                      }}
                    >
                      <Icon name="check" size={18} color="#ffffff" />
                    </div>
                    <span
                      style={{
                        fontSize: '1.05rem',
                        color: colors.text.primary,
                        fontWeight: 500,
                      }}
                    >
                      {item}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 7: Our Vision & Commitment */}
      <section className="py-5" style={{ backgroundColor: colors.background.secondary }}>
        <div className="container">
          <motion.div
            className="row g-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div className="col-lg-6" variants={staggerItem}>
              <motion.div
                className="h-100 p-5"
                style={{
                  backgroundColor: colors.primary.main,
                  borderRadius: '24px',
                  border: `2px solid ${colors.accent.gold}`,
                  boxShadow: shadows.xl,
                }}
                whileHover={{ y: -4 }}
              >
                <div
                  className="mb-3"
                  style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    backgroundColor: colors.accent.gold,
                    color: colors.primary.main,
                    borderRadius: '12px',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                  }}
                >
                  Our Vision
                </div>
                <p
                  style={{
                    color: colors.text.inverse,
                    fontSize: '1.05rem',
                    lineHeight: 1.7,
                    marginBottom: 0,
                  }}
                >
                  To be India's most trusted and accessible cab booking platform, connecting riders with reliable transportation for every journey — from daily commutes to special occasions.
                </p>
              </motion.div>
            </motion.div>

            <motion.div className="col-lg-6" variants={staggerItem}>
              <motion.div
                className="h-100 p-5"
                style={{
                  backgroundColor: colors.primary.main,
                  borderRadius: '24px',
                  border: `2px solid ${colors.accent.gold}`,
                  boxShadow: shadows.xl,
                }}
                whileHover={{ y: -4 }}
              >
                <div
                  className="mb-3"
                  style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    backgroundColor: colors.accent.gold,
                    color: colors.primary.main,
                    borderRadius: '12px',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                  }}
                >
                  Our Commitment
                </div>
                <p
                  style={{
                    color: colors.text.inverse,
                    fontSize: '1.05rem',
                    lineHeight: 1.7,
                    marginBottom: 0,
                  }}
                >
                  We're committed to safe, comfortable, and affordable travel. Our professional drivers, diverse vehicle fleet, and straightforward booking process make transportation easy for everyone.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default About;

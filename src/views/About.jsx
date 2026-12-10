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
      {/* ── Hero Section (Matching Home Hero) ── */}
      {homeData && homepage && (
        <section
          className="hero-section position-relative overflow-hidden d-flex flex-column justify-content-between"
          id="about-hero"
          style={{
            background: 'linear-gradient(135deg, #1e3a6e 0%, #274b8f 55%, #1d3566 100%)',
            minHeight: 'calc(100vh - 58px)',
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
                        {heroExpanded ? 'View Less ▲' : 'View More ▼'}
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

      {/* ── About Content & Highlight Cards ── */}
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
              borderRadius: borderRadius['2xl'],
              border: '1px solid #e2e8f0',
              boxShadow: shadows.lg,
              overflow: 'hidden',
            }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4, boxShadow: shadows.xl }}
          >
            <div
              style={{
                height: '4px',
                background: `linear-gradient(90deg, ${colors.primary.main}, ${colors.accent.gold}, ${colors.primary.main})`,
              }}
            />
            <div
              className="about-content"
              style={{
                padding: '2.5rem',
                color: '#1e293b',
                lineHeight: 1.85,
                fontSize: '1.05rem',
              }}
              dangerouslySetInnerHTML={{ __html: aboutUs?.description || '' }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── Our Goal Section ── */}
      <section
        className="py-5"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        }}
      >
        <div className="container">
          <motion.div
            className="text-center"
            style={{
              backgroundColor: colors.primary.main,
              borderRadius: borderRadius['2xl'],
              padding: '3rem 2rem',
              border: `2px solid ${colors.accent.gold}`,
              boxShadow: `0 0 40px rgba(255, 215, 0, 0.2)`,
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="fw-bold mb-0"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                color: colors.text.inverse,
                lineHeight: 1.4,
              }}
            >
              Make booking transportation{' '}
              <span style={{ color: colors.accent.gold }}>easy, convenient and accessible</span>{' '}
              for everyone.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* ── Your Journey, Our Service Section ── */}
      <section className="py-5" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container">
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
              Services
            </span>
            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: colors.text.primary,
              }}
            >
              Your Journey, Our Service
            </h2>
          </motion.div>

          <motion.div
            className="row g-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              {
                num: '01',
                title: 'City Rides',
                desc: 'Everyday travel: office, shopping, hospital visits, airport trips and local sightseeing.',
                vehicles: 'Bike · Scooty · Auto · Mini Car · Sedan · SUV',
              },
              {
                num: '02',
                title: 'Airport Transfers',
                desc: 'Timely pickup and drop for arrivals and departures, with room for family and luggage.',
                vehicles: 'Sedan · Innova · Crysta',
              },
              {
                num: '03',
                title: 'One-Way Cabs',
                desc: 'Travel to your destination without paying for a return journey. Great for weddings and relocations.',
                vehicles: 'Sedan · SUV · Innova',
              },
              {
                num: '04',
                title: 'Round-Trip Cabs',
                desc: 'Family vacations, temple visits and weekend travel with a driver for the full trip.',
                vehicles: 'Sedan · Ertiga · Crysta',
              },
              {
                num: '05',
                title: 'Hourly Rentals',
                desc: 'Several stops in one go? Keep a vehicle for business meetings, shopping or events.',
                vehicles: 'Flexible hours',
              },
              {
                num: '06',
                title: 'Outstation Travel',
                desc: 'Weekend getaways, pilgrimages and business journeys to other cities.',
                vehicles: 'Sedan · Innova · Crysta',
              },
              {
                num: '07',
                title: 'Family & Group',
                desc: 'Larger groups, corporate trips, schools and sightseeing in one comfortable vehicle.',
                vehicles: '12–17 Seater Tempo · Mini Bus',
              },
              {
                num: '08',
                title: 'Tempo Traveller & Bus',
                desc: 'Buses for weddings, events, school trips and long-distance group travel.',
                vehicles: '12–50 Seater',
              },
              {
                num: '09',
                title: 'Goods & Commercial',
                desc: 'Move bikes, scooters, parcels and commercial materials on demand.',
                vehicles: '2/3-Wheeler · Tata ACE · Pickup · Trucks',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="col-lg-4 col-md-6"
                variants={staggerItem}
              >
                <motion.div
                  className="h-100 p-4"
                  style={{
                    backgroundColor: '#0f172a',
                    borderRadius: borderRadius['2xl'],
                    border: '1px solid rgba(255, 215, 0, 0.2)',
                    transition: 'all 0.3s ease',
                  }}
                  whileHover={{
                    y: -6,
                    borderColor: colors.accent.gold,
                    boxShadow: `0 10px 30px rgba(255, 215, 0, 0.25)`,
                  }}
                >
                  <div
                    className="badge mb-3"
                    style={{
                      backgroundColor: colors.accent.gold,
                      color: '#0f172a',
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      padding: '0.4rem 1rem',
                      borderRadius: borderRadius.lg,
                    }}
                  >
                    {item.num}
                  </div>
                  <h4
                    className="fw-bold mb-3"
                    style={{ color: colors.text.inverse, fontSize: '1.35rem' }}
                  >
                    {item.title}
                  </h4>
                  <p
                    style={{
                      color: 'rgba(255, 255, 255, 0.75)',
                      fontSize: '0.95rem',
                      lineHeight: 1.6,
                      marginBottom: '1rem',
                    }}
                  >
                    {item.desc}
                  </p>
                  <p
                    style={{
                      color: colors.accent.gold,
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      marginBottom: 0,
                    }}
                  >
                    {item.vehicles}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Convenient Booking Section ── */}
      <section
        className="py-5"
        style={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
        }}
      >
        <div className="container">
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="badge mb-3"
              style={{
                backgroundColor: `${colors.accent.gold}25`,
                color: colors.accent.gold,
                padding: '0.5rem 1.25rem',
                borderRadius: borderRadius.xl,
                fontSize: '0.9rem',
                fontWeight: 700,
                border: `1px solid ${colors.accent.gold}`,
              }}
            >
              How It Works
            </span>
            <h2
              className="fw-bold"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: colors.text.inverse,
              }}
            >
              Convenient Booking
            </h2>
          </motion.div>

          <motion.div
            className="row g-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              {
                step: '01',
                title: 'Share your trip',
                desc: 'Pickup and drop location, travel requirement and preferred vehicle category.',
                icon: 'map-pin',
              },
              {
                step: '02',
                title: 'Choose a vehicle',
                desc: 'From bikes and sedans to Tempo Travellers, buses and goods vehicles.',
                icon: 'car',
              },
              {
                step: '03',
                title: 'Ride with confidence',
                desc: 'A professional driver and a comfortable journey, city ride or outstation.',
                icon: 'check-badge',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="col-lg-4"
                variants={staggerItem}
              >
                <motion.div
                  className="text-center p-4"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: borderRadius['2xl'],
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'all 0.3s ease',
                  }}
                  whileHover={{
                    y: -6,
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div
                    className="mb-3"
                    style={{
                      fontSize: '3rem',
                      fontWeight: 700,
                      color: colors.accent.gold,
                    }}
                  >
                    {item.step}
                  </div>
                  <div
                    className="mb-3 mx-auto"
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      backgroundColor: colors.accent.gold,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name={item.icon} size={28} color="#0f172a" />
                  </div>
                  <h4
                    className="fw-bold mb-3"
                    style={{ color: colors.text.inverse, fontSize: '1.3rem' }}
                  >
                    {item.title}
                  </h4>
                  <p
                    style={{
                      color: 'rgba(255, 255, 255, 0.75)',
                      fontSize: '0.95rem',
                      lineHeight: 1.6,
                      marginBottom: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Built Around Your Travel Section ── */}
      <section className="py-5" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container">
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
              Features
            </span>
            <h2
              className="fw-bold"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: colors.text.primary,
              }}
            >
              Built Around Your Travel
            </h2>
          </motion.div>

          <motion.div
            className="row g-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              {
                title: 'Multiple Vehicle Choices',
                desc: 'Solo trip on a Bike or Auto, family trip in an Ertiga, Kia Carens or Innova Crysta, group travel in a Tempo Traveller, Urbania or Mini Bus.',
                icon: 'truck',
              },
              {
                title: 'Professional Drivers',
                desc: 'Drivers are expected to follow responsible driving practices and provide customers with a courteous travel experience.',
                icon: 'user-group',
              },
              {
                title: 'Business & Corporate Travel',
                desc: 'Office commutes, business meetings, airport transfers and client visits with suitable vehicle categories for professionals.',
                icon: 'briefcase',
              },
              {
                title: 'Family Travel & Pilgrimage',
                desc: 'Comfortable transport for families, elders and groups travelling to temples, tourist destinations and other locations.',
                icon: 'home',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="col-lg-6 col-md-6"
                variants={staggerItem}
              >
                <motion.div
                  className="h-100 p-4"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: borderRadius['2xl'],
                    border: '1px solid rgba(11, 21, 48, 0.1)',
                    transition: 'all 0.3s ease',
                  }}
                  whileHover={{
                    y: -6,
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    boxShadow: shadows.lg,
                  }}
                >
                  <div
                    className="mb-3"
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: borderRadius.xl,
                      backgroundColor: colors.accent.gold,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name={item.icon} size={28} color="#0f172a" />
                  </div>
                  <h4
                    className="fw-bold mb-3"
                    style={{ color: colors.text.primary, fontSize: '1.3rem' }}
                  >
                    {item.title}
                  </h4>
                  <p
                    style={{
                      color: colors.text.secondary,
                      fontSize: '0.95rem',
                      lineHeight: 1.6,
                      marginBottom: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose GK CABS Section ── */}
      <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
              Why Us
            </span>
            <h2
              className="fw-bold"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: colors.text.primary,
              }}
            >
              Why Choose GK CABS?
            </h2>
          </motion.div>

          <motion.div
            className="p-5"
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: borderRadius['2xl'],
              border: `2px solid ${colors.accent.gold}40`,
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
              ].map((item, idx) => (
                <div key={idx} className="col-md-6">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: colors.accent.gold,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon name="check" size={18} color="#0f172a" />
                    </div>
                    <span
                      style={{
                        color: colors.text.primary,
                        fontSize: '1.05rem',
                        fontWeight: 600,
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

      {/* ── Our Vision & Commitment Section ── */}
      <section
        className="py-5"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        }}
      >
        <div className="container">
          <div className="row g-4">
            {/* Our Vision */}
            <motion.div
              className="col-lg-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="h-100 p-5"
                style={{
                  backgroundColor: colors.primary.main,
                  borderRadius: borderRadius['2xl'],
                  border: `2px solid ${colors.accent.gold}`,
                  boxShadow: `0 0 30px rgba(255, 215, 0, 0.15)`,
                }}
                whileHover={{
                  y: -6,
                  boxShadow: `0 0 40px rgba(255, 215, 0, 0.25)`,
                }}
              >
                <span
                  className="badge mb-4"
                  style={{
                    backgroundColor: colors.accent.gold,
                    color: '#0f172a',
                    padding: '0.5rem 1rem',
                    borderRadius: borderRadius.lg,
                    fontSize: '0.85rem',
                    fontWeight: 700,
                  }}
                >
                  Our Vision
                </span>
                <p
                  style={{
                    color: colors.text.inverse,
                    fontSize: '1.1rem',
                    lineHeight: 1.7,
                    marginBottom: 0,
                  }}
                >
                  To build a convenient transportation platform where customers can access
                  different mobility services from one place, making transportation easier for
                  commuters, families, travellers, businesses, groups and companies with
                  commercial needs.
                </p>
              </motion.div>
            </motion.div>

            {/* Our Commitment */}
            <motion.div
              className="col-lg-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="h-100 p-5"
                style={{
                  backgroundColor: colors.primary.main,
                  borderRadius: borderRadius['2xl'],
                  border: `2px solid ${colors.accent.gold}`,
                  boxShadow: `0 0 30px rgba(255, 215, 0, 0.15)`,
                }}
                whileHover={{
                  y: -6,
                  boxShadow: `0 0 40px rgba(255, 215, 0, 0.25)`,
                }}
              >
                <span
                  className="badge mb-4"
                  style={{
                    backgroundColor: colors.accent.gold,
                    color: '#0f172a',
                    padding: '0.5rem 1rem',
                    borderRadius: borderRadius.lg,
                    fontSize: '0.85rem',
                    fontWeight: 700,
                  }}
                >
                  Our Commitment
                </span>
                <p
                  style={{
                    color: colors.text.inverse,
                    fontSize: '1.1rem',
                    lineHeight: 1.7,
                    marginBottom: 0,
                  }}
                >
                  A simple, customer-focused transportation experience. We keep improving our
                  services and vehicle choices — from the first city ride to a long-distance
                  family journey or a goods movement for a business.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

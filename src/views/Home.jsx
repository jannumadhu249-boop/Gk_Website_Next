'use client';

import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Icon from '../components/Icon';
import ScrollProgressBar from '../components/ScrollProgressBar';
import IPhoneMockup from '../components/IPhoneMockup';
import { HeroRoadAnimation, CurvedRoadAnimation, CardRoadTrack } from '../components/RoadCarAnimation';
import '../styles/Home.css';
import { API_ENDPOINTS, getHomeScreenData, getCachedHomeData, getHomeScreenCitiesPage } from '../config/api';
import { fadeUp, staggerContainer, staggerItem, slideInFromLeft, slideInFromRight } from '../utils/animations';
import { colors, borderRadius, shadows } from '../styles/designSystem';

function Home() {
  const [homeData, setHomeData] = useState(getCachedHomeData);
  const [activeTab, setActiveTab] = useState('user');
  const [loadingCities, setLoadingCities] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [showcaseProgress, setShowcaseProgress] = useState(0);
  const [heroExpanded, setHeroExpanded] = useState(false);
  const [activeAppCard, setActiveAppCard] = useState('user');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isContentLong, setIsContentLong] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [showUserAppStores, setShowUserAppStores] = useState(false);
  const journeyRef = useRef(null);
  const contentRef = useRef(null);
  const featureSectionRef = useRef(null);
  const imageBaseUrl = API_ENDPOINTS.ImageUrl;

  // Initialize useScroll without target to avoid hydration issues
  const { scrollYProgress } = useScroll();

  // Remove the useLayoutEffect for scrollYProgress since we're using manual scroll tracking

  const handleViewMoreCities = async () => {
    if (loadingCities || !homeData?.cityPagination?.hasMore) return;

    const nextPage = (homeData.cityPagination.currentPage || 1) + 1;
    console.log('Loading more cities, page:', nextPage);

    try {
      setLoadingCities(true);

      // Call HOME_SCREEN API with the next page
      const response = await getHomeScreenCitiesPage(nextPage);
      console.log('Cities API response:', response);

      if (response?.success) {
        const newCities = (response.cities || []).filter(
          newCity =>
            !(homeData?.cities || []).some(
              existingCity => existingCity._id === newCity._id
            )
        );
        console.log('New cities to add:', newCities.length);

        setHomeData(prev => {
          const updated = {
            ...prev,
            cities: [
              ...(prev?.cities || []),
              ...newCities
            ],
            cityPagination: response.cityPagination || prev.cityPagination
          };
          console.log('Updated cities count:', updated.cities.length);
          console.log('Updated pagination:', updated.cityPagination);
          return updated;
        });
      }
    } catch (error) {
      console.error("Error loading cities:", error);
    } finally {
      setLoadingCities(false);
    }
  };

  // Store swiper instances
  const swiperInstancesRef = useRef({});

  const initializeSwiper = (selector, config) => {
    if (!window.Swiper) return;
    
    const element = document.querySelector(selector);
    if (!element) return;

    // Destroy existing instance if any
    if (swiperInstancesRef.current[selector]) {
      swiperInstancesRef.current[selector].destroy();
    }

    // Initialize new swiper
    const swiperInstance = new window.Swiper(selector, config);
    swiperInstancesRef.current[selector] = swiperInstance;
  };

  useEffect(() => {
    getHomeScreenData()
      .then(json => {
        if (json && json.success) {
          setHomeData(json);
        }
      })
      .catch(err => {
        console.error('Error fetching home data:', err);
      });
  }, []);

  useEffect(() => {
    if (homeData) {
      document.title = homeData.homepage?.mainName || "Gk Cabs - Premium Taxi Booking Solution";

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', "Gk Cabs offers reliable, safe, and affordable taxi services in Hyderabad and across India. Book your ride now.");
      }

      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute('content', "Gk Cabs, taxi booking, Hyderabad cabs, car rental, airport taxi");
      }

      // Initialize sliders only after a small delay
      const timer = setTimeout(() => {
        // App Screenshot Sliders (Inside Hero iPhones - vertical down-to-up scroll)
        const heroSwiperConfig = {
          direction: 'vertical',
          slidesPerView: 1,
          loop: true,
          speed: 800,
          autoplay: { delay: 2200, disableOnInteraction: false },
          lazy: true,
        };

        initializeSwiper('#heroUserSlider', heroSwiperConfig);
        initializeSwiper('#heroDriverSlider', heroSwiperConfig);

        // Feature screenshot sliders (Tabs)
        const featSwiperConfig = {
          slidesPerView: 2,
          spaceBetween: 15,
          loop: true,
          autoplay: { delay: 2500, disableOnInteraction: false },
          lazy: true,
          breakpoints: {
            576: { slidesPerView: 3 },
            991: { slidesPerView: 4 },
            1200: { slidesPerView: 5 },
          },
        };

        initializeSwiper('#userSlider', featSwiperConfig);
        initializeSwiper('#driverSlider', featSwiperConfig);
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [homeData]);


  useEffect(() => {
    const updateShowcaseProgress = () => {
      if (!featureSectionRef.current) return;

      const rect = featureSectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Progress from section entering the viewport
      // until the section completely leaves the viewport.
      const totalDistance = rect.height + viewportHeight;
      const traveledDistance = viewportHeight - rect.top;

      const progress = Math.max(
        0,
        Math.min(100, (traveledDistance / totalDistance) * 100)
      );

      setShowcaseProgress(Math.round(progress));
    };

    updateShowcaseProgress();

    window.addEventListener('scroll', updateShowcaseProgress, {
      passive: true,
    });

    window.addEventListener('resize', updateShowcaseProgress);

    return () => {
      window.removeEventListener('scroll', updateShowcaseProgress);
      window.removeEventListener('resize', updateShowcaseProgress);
    };
  }, []);

  // Reinitialize swiper when activeTab changes
  useEffect(() => {
    const timer = setTimeout(() => {
      const featSwiperConfig = {
        slidesPerView: 2,
        spaceBetween: 15,
        loop: true,
        autoplay: { delay: 2500, disableOnInteraction: false },
        lazy: true,
        breakpoints: {
          576: { slidesPerView: 3 },
          991: { slidesPerView: 4 },
          1200: { slidesPerView: 5 },
        },
      };

      // Reinitialize the active tab swiper
      if (activeTab === 'user') {
        initializeSwiper('#userSlider', featSwiperConfig);
      } else if (activeTab === 'driver') {
        initializeSwiper('#driverSlider', featSwiperConfig);
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [activeTab]);


  if (!homeData) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  const {
    homepage = {},
    states = [],
    districts = [],
    cities = [],
    cityPagination = {},
    testimonials = [],
    faqs = [],
    whychooseus = [],
    servicecategorys = [],
    contactus = {}
  } = homeData;

  return (
    <div className="home-page-container">
      <ScrollProgressBar />

      {/* ── Modern Hero Section ── */}
      <section className="hero-section position-relative overflow-hidden d-flex flex-column justify-content-between" id="home" style={{
        background: 'linear-gradient(180deg, #0b1530 0%, #1e3a8a 50%, #2563eb 100%)',
        minHeight: 'calc(100vh - 58px)',
        paddingTop: '24px',
        paddingBottom: '0px'
      }}>
        {/* Stars layer */}
        <div
          className="stars"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: 'radial-gradient(2px 2px at 20% 30%, white, transparent), radial-gradient(2px 2px at 60% 70%, white, transparent), radial-gradient(1px 1px at 50% 50%, white, transparent), radial-gradient(1px 1px at 80% 10%, white, transparent), radial-gradient(2px 2px at 90% 60%, white, transparent), radial-gradient(1px 1px at 33% 50%, white, transparent), radial-gradient(2px 2px at 79% 53%, white, transparent), radial-gradient(1px 1px at 11% 29%, white, transparent)',
            backgroundSize: '200px 200px, 150px 150px, 250px 250px, 180px 180px, 220px 220px, 160px 160px, 190px 190px, 170px 170px',
            backgroundPosition: '0 0, 40px 60px, 130px 270px, 70px 100px, 150px 50px, 90px 140px, 200px 180px, 30px 220px',
            opacity: 0.3,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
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
                    letterSpacing: '0.5px'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {homepage.mainName}
                </motion.span>

                <motion.h1
                  className="fw-bold mb-3"
                  style={{
                    color: colors.text.inverse,
                    fontSize: 'clamp(1.85rem, 4.2vw, 3rem)',
                    lineHeight: 1.15,
                    letterSpacing: '-0.02em'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span style={{ color: colors.accent.gold }}>{homepage.heroSubTitle}</span>
                  {' '}{homepage.subTitle}
                </motion.h1>

                <motion.div
                  className="mb-4 position-relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  style={{ 
                    zIndex: heroExpanded ? 10 : 'auto',
                    position: 'relative'
                  }}
                >
                  <div
                    className="hero-description-text"
                    style={{
                      color: 'rgba(255,255,255,0.88)',
                      fontSize: '0.92rem',
                      lineHeight: 1.55,
                      maxHeight: heroExpanded ? 'none' : '84px',
                      overflow: heroExpanded ? 'visible' : 'hidden',
                      position: 'relative',
                      backgroundColor: heroExpanded ? 'rgba(11, 21, 48, 0.85)' : 'transparent',
                      padding: heroExpanded ? '1rem' : '0',
                      borderRadius: heroExpanded ? '12px' : '0',
                      backdropFilter: heroExpanded ? 'blur(10px)' : 'none',
                      border: heroExpanded ? '1px solid rgba(255, 215, 0, 0.2)' : 'none',
                      transition: 'all 0.3s ease',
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
                        background: 'linear-gradient(180deg, transparent 0%, transparent 100%)',
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setHeroExpanded((prev) => !prev)}
                    className="btn btn-sm mt-2 px-3 py-1 position-relative"
                    style={{
                      zIndex: 15,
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

                <motion.div
                  className="d-flex flex-wrap gap-3 align-items-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {/* User App — opens Android / iOS chooser */}
                  <motion.button
                    type="button"
                    onClick={() => setShowUserAppStores(true)}
                    className="btn d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: '170px',
                      height: '52px',
                      padding: '0 20px',
                      backgroundColor: colors.accent.gold,
                      color: colors.primary.main,
                      border: 'none',
                      borderRadius: borderRadius.xl,
                      fontSize: '15px',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      boxShadow: shadows.md,
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                    }}
                    whileHover={{ scale: 1.04, boxShadow: shadows.xl }}
                    whileTap={{ scale: 0.96 }}
                  >
                    User App
                  </motion.button>

                  {/* Driver App */}
                  <motion.a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={contactus.driverAppLink}
                    className="btn d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: '170px',
                      height: '52px',
                      padding: '0 20px',
                      backgroundColor: 'transparent',
                      color: colors.text.inverse,
                      border: `2px solid ${colors.accent.gold}`,
                      borderRadius: borderRadius.xl,
                      fontSize: '15px',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      boxShadow: shadows.md,
                      transition: 'all 0.3s ease'
                    }}
                    whileHover={{
                      scale: 1.04,
                      backgroundColor: 'rgba(255, 215, 0, 0.1)',
                      boxShadow: shadows.xl
                    }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Driver App
                  </motion.a>
                </motion.div>
              </motion.div>
            </div>

            <div className="col-xl-6 col-lg-6">
              <motion.div
                className="hero-phones d-none d-lg-flex justify-content-center align-items-start gap-4 position-relative"
                initial="initial"
                animate="animate"
                variants={slideInFromRight}
              >
                {/* Golden Sun/Glow behind Hero iPhones */}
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

                {/* User App iPhone (Vertical Down-to-Up Scroll) */}
                <motion.div
                  className="d-flex flex-column align-items-center position-relative"
                  style={{ zIndex: 1 }}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <IPhoneMockup width={220} height={430}>
                    <div
                      className="screen-slider swiper"
                      id="heroUserSlider"
                      style={{ width: '100%', height: '100%', backgroundColor: '#ffffff' }}
                    >
                      <div className="swiper-wrapper">
                        {homepage.userAppImages?.map((img, i) => (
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

                {/* Driver App iPhone (Vertical Down-to-Up Scroll) */}
                <motion.div
                  className="d-flex flex-column align-items-center position-relative"
                  style={{ zIndex: 1, marginTop: '24px' }}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <IPhoneMockup width={220} height={430}>
                    <div
                      className="screen-slider swiper"
                      id="heroDriverSlider"
                      style={{ width: '100%', height: '100%', backgroundColor: '#ffffff' }}
                    >
                      <div className="swiper-wrapper">
                        {homepage.driverAppImages?.map((img, i) => (
                          <div className="swiper-slide" key={i} style={{ height: '100%' }}>
                            <img
                              src={`${imageBaseUrl}${img}`}
                              style={{ width: '100%', height: '100%', objectFit: 'cover', }}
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

        {/* Background decorative elements */}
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

      {/* ── User App & Driver App Split Showcase Cards ── */}
      <section className="py-5" style={{ backgroundColor: '#0b1530' }}>
        <div className="container py-2">
          <div className="d-flex flex-column flex-lg-row gap-4 align-items-stretch">
            {/* User App Card */}
            <motion.div
              onMouseEnter={() => setActiveAppCard('user')}
              onClick={() => setActiveAppCard('user')}
              className="position-relative overflow-hidden p-4 p-md-5 d-flex align-items-center justify-content-between gap-4"
              style={{
                flex: activeAppCard === 'user' ? 2 : 1,
                background: 'linear-gradient(135deg, #2563eb 0%, #1e3a8a 100%)',
                borderRadius: '24px',
                minHeight: '340px',
                cursor: 'pointer',
                transition: 'flex 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: shadows.xl,
              }}
              whileHover={{ y: -4 }}
            >
              <div className="d-flex flex-column justify-content-between h-100" style={{ maxWidth: '300px', zIndex: 2 }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '2rem',
                  }}
                >
                  <Icon name="user-group" size={24} color="#c084fc" />
                </div>
                <div>
                  <h3 className="fw-bold text-white mb-2" style={{ fontSize: '2rem' }}>
                    User App
                  </h3>
                  <p className="mb-3" style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    Book bikes, autos and cabs, track your driver live and pay your way.
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowUserAppStores(true);
                    }}
                    className="btn btn-sm px-3 py-2"
                    style={{
                      backgroundColor: colors.accent.gold,
                      color: '#0f172a',
                      fontWeight: 700,
                      borderRadius: '999px',
                      cursor: 'pointer',
                      border: 'none',
                    }}
                  >
                    Download User App →
                  </button>
                </div>
              </div>

              {activeAppCard === 'user' && homepage.userAppImages?.[0] && (
                <motion.div
                  className="d-none d-md-block"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <IPhoneMockup width={180} height={330}>
                    <img
                      src={`${imageBaseUrl}${homepage.userAppImages[0]}`}
                      alt="User App Screen"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      loading="lazy"
                    />
                  </IPhoneMockup>
                </motion.div>
              )}
            </motion.div>

            {/* Driver App Card */}
            <motion.div
              onMouseEnter={() => setActiveAppCard('driver')}
              onClick={() => setActiveAppCard('driver')}
              className="position-relative overflow-hidden p-4 p-md-5 d-flex align-items-center justify-content-between gap-4"
              style={{
                flex: activeAppCard === 'driver' ? 2 : 1,
                background: 'linear-gradient(135deg, #fde047 0%, #eab308 100%)',
                borderRadius: '24px',
                minHeight: '340px',
                cursor: 'pointer',
                transition: 'flex 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: shadows.xl,
              }}
              whileHover={{ y: -4 }}
            >
              <div className="d-flex flex-column justify-content-between h-100" style={{ maxWidth: '300px', zIndex: 2 }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(15, 23, 42, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '2rem',
                  }}
                >
                  <Icon name="car" size={24} color="#0f172a" />
                </div>
                <div>
                  <h3 className="fw-bold mb-2" style={{ fontSize: '2rem', color: '#0f172a' }}>
                    Driver App
                  </h3>
                  <p className="mb-3" style={{ color: 'rgba(15, 23, 42, 0.82)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    Go online, accept trips, navigate and watch your earnings grow.
                  </p>
                  <a
                    href={contactus.driverAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="btn btn-sm px-3 py-2"
                    style={{
                      backgroundColor: '#0f172a',
                      color: colors.accent.gold,
                      fontWeight: 700,
                      borderRadius: '999px',
                    }}
                  >
                    Download Driver App →
                  </a>
                </div>
              </div>

              {activeAppCard === 'driver' && homepage.driverAppImages?.[0] && (
                <motion.div
                  className="d-none d-md-block"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <IPhoneMockup width={170} height={330}>
                    <img
                      src={`${imageBaseUrl}${homepage.driverAppImages[0]}`}
                      alt="Driver App Screen"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      loading="lazy"
                    />
                  </IPhoneMockup>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Application Showcase Sections ── */}
      <section ref={featureSectionRef}
        className="application-showcase py-5 position-relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #162a52 0%, #1e3a6e 100%)',
          isolation: 'isolate',
          overflow: 'hideen',
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
          setShowcaseProgress(Math.round(ratio * 100));
        }}
      >

        <div className="container position-relative" style={{ zIndex: 2 }}>
          {homepage.section && homepage.section.length > 0 && (() => {
            const activeIdx = showcaseProgress >= 60 && homepage.section.length > 1 ? 1 : 0;
            const sec = homepage.section[activeIdx];
            return (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  className="row align-items-center g-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className={`col-md-5 ${activeIdx % 2 !== 0 ? 'order-md-2' : 'order-md-1 order-2'}`}>
                    <div className="content-wrapper">
                      <div className="d-flex align-items-center gap-2 mb-3">
                        <span
                          className="badge"
                          style={{
                            backgroundColor: `${colors.accent.gold}20`,
                            color: colors.accent.gold,
                            padding: '0.5rem 1rem',
                            borderRadius: borderRadius.xl,
                            fontSize: '0.85rem',
                            fontWeight: 600,
                          }}
                        >
                          Our Features
                        </span>
                        {/* {homepage.section.length > 1 && (
                          <div className="d-flex align-items-center gap-2 ms-2">
                          </div>
                        )} */}
                      </div>
                      <h2
                        className="fw-bold mb-4"
                        style={{
                          fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                          color: colors.text.inverse,
                          lineHeight: 1.3,
                        }}
                      >
                        {sec.name}
                      </h2>
                      <div
                        style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'rgba(226, 232, 240, 0.85)' }}
                        dangerouslySetInnerHTML={{ __html: sec.description }}
                      />
                    </div>
                  </div>

                  <div className={`col-md-6 offset-md-1 d-flex align-items-center justify-content-center ${activeIdx % 2 !== 0 ? 'order-md-1' : 'order-md-2 order-1'}`}>
                    <motion.div
                      className="image-wrapper position-relative" style={{ zIndex: 10 }}
                      whileHover={{ scale: 1.04, y: -6 }}
                      transition={{ duration: 0.3 }}
                    >
                      <IPhoneMockup width={260} height={520}>
                        <div style={{ width: '100%', height: '100%', backgroundColor: '#ffffff', paddingTop: '32px' }}>
                          <img
                            src={`${imageBaseUrl}${sec.image}`}
                            alt={sec.name}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'contain',
                              display: 'block',
                            }}
                            loading="lazy"
                          />
                        </div>
                      </IPhoneMockup>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            );
          })()}
        </div>
        <CurvedRoadAnimation progress={showcaseProgress} />
      </section>

      {/* ── Services Section ── */}
      <section
        id="services"
        className="services-section py-5"
        style={{
          background: 'linear-gradient(135deg, #0b1530 0%, #101d3b 100%)',
        }}
      >
        <div className="container">

          {/* Section Heading */}
          <motion.div
            className="text-center mb-5"
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span
              className="badge mb-3"
              style={{
                backgroundColor: colors.accent.gold,
                color: '#0f172a',
                padding: '0.5rem 1.25rem',
                borderRadius: borderRadius.xl,
                fontSize: '0.9rem',
                fontWeight: 700,
                letterSpacing: '0.5px',
              }}
            >
              Services
            </span>

            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                color: colors.text.inverse,
              }}
            >
              Our Premium Services
            </h2>

            <p
              className="mx-auto"
              style={{
                maxWidth: '600px',
                fontSize: '1.05rem',
                color: 'rgba(226, 232, 240, 0.78)',
              }}
            >
              Experience the best-in-class taxi services tailored for your every need.
            </p>
          </motion.div>

          {/* Services Cards - Horizontal Auto Scroll */}
          <div className="services-slider-wrapper">
            <motion.div
              className="services-slider-track"
              animate={{
                x: ['0%', '-50%'],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'reverse',
                  duration: 25,
                  ease: 'linear',
                },
              }}
            // whileHover={{ animationPlayState: 'paused' }}
            >
              {[...servicecategorys, ...servicecategorys].map(
                (service, i) => {
                  const serviceGradients = [
                    'linear-gradient(180deg, #f5a000 0%, #1a1a2e 70%)',
                    'linear-gradient(180deg, #2563eb 0%, #1e3a8a 70%)',
                    'linear-gradient(135deg, #9333ea 0%, #f59e0b 70%)',
                    'linear-gradient(145deg, #1e3a6e 0%, #0f1d3b 100%)',
                  ];

                  const serviceEmojis = ['🚕', '🔄', '⏱️', '🚗'];

                  return (
                    <div
                      className="services-slider-item"
                      key={`${service._id || i}-${i}`}
                    >
                      <motion.div
                        className="service-card h-100"
                        whileHover={{
                          y: -8,
                          boxShadow: '0 24px 48px rgba(255, 215, 0, 0.2)',
                          borderColor: colors.accent.gold,
                        }}
                        style={{
                          backgroundColor: '#0f172a',
                          borderRadius: '24px',
                          border: '1px solid rgba(255,255,255,0.08)',
                          overflow: 'hidden',
                          display: 'flex',
                          flexDirection: 'column',
                          height: '100%',
                          cursor: 'pointer',
                        }}
                      >
                        {/* Icon Area */}
                        <div
                          style={{
                            height: '160px',
                            minHeight: '160px',
                            background: serviceGradients[i % 4],
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <motion.div
                            style={{
                              fontSize: '5.5rem',
                              lineHeight: 1,
                              filter:
                                'drop-shadow(0 8px 16px rgba(0,0,0,0.3))',
                            }}
                            whileHover={{ scale: 1.15, rotate: 6 }}
                            transition={{ duration: 0.3 }}
                          >
                            {serviceEmojis[i % 4]}
                          </motion.div>
                        </div>

                        {/* Content Area */}
                        <div
                          className="d-flex flex-column flex-grow-1 service-card-body"
                          style={{
                            backgroundColor: '#0f172a',
                            color: '#fff',
                            padding: '1.25rem 1.25rem 1.5rem',
                          }}
                        >
                          <h5
                            className="fw-bold mb-3"
                            style={{
                              color: '#fff',
                              fontSize: '1.4rem',
                            }}
                          >
                            {service.name}
                          </h5>

                          <div
                            className="mb-4 flex-grow-1"
                            style={{
                              color: '#cbd5e1',
                              fontSize: '1rem',
                              lineHeight: '1.7',
                            }}
                            dangerouslySetInnerHTML={{
                              __html: service.description || '',
                            }}
                          />

                          <Link
                            href="/contact"
                            className="btn mt-auto align-self-start"
                            style={{
                              background: colors.accent.gold,
                              color: '#0f172a',
                              fontWeight: 700,
                              borderRadius: '12px',
                              padding: '12px 28px',
                              fontSize: '0.95rem',
                            }}
                          >
                            Book {service.name}
                          </Link>
                        </div>
                      </motion.div>
                    </div>
                  );
                }
              )}
            </motion.div>
          </div>

        </div>
      </section>


      {/* ── Why Choose Us Section ── */}
      <section
        id="feature"
        className="features-section py-5 position-relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.primary.main} 0%, ${colors.secondary.main} 100%)`
        }}
      >
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <motion.div
            className="text-center mb-5"
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span
              className="badge mb-3"
              style={{
                backgroundColor: colors.accent.gold,
                color: colors.primary.main,
                padding: '0.5rem 1.25rem',
                borderRadius: borderRadius.xl,
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '0.5px'
              }}
            >
              Why Choose Us
            </span>
            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                color: colors.text.inverse
              }}
            >
              Why Choose Gk Cabs?
            </h2>
            <p
              className="mx-auto"
              style={{
                maxWidth: '700px',
                fontSize: '1.05rem',
                color: 'rgba(255,255,255,0.85)'
              }}
            >
              We are committed to providing you with the best travel experience. With a focus on safety, comfort, and affordability, Gk Cabs is your trusted partner for every journey.
            </p>
          </motion.div>

          <motion.div
            className="row g-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {whychooseus.map((feature, i) => (
              <motion.div
                key={i}
                className="col-lg-4 col-md-6"
                variants={staggerItem}
              >
                <motion.div
                  className="feature-card h-100 p-4 position-relative"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: borderRadius['2xl'],
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    transition: 'all 0.3s ease',
                    overflow: 'hidden',
                    paddingBottom: '3rem',
                  }}
                  whileHover={{
                    y: -8,
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    borderColor: colors.accent.gold
                  }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
                    e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
                  }}
                >
                  {/* Spotlight overlay */}
                  <div
                    className="spotlight-overlay"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'radial-gradient(circle 150px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 215, 0, 0.15), transparent 50%)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      pointerEvents: 'none',
                      zIndex: 0,
                    }}
                  />
                  <div className="d-flex align-items-start gap-3 mb-3 position-relative" style={{ zIndex: 1 }}>
                    <div
                      className="icon-wrapper flex-shrink-0"
                      style={{
                        width: '56px',
                        height: '56px',
                        backgroundColor: `${colors.accent.gold}30`,
                        borderRadius: borderRadius.xl,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {feature.image ? (
                        <img
                          src={`${imageBaseUrl}${feature.image}`}
                          alt={feature.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            maxWidth: '36px',
                            maxHeight: '36px',
                            objectFit: 'contain'
                          }}
                          loading="lazy"
                        />
                      ) : (
                        <Icon name="star" size={28} style={{ color: colors.accent.gold }} />
                      )}
                    </div>
                    <div className="flex-grow-1">
                      <h5
                        className="fw-bold mb-0"
                        style={{ color: colors.text.inverse, fontSize: '1.15rem' }}
                      >
                        {feature.name}
                      </h5>
                    </div>
                  </div>
                  <div
                    className="feature-description position-relative mb-3"
                    style={{
                      color: 'rgba(255,255,255,0.8)',
                      fontSize: '0.95rem',
                      lineHeight: 1.6,
                      zIndex: 1,
                    }}
                    dangerouslySetInnerHTML={{ __html: feature.description }}
                  />
                  <CardRoadTrack />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Background decorative elements */}
        <div
          className="position-absolute"
          style={{
            top: '10%',
            right: '-5%',
            width: '400px',
            height: '400px',
            background: `radial-gradient(circle, ${colors.accent.gold}15 0%, transparent 70%)`,
            borderRadius: '50%',
            zIndex: 1
          }}
        />
        <div
          className="position-absolute"
          style={{
            bottom: '5%',
            left: '-10%',
            width: '500px',
            height: '500px',
            background: `radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)`,
            borderRadius: '50%',
            zIndex: 1
          }}
        />
      </section>

      {/* ── App Interfaces Section ── */}
      <section
        className="screenshots-section py-5"
        style={{ backgroundColor: '#0b1530' }}
      >
        <div className="container">
          <motion.div
            className="text-center mb-5"
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span
              className="badge mb-3"
              style={{
                backgroundColor: `${colors.accent.gold}20`,
                color: colors.accent.gold,
                padding: '0.5rem 1.25rem',
                borderRadius: borderRadius.xl,
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '0.5px'
              }}
            >
              App Screenshots
            </span>
            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                color: colors.text.inverse
              }}
            >
              Gk Cabs App Interfaces
            </h2>
            <p
              className="text-muted mx-auto"
              style={{ maxWidth: '700px', fontSize: '1.05rem' }}
            >
              Explore our user-friendly and intuitive app interfaces designed for both riders and drivers. Simple, clean, and efficient navigation for a seamless experience.
            </p>
          </motion.div>

          <div className="d-flex justify-content-center gap-3 mb-5">
            <motion.button
              className={`tab-button px-5 py-3 ${activeTab === 'user' ? 'active' : ''}`}
              onClick={() => setActiveTab('user')}
              style={{
                backgroundColor: activeTab === 'user' ? colors.accent.gold : 'transparent',
                color: activeTab === 'user' ? colors.text.inverse : colors.text.secondary,
                border: `2px solid ${activeTab === 'user' ? colors.primary.main : colors.border.light}`,
                borderRadius: borderRadius.xl,
                fontWeight: 600,
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              User App
            </motion.button>

            <motion.button
              className={`tab-button px-5 py-3 ${activeTab === 'driver' ? 'active' : ''}`}
              onClick={() => setActiveTab('driver')}
              style={{
                backgroundColor: activeTab === 'driver' ? colors.accent.gold : 'transparent',
                color: activeTab === 'driver' ? colors.text.inverse : colors.text.secondary,
                border: `2px solid ${activeTab === 'driver' ? colors.primary.main : colors.border.light}`,
                borderRadius: borderRadius.xl,
                fontWeight: 600,
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Driver App
            </motion.button>
          </div>

          <motion.div
            className="tab-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`tab-pane ${activeTab === 'user' ? 'd-block' : 'd-none'}`}>
              <div className="swiper app-screenshots-swiper" id="userSlider">
                <div className="swiper-wrapper">
                  {homepage.userAppImages?.map((img, i) => (
                    <div key={i} className="swiper-slide d-flex justify-content-center p-3">
                      <motion.div
                        whileHover={{ scale: 1.02, y: -4 }}
                        transition={{ duration: 0.3 }}
                      >
                        <IPhoneMockup width={205} height={410}>
                          <img
                            src={`${imageBaseUrl}${img}`}
                            alt="User App Screen"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            loading="lazy"
                          />
                        </IPhoneMockup>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={`tab-pane ${activeTab === 'driver' ? 'd-block' : 'd-none'}`}>
              <div className="swiper app-screenshots-swiper" id="driverSlider">
                <div className="swiper-wrapper">
                  {homepage.driverAppImages?.map((img, i) => (
                    <div key={i} className="swiper-slide d-flex justify-content-center p-3">
                      <motion.div
                        whileHover={{ scale: 1.02, y: -4 }}
                        transition={{ duration: 0.3 }}
                      >
                        <IPhoneMockup width={205} height={410}>
                          <img
                            src={`${imageBaseUrl}${img}`}
                            alt="Driver App Screen"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            loading="lazy"
                          />
                        </IPhoneMockup>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Inner Pages Section ── */}
      {/* <section id="inner-page" className="inner-page-wrapper section-b-space py-5">
        <div className="container">
          <div className="title text-center mb-4">
            <h3>Gk Cabs App Inner Pages</h3>
            <p>Explore the comprehensive set of features that make Gk Cabs the ultimate choice for your
              journey. From intuitive booking to detailed ride history, every screen is designed for your
              convenience.</p>
          </div>
        </div>
        <div className="text-center mt-4 px-3">
          <img 
            className="img-fluid inner-page-img" 
            src="/assets/images/user-app-multi-img.png"
            alt="inner-pages" 
            style={{ width: '100%', maxWidth: '100%', height: 'auto' }} 
          />
        </div>
      </section> */}

      {/* ── Popular Routes Sections ── */}
      <section
        id="routes"
        className="routes-section py-5"
        style={{ background: 'linear-gradient(180deg, #0d1936 0%, #112247 100%)' }}
      >
        <div className="container">
          {/* States */}
          <motion.div
            className="py-5"
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <div className="text-center mb-5">
              <span
                className="badge mb-3"
                style={{
                  backgroundColor: colors.accent.gold,
                  color: '#0f172a',
                  padding: '0.5rem 1.25rem',
                  borderRadius: borderRadius.xl,
                  fontSize: '0.9rem',
                  fontWeight: 700
                }}
              >
                Popular Routes
              </span>
              <h2
                className="fw-bold mb-3"
                style={{
                  fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                  color: colors.text.inverse
                }}
              >
                Popular States Taxi Services
              </h2>
              <p
                className="mx-auto"
                style={{ maxWidth: '700px', fontSize: '1.05rem', color: 'rgba(226, 232, 240, 0.78)' }}
              >
                Reliable and affordable taxi services for popular routes across Telangana and neighboring states.
              </p>
            </div>

            <motion.div
              className="row g-3"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
            >
              {states.map((state, i) => (
                <motion.div
                  key={state._id || i}
                  className="col-xl-3 col-lg-4 col-md-6 col-sm-6"
                  variants={staggerItem}
                >
                  <Link
                    href={state.slug === 'telangana' ? '/cab-service-in-telangana' : `/${state.slug}`}
                    className="text-decoration-none d-block"
                  >
                    <motion.div
                      className="route-card p-3 d-flex align-items-center gap-3"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        borderRadius: borderRadius.xl,
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        borderLeft: `4px solid ${colors.accent.gold}`,
                        boxShadow: shadows.sm,
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        transformStyle: 'preserve-3d',
                      }}
                      whileHover={{
                        y: -4,
                        boxShadow: shadows.md,
                        borderColor: colors.accent.gold,
                        backgroundColor: 'rgba(255, 255, 255, 0.11)',
                        scale: 1.02,
                        transition: {
                          duration: 0.3,
                          ease: [0.4, 0, 0.2, 1],
                        }
                      }}
                    >
                      <div
                        className="icon-circle flex-shrink-0"
                        style={{
                          width: '44px',
                          height: '44px',
                          backgroundColor: `${colors.accent.gold}22`,
                          borderRadius: borderRadius.full,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <span style={{ fontSize: '20px' }}>🎫</span>
                      </div>
                      <span
                        className="fw-semibold"
                        style={{
                          color: colors.text.inverse,
                          fontSize: '1rem'
                        }}
                      >
                        {state.name}
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Districts */}
          <motion.div
            className="py-5"
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <div className="text-center mb-5">
              <h2
                className="fw-bold mb-3"
                style={{
                  fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                  color: colors.text.inverse
                }}
              >
                Popular Districts Taxi Services
              </h2>
              <p
                className="mx-auto"
                style={{ maxWidth: '700px', fontSize: '1.05rem', color: 'rgba(226, 232, 240, 0.78)' }}
              >
                Reliable and affordable taxi services for popular routes across Telangana districts.
              </p>
            </div>

            <motion.div
              className="row g-3"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
            >
              {districts.map((dist, i) => (
                <motion.div
                  key={dist._id || i}
                  className="col-xl-3 col-lg-4 col-md-6 col-sm-6"
                  variants={staggerItem}
                >
                  <Link
                    href={dist.slug === 'hyderabad' ? '/cab-service-in-hyderabad' : `/${dist.slug}`}
                    className="text-decoration-none d-block"
                  >
                    <motion.div
                      className="route-card p-3 d-flex align-items-center gap-3"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        borderRadius: borderRadius.xl,
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        borderLeft: `4px solid ${colors.accent.gold}`,
                        boxShadow: shadows.sm,
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        transformStyle: 'preserve-3d',
                      }}
                      whileHover={{
                        y: -4,
                        boxShadow: shadows.md,
                        borderColor: colors.accent.gold,
                        backgroundColor: 'rgba(255, 255, 255, 0.11)',
                        scale: 1.02,
                        transition: {
                          duration: 0.3,
                          ease: [0.4, 0, 0.2, 1],
                        }
                      }}
                    >
                      <div
                        className="icon-circle flex-shrink-0"
                        style={{
                          width: '44px',
                          height: '44px',
                          backgroundColor: `${colors.accent.gold}22`,
                          borderRadius: borderRadius.full,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <span style={{ fontSize: '20px' }}>🎫</span>
                      </div>
                      <span
                        className="fw-semibold"
                        style={{
                          color: colors.text.inverse,
                          fontSize: '1rem'
                        }}
                      >
                        {dist.name}
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Cities */}
          <motion.div
            className="py-5"
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <div className="text-center mb-5">
              <h2
                className="fw-bold mb-3"
                style={{
                  fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                  color: colors.text.inverse
                }}
              >
                Popular Cities Taxi Services
              </h2>
              <p
                className="mx-auto"
                style={{ maxWidth: '700px', fontSize: '1.05rem', color: 'rgba(226, 232, 240, 0.78)' }}
              >
                Reliable and affordable taxi services for popular routes across Telangana cities.
              </p>
            </div>

            <div className="row g-3">
              {cities.map((city, i) => (
                <motion.div
                  key={city._id || i}
                  className="col-xl-3 col-lg-4 col-md-6 col-sm-6"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min((i % 12) * 0.03, 0.3) }}
                >
                  <Link
                    href={
                      city.slug === 'warangal'
                        ? '/cab-service-in-warangal'
                        : `/${city.slug}`
                    }
                    className="text-decoration-none d-block"
                  >
                    <motion.div
                      className="route-card p-3 d-flex align-items-center gap-3"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        borderRadius: borderRadius.xl,
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        borderLeft: `4px solid ${colors.accent.gold}`,
                        boxShadow: shadows.sm,
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        transformStyle: 'preserve-3d',
                      }}
                      whileHover={{
                        y: -4,
                        boxShadow: shadows.md,
                        borderColor: colors.accent.gold,
                        backgroundColor: 'rgba(255, 255, 255, 0.11)',
                        scale: 1.02,
                        transition: {
                          duration: 0.3,
                          ease: [0.4, 0, 0.2, 1],
                        }
                      }}
                    >
                      <div
                        className="icon-circle flex-shrink-0"
                        style={{
                          width: '44px',
                          height: '44px',
                          backgroundColor: `${colors.accent.gold}22`,
                          borderRadius: borderRadius.full,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <span style={{ fontSize: '20px' }}>🎫</span>
                      </div>
                      <span
                        className="fw-semibold"
                        style={{
                          color: colors.text.inverse,
                          fontSize: '1rem'
                        }}
                      >
                        {city.name}
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {cityPagination.hasMore && (
              <div className="d-flex justify-content-center mt-5">
                <motion.button
                  type="button"
                  className="btn px-5 py-3"
                  onClick={handleViewMoreCities}
                  disabled={loadingCities}
                  style={{
                    backgroundColor: colors.accent.gold,
                    color: '#0f172a',
                    border: 'none',
                    borderRadius: borderRadius.xl,
                    fontWeight: 700,
                    fontSize: '1rem',
                    boxShadow: shadows.md
                  }}
                  whileHover={{ scale: loadingCities ? 1 : 1.05 }}
                  whileTap={{ scale: loadingCities ? 1 : 0.95 }}
                >
                  {loadingCities ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        style={{ width: '1rem', height: '1rem' }}
                      />
                      Loading...
                    </>
                  ) : (
                    'View More Cities'
                  )}
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials Section (Featured Dark Navy Layout) ── */}
      <section
        id="testimonials"
        className="testimonials-section py-5 position-relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0b1530 0%, #101d3b 100%)' }}
      >
        {/* Radial glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '520px',
            height: '520px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div className="container position-relative py-3" style={{ zIndex: 1 }}>
          <motion.div
            className="text-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="fw-bold mb-2 text-white"
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)' }}
            >
              Client Testimonials
            </h2>
            <p className="mx-auto mb-0" style={{ maxWidth: '600px', color: 'rgba(226, 232, 240, 0.78)', fontSize: '1rem' }}>
              Real experiences from our valued customers across India.
            </p>
          </motion.div>

          {testimonials.length > 0 && (() => {
            const safeIdx = activeTestimonial % testimonials.length;
            const current = testimonials[safeIdx];
            return (
              <div className="mx-auto text-center" style={{ maxWidth: '780px' }}>
                {/* Gold Quote Mark */}
                <div
                  style={{
                    fontSize: '4.5rem',
                    color: colors.accent.gold,
                    fontFamily: 'Georgia, serif',
                    lineHeight: 0.9,
                    marginBottom: '1rem',
                  }}
                >
                  &ldquo;&rdquo;
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={safeIdx}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p
                      className="fw-semibold mb-4"
                      style={{
                        color: '#ffffff',
                        fontSize: 'clamp(1.15rem, 2.2vw, 1.5rem)',
                        lineHeight: 1.6,
                      }}
                    >
                      &ldquo;{current.message.replace(/<[^>]+>/g, '')}&rdquo;
                    </p>

                    <div
                      className="mb-2"
                      style={{
                        color: colors.accent.gold,
                        fontSize: '1rem',
                        letterSpacing: '3px',
                      }}
                    >
                      ★★★★★
                    </div>

                    <h6 className="fw-bold text-white mb-0" style={{ fontSize: '1.05rem' }}>
                      {current.name}
                    </h6>
                    <small style={{ color: 'rgba(226, 232, 240, 0.65)' }}>
                      {current.designation || 'Verified Customer'}
                    </small>
                  </motion.div>
                </AnimatePresence>

                {/* Circular Numbered Pagination */}
                <div className="d-flex justify-content-center align-items-center gap-2 mt-4 flex-wrap">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveTestimonial(i)}
                      aria-label={`View testimonial ${i + 1}`}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        border: `1.5px solid ${safeIdx === i ? colors.accent.gold : 'rgba(255, 255, 255, 0.22)'}`,
                        backgroundColor: safeIdx === i ? 'rgba(255, 215, 0, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                        color: safeIdx === i ? colors.accent.gold : 'rgba(255, 255, 255, 0.65)',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section
        id="faq"
        className="faq-section py-5"
        style={{
          background: 'linear-gradient(135deg, #0b1530 0%, #101d3b 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row g-5">
            {/* Left Column - Content */}
            <motion.div
              className="col-lg-5"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="badge px-4 py-2 mb-4 d-inline-block"
                style={{
                  background: 'transparent',
                  color: colors.accent.gold,
                  borderRadius: '999px',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  padding: '5px 16px',
                  border: `1.5px solid ${colors.accent.gold}`
                }}
              >
                TAXI · 24/7
              </span>

              <h2
                className="fw-bold mb-4"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                  color: colors.text.inverse,
                  lineHeight: 1.2
                }}
              >
                Frequently Asked Questions
              </h2>

              <p
                className="mb-5"
                style={{
                  color: '#9fb0d6',
                  fontSize: '1.05rem',
                  lineHeight: 1.7
                }}
              >
                Have questions? We've got answers. Browse through our most commonly asked questions to learn more about our services, pricing, and policies.
              </p>

              <motion.a
                href="/contact"
                className="btn px-5 py-3 d-inline-flex align-items-center gap-2"
                style={{
                  backgroundColor: colors.accent.gold,
                  color: '#0b1530',
                  border: 'none',
                  borderRadius: borderRadius.xl,
                  fontWeight: 600,
                  fontSize: '1rem',
                  boxShadow: shadows.lg,
                  textDecoration: 'none'
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: `0 10px 30px rgba(255, 215, 0, 0.4)`
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon name="direct-notification" size={20} color="#0b1530" />
                Talk to us
              </motion.a>
            </motion.div>

            {/* Right Column - FAQs */}
            <motion.div
              className="col-lg-7"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="d-flex flex-column gap-3">
                {faqs.map((faq, i) => (
                  <motion.div
                    key={i}
                    className="faq-item position-relative"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      borderRadius: borderRadius.xl,
                      overflow: 'hidden',
                      border: `1px solid ${openFaq === i ? colors.accent.gold : 'rgba(255, 255, 255, 0.14)'}`,
                      transition: 'all 0.3s ease'
                    }}
                    whileHover={{
                      backgroundColor: 'rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    {/* Yellow left border on expand */}
                    <motion.div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        backgroundColor: colors.accent.gold,
                        opacity: openFaq === i ? 1 : 0,
                        transition: 'opacity 0.3s ease'
                      }}
                    />

                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '1.5rem 1.75rem',
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: colors.text.inverse,
                        textAlign: 'left',
                        cursor: 'pointer',
                        gap: '1rem'
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 600,
                          fontSize: '1.05rem',
                          flex: 1
                        }}
                      >
                        {faq.question}
                      </span>

                      {/* Plus/Minus Icon in Yellow Circle */}
                      <motion.div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: `${colors.accent.gold}20`,
                          border: `2px solid ${colors.accent.gold}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: colors.accent.gold,
                          fontSize: '1.25rem',
                          fontWeight: 'bold',
                          flexShrink: 0
                        }}
                        animate={{ rotate: openFaq === i ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {openFaq === i ? '−' : '+'}
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div
                            style={{
                              padding: '0 1.75rem 1.5rem 1.75rem',
                              color: '#cbd5e1',
                              fontSize: '1rem',
                              lineHeight: 1.7
                            }}
                          >
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* User App store chooser — Android + iOS */}
      <AnimatePresence>
        {showUserAppStores && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowUserAppStores(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(11, 21, 48, 0.72)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
              backdropFilter: 'blur(6px)',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '420px',
                backgroundColor: '#fff',
                borderRadius: '24px',
                padding: '1.75rem 1.5rem 1.5rem',
                boxShadow: '0 24px 60px rgba(15, 31, 85, 0.35)',
                position: 'relative',
              }}
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setShowUserAppStores(false)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '14px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: 'rgba(15, 31, 85, 0.08)',
                  color: '#0e1a3d',
                  fontSize: '1.25rem',
                  cursor: 'pointer',
                  lineHeight: 1,
                }}
              >
                ×
              </button>

              <h3
                style={{
                  margin: '0 0 0.35rem',
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  color: '#0e1a3d',
                  textAlign: 'center',
                }}
              >
                Get the User App
              </h3>
              <p
                style={{
                  margin: '0 0 1.35rem',
                  color: '#5a6483',
                  fontSize: '0.95rem',
                  textAlign: 'center',
                }}
              >
                Choose your platform to download
              </p>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  alignItems: 'center',
                }}
              >
                <a
                  href={contactus.userAppLink || 'https://play.google.com/store/apps/details?id=com.gkcabs.user'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowUserAppStores(false)}
                  style={{ display: 'block', width: '100%', maxWidth: '240px' }}
                >
                  <img
                    src="/assets/images/Playstore-mb.jpg"
                    alt="Get it on Google Play"
                    style={{
                      display: 'block',
                      width: '100%',
                      height: 'auto',
                      borderRadius: '10px',
                      border: '1px solid #e4e8f2',
                    }}
                  />
                </a>

                <a
                  href={
                    contactus.iosAppLink ||
                    contactus.userIosAppLink ||
                    contactus.appleAppLink ||
                    'https://apps.apple.com/in/search?term=#'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowUserAppStores(false)}
                  style={{ display: 'block', width: '100%', maxWidth: '240px' }}
                >
                  <img
                    src="/assets/images/ios-playstore.jpg"
                    alt="Download on the App Store"
                    style={{
                      display: 'block',
                      width: '100%',
                      height: 'auto',
                      borderRadius: '10px',
                      border: '1px solid #e4e8f2',
                    }}
                  />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Home;

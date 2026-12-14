'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../components/Icon';
import IPhoneMockup from '../components/IPhoneMockup';
import { HeroRoadAnimation } from '../components/RoadCarAnimation';
import { API_ENDPOINTS, base_url, getHomeScreenData, getCachedHomeData } from '../config/api';
import { slideInFromLeft, slideInFromRight } from '../utils/animations';
import { colors, borderRadius, shadows } from '../styles/designSystem';
import '../styles/About.css';
import '../styles/Home.css';
import {
  CarFront,
  MapPinned,
  Plane,
  Repeat2,
  Clock3,
  UsersRound,
  Package,
  CalendarDays,
} from "lucide-react";

const SERVICE_TITLES = new Set([
  'city rides',
  'airport transfers',
  'one-way cab services',
  'round-trip cab services',
  'hourly rental services',
  'outstation travel',
  'family & group travel',
  'tempo traveller & bus services',
  'goods & commercial transport',
]);

const FEATURE_TITLES = new Set([
  'multiple vehicle choices',
  'convenient booking',
  'professional drivers',
  'comfortable transportation',
  'business & corporate travel',
  'family travel & pilgrimage trips',
]);

const whyFeatureIcons = [
  CarFront,
  MapPinned,
  Plane,
  Repeat2,
  Clock3,
  UsersRound,
  Package,
  CalendarDays,
];

function decodeHtml(text = '') {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .trim();
}

function stripTags(html = '') {
  return decodeHtml(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

/** Split API HTML into titled sections (API-driven, no static copy). */
function parseAboutSections(html = '') {
  if (!html) return [];

  const parts = html.split(/<h2[^>]*>/i).filter(Boolean);
  return parts
    .map((part) => {
      const closeIdx = part.search(/<\/h2>/i);
      if (closeIdx < 0) return null;
      const title = decodeHtml(part.slice(0, closeIdx).replace(/<[^>]+>/g, ''));
      const body = part
        .slice(closeIdx + 5)
        .replace(/(?:<p>\s*(?:&nbsp;|\s)*<\/p>\s*)+/gi, '')
        .trim();
      return { title, body, key: title.toLowerCase() };
    })
    .filter(Boolean);
}

function extractListItems(html = '') {
  const items = [];
  const liMatches = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
  if (liMatches.length) {
    liMatches.forEach((m) => {
      const text = stripTags(m[1]);
      if (text) items.push(text);
    });
    return items;
  }

  // API pattern: <p><strong>Label</strong> - detail</p>
  const labeled = [...html.matchAll(/<p[^>]*>\s*<strong>([\s\S]*?)<\/strong>\s*[-–—:]?\s*([\s\S]*?)<\/p>/gi)];
  if (labeled.length) {
    labeled.forEach((m) => {
      const label = stripTags(m[1]);
      if (label) items.push(label);
    });
    return items;
  }

  const pMatches = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
  pMatches.forEach((m) => {
    const text = stripTags(m[1]).replace(/^[-•]\s*/, '');
    if (text && text.length < 140 && !/^gk cabs brings/i.test(text)) items.push(text);
  });
  return items;
}

function extractClosingBlocks(html = '') {
  const blocks = [];
  const re = /<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3|$)/gi;
  let match;
  while ((match = re.exec(html)) !== null) {
    blocks.push({
      title: decodeHtml(match[1].replace(/<[^>]+>/g, '')),
      body: match[2].replace(/(?:<p>\s*(?:&nbsp;|\s)*<\/p>\s*)+/gi, '').trim(),
    });
  }
  return blocks;
}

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
          getHomeScreenData(),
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
    if (!aboutUs) return;
    document.title = aboutUs.title || 'About Us - GK Cabs';

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        "Learn more about GK Cabs, our mission, and why we are India's leading taxi service provider."
      );
    }
  }, [aboutUs]);

  useEffect(() => {
    if (!homeData) return undefined;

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
  }, [homeData]);

  if (loading) {
    return (
      <motion.div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{ minHeight: '400px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="spinner-border mb-3"
          role="status"
          style={{ width: '3rem', height: '3rem', color: colors.accent.gold }}
        >
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted">Loading...</p>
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
        Error: {error}
      </motion.div>
    );
  }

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

  const sections = parseAboutSections(aboutUs?.description || '');
  const introSection = sections.find((s) => s.key.includes('about us')) || sections[0];
  const journeySection = sections.find((s) => s.key.includes('your journey'));
  const serviceSections = sections.filter((s) => SERVICE_TITLES.has(s.key));
  const featureSections = sections.filter((s) => FEATURE_TITLES.has(s.key));
  const whySection = sections.find((s) => s.key.includes('why choose'));
  const visionSection = sections.find((s) => s.key === 'our vision');
  const commitmentSection = sections.find((s) => s.key === 'our commitment');
  const whyItems = extractListItems(whySection?.body || '');
  const commitmentClosings = extractClosingBlocks(commitmentSection?.body || '');
  const commitmentBodyOnly = (commitmentSection?.body || '').replace(/<h3[\s\S]*$/i, '').trim();
  const visionBodyOnly = (visionSection?.body || '').replace(/<h3[\s\S]*$/i, '').trim();

  return (
    <div className="about-page-container overflow-hidden">
      {/* ── Hero Section (unchanged) ── */}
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
                      style={{ zIndex: heroExpanded ? 10 : 'auto', position: 'relative' }}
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
                            background:
                              'linear-gradient(180deg, transparent 0%, rgba(32, 62, 118, 0.95) 100%)',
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
                          border: '1px solid rgba(255, 215, 0, 0.5)',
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
                      background:
                        'radial-gradient(circle, rgba(255, 215, 0, 0.32) 0%, transparent 70%)',
                      filter: 'blur(12px)',
                      pointerEvents: 'none',
                      zIndex: 0,
                    }}
                  />

                  <motion.div
                    className="d-flex flex-column align-items-center position-relative"
                    style={{ zIndex: 1 }}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <IPhoneMockup width={220} height={430}>
                      <div
                        className="screen-slider swiper"
                        id="aboutHeroUserSlider"
                        style={{ width: '100%', height: '100%', backgroundColor: '#ffffff' }}
                      >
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

                  <motion.div
                    className="d-flex flex-column align-items-center position-relative"
                    style={{ zIndex: 1, marginTop: '24px' }}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <IPhoneMockup width={220} height={430}>
                      <div
                        className="screen-slider swiper"
                        id="aboutHeroDriverSlider"
                        style={{ width: '100%', height: '100%', backgroundColor: '#ffffff' }}
                      >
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

      {/* ── API content — neat structured layout (hero untouched) ── */}
      <section className="about-body">
        <div className="about-body-wrap">
          {(introSection || journeySection) && (
            <motion.div
              className="about-intro-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <div className="about-intro-copy">
                <span className="about-kicker">Our Story</span>
                <h2>{aboutUs?.title || introSection?.title || 'About Us - GKCABS'}</h2>
                {introSection?.body && (
                  <div
                    className="about-rich"
                    dangerouslySetInnerHTML={{ __html: introSection.body }}
                  />
                )}
              </div>
              {journeySection && (
                <aside className="about-intro-aside">
                  <span className="about-kicker light">{journeySection.title}</span>
                  <div
                    className="about-rich"
                    dangerouslySetInnerHTML={{ __html: journeySection.body }}
                  />
                </aside>
              )}
            </motion.div>
          )}

          {serviceSections.length > 0 && (
            <motion.div
              className="about-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <div className="about-block-head">
                <span className="about-kicker">Services</span>
                <h3>Your Journey, Our Service</h3>
              </div>
              <div className="about-service-grid">
                {serviceSections.map((section, index) => (
                  <article className="about-service-tile" key={section.title}>
                    <span className="about-service-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h4>{section.title}</h4>
                    <div
                      className="about-rich"
                      dangerouslySetInnerHTML={{ __html: section.body }}
                    />
                  </article>
                ))}
              </div>
            </motion.div>
          )}

          {featureSections.length > 0 && (
            <motion.div
              className="about-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <div className="about-block-head">
                <span className="about-kicker">Built for you</span>
                <h3>What makes travel easier</h3>
              </div>
              <div className="about-feature-list">
                {featureSections.map((section) => (
                  <article className="about-feature-row" key={section.title}>
                    <h4>{section.title}</h4>
                    <div
                      className="about-rich"
                      dangerouslySetInnerHTML={{ __html: section.body }}
                    />
                  </article>
                ))}
              </div>
            </motion.div>
          )}


          {whySection && (
            <motion.div
              className="about-why-section"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="about-why-container">

                {/* Left Introduction Panel */}
                <div className="about-why-intro">
                  <span className="about-why-badge">
                    WHY GK CABS
                  </span>

                  <h2>
                    {whySection.title || "Why Choose GK CABS?"}
                  </h2>

                  {/* Decorative Road Design */}
                  <div className="about-why-route-decoration">
                    <svg
                      className="about-why-route-svg"
                      viewBox="0 0 350 260"
                      preserveAspectRatio="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* 1. Grey dotted road - left to yellow road */}
                      <path
                        d=" M 25 57 L 105 57 Q 120 57 132 70 L 169 119"
                        fill="none"
                        stroke="#aeb8d1"
                        strokeWidth="3"
                        strokeDasharray="2 9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* 2. Main yellow curved road */}
                      <path
                        d=" M -10 149 H 145 Q 158 149 169 137 L 218 85 Q 227 75 242 75 H 365"
                        fill="none"
                        stroke="#cbb653"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* 3. Yellow dotted road - continuing towards right */}
                      <path
                        d="M 210 125 L 270 185 Q 278 193 292 193 H 365"
                        fill="none"
                        stroke="#d7bd4e"
                        strokeWidth="3"
                        strokeDasharray="2 11"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* 4. Grey dotted curved road - bottom */}
                      <path
                        d=" M 198 160 L 165 195 Q 145 215 145 240 V 275"
                        fill="none"
                        stroke="#aeb8d1"
                        strokeWidth="3"
                        strokeDasharray="2 9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* 5. Grey solid curved road */}
                      <path
                        d="M 182 132 L 230 180 Q 240 190 240 205 V 275"
                        fill="none"
                        stroke="#b7bfd4"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Top-right decorative dots */}
                      {Array.from({ length: 4 }).map((_, row) =>
                        Array.from({ length: 7 }).map((_, col) => (
                          <circle
                            key={`top-${row}-${col}`}
                            cx={243 + col * 14}
                            cy={7 + row * 14}
                            r="1.8"
                            fill="#d7bd4e"
                            opacity="0.65"
                          />
                        ))
                      )}

                      {/* Bottom-left decorative dots */}
                      {Array.from({ length: 3 }).map((_, row) =>
                        Array.from({ length: 7 }).map((_, col) => (
                          <circle
                            key={`bottom-${row}-${col}`}
                            cx={28 + col * 14}
                            cy={195 + row * 14}
                            r="1.8"
                            fill="#d7bd4e"
                            opacity="0.5"
                          />
                        ))
                      )}

                    </svg>
                  </div>
                </div>

                {/* Right Feature Cards */}
                <div className="about-why-grid">

                  {whyItems.length > 0 ? (
                    whyItems.map((item, index) => {
                      const FeatureIcon =
                        whyFeatureIcons[index % whyFeatureIcons.length];

                      return (
                        <motion.div
                          className="about-why-card"
                          key={`${item}-${index}`}
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.35,
                            delay: index * 0.05,
                          }}
                        >
                          <div className="about-why-icon">
                            <FeatureIcon size={48} strokeWidth={2} />
                          </div>

                          <h3>{item}</h3>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="about-why-copy about-why-fallback">
                      <div
                        className="about-rich"
                        dangerouslySetInnerHTML={{
                          __html: whySection.body || "",
                        }}
                      />
                    </div>
                  )}

                </div>
              </div>
            </motion.div>
          )}


          {(visionSection || commitmentSection) && (
            <motion.div
              className="about-vc-grid"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              {visionSection && (
                <article className="about-vc-card">
                  <span className="about-kicker light">Vision</span>
                  <h3>{visionSection.title}</h3>
                  <div
                    className="about-rich"
                    dangerouslySetInnerHTML={{ __html: visionBodyOnly || visionSection.body }}
                  />
                </article>
              )}
              {commitmentSection && (
                <article className="about-vc-card accent">
                  <span className="about-kicker light">Commitment</span>
                  <h3>{commitmentSection.title}</h3>
                  <div
                    className="about-rich"
                    dangerouslySetInnerHTML={{
                      __html: commitmentBodyOnly || commitmentSection.body,
                    }}
                  />
                </article>
              )}
            </motion.div>
          )}

          {commitmentClosings.length > 0 && (
            <motion.div
              className="about-close-panel"
              style={{ textAlign: 'center' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              {commitmentClosings.map((block) => (
                <div className="about-close-item" key={block.title}>
                  <h3>{block.title}</h3>
                  {block.body && (
                    <div
                      className="about-rich"
                      dangerouslySetInnerHTML={{ __html: block.body }}
                    />
                  )}
                </div>
              ))}

              {contactus && (
                <motion.div
                  className="d-flex flex-wrap gap-3 align-items-center justify-content-center text-center w-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={contactus.userAppLink}
                    className="btn btn-lg px-5 py-3 d-inline-flex align-items-center  gap-2"
                    style={{
                      backgroundColor: colors.secondary.main,
                      color: colors.text.inverse,
                      border: 'none',
                      borderRadius: borderRadius.xl,
                      fontWeight: 600,
                      boxShadow: shadows.lg,
                      transition: 'all 0.3s ease',
                    }}
                    whileHover={{ scale: 1.05, boxShadow: shadows.xl }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon name="user-group" size={20} color={colors.text.inverse} />
                    User App
                  </motion.a>

                  <motion.a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={contactus.driverAppLink}
                    className="btn btn-lg px-5 py-3 d-inline-flex align-items-center gap-2"
                    style={{
                      backgroundColor: colors.secondary.main,
                      color: colors.text.inverse,
                      border: `2px solid ${colors.secondary.gold}`,
                      borderRadius: borderRadius.xl,
                      fontWeight: 600,
                      transition: 'all 0.3s ease',
                    }}
                    whileHover={{
                      scale: 1.05,
                      // backgroundColor: 'rgba(255, 215, 0, 0.1)',
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon name="car" size={20} />
                    Driver App
                  </motion.a>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

export default About;

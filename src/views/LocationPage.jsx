"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Head from "next/head";
import { useParams, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "../components/Icon";
import IPhoneMockup from "../components/IPhoneMockup";
import { HeroRoadAnimation } from "../components/RoadCarAnimation";
import { BASE_URL, getLocationById } from "../config/api";
import { slideInFromLeft, slideInFromRight } from "../utils/animations";
import { colors, borderRadius, shadows } from "../styles/designSystem";
import "../styles/LocationPage.css";

function LocationPage({ type: propType, slugOverride }) {
  const params = useParams();
  const urlSlug = params?.slug;
  const searchParams = useSearchParams();

  const slug = slugOverride || urlSlug;
  const stateLocationId = searchParams.get("id");

  // Determine location type
  const type = propType;

  const [homeData, setHomeData] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [heroExpanded, setHeroExpanded] = useState(false);
  const [showUserAppStores, setShowUserAppStores] = useState(false);
  const [canonicalUrl, setCanonicalUrl] = useState('');

  // Fetch all location page data using only one API
  useEffect(() => {
    let isMounted = true;

    const fetchLocationDetails = async () => {
      try {
        setLoading(true);

        // Call only one API
        const response = await getLocationById(stateLocationId || slug);

        if (!isMounted) return;

        if (response?.success) {
          // Assign district details
          setLocation(response.districts || null);

          // Assign homepage and contact details
          setHomeData({
            homepage: response.homepage || null,
            contactus: response.contactus || null,
          });
        } else {
          setLocation(null);
          setHomeData(null);
        }
      } catch (error) {
        console.error("Error fetching location details:", error);

        if (isMounted) {
          setLocation(null);
          setHomeData(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchLocationDetails();

    return () => {
      isMounted = false;
    };
  }, [type, slug, stateLocationId]);

  // Update SEO Meta Details and Canonical URL
  useEffect(() => {
    if (location) {
      document.title = location.metaTitle || location.name || "";

      const metaDesc = document.querySelector('meta[name="description"]');

      if (metaDesc) {
        metaDesc.setAttribute(
          "content",
          location.metaDescription || location.name || "",
        );
      }

      const metaKeywords = document.querySelector('meta[name="keywords"]');

      if (metaKeywords) {
        metaKeywords.setAttribute(
          "content",
          location.metaKeyWords || location.name || "",
        );
      }

      // Set canonical URL
      const baseUrl = "https://www.gkcabs.com";
      let url = baseUrl;

      if (slug) {
        // For slug-based pages like /telangana, /hyderabad-cabs, etc.
        url = `${baseUrl}/${slug}`;
      } else if (location.slug) {
        // Fallback to location slug if available
        url = `${baseUrl}/${location.slug}`;
      }

      setCanonicalUrl(url);

      // Update or create canonical link tag
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.rel = 'canonical';
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.href = url;
    }
  }, [location, slug]);

  // Initialize Swiper sliders
  useEffect(() => {
    if (homeData?.homepage) {
      const timer = setTimeout(() => {
        const heroSwiperConfig = {
          direction: "vertical",
          slidesPerView: 1,
          loop: true,
          speed: 800,
          autoplay: {
            delay: 2200,
            disableOnInteraction: false,
          },
          lazy: true,
        };

        if (document.querySelector("#heroUserSlider")) {
          new window.Swiper("#heroUserSlider", heroSwiperConfig);
        }

        if (document.querySelector("#heroDriverSlider")) {
          new window.Swiper("#heroDriverSlider", heroSwiperConfig);
        }
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [homeData]);

  // Loading
  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "300px" }}
      >
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  // Location not found
  // if (!location) {
  //   return (
  //     <div className="container text-center mt-5">
  //       <h2>Location not found</h2>

  //       <Link
  //         to="/"
  //         className="btn theme-btn mt-3"
  //       >
  //         Back to Home
  //       </Link>
  //     </div>
  //   );
  // }

  const { homepage, contactus } = homeData || {};
  const imageBaseUrl = BASE_URL;

  const locationData = Array.isArray(location) ? location[0] : location;
  const descriptionHtml = locationData?.description || "";

  return (
    <div className="location-page overflow-hidden">
      {/* ── Hero Section (Matching Home Hero) ── */}
      <section
        className="hero-section position-relative overflow-hidden d-flex flex-column justify-content-between"
        id="home"
        style={{
          background:
            "linear-gradient(135deg, #1e3a6e 0%, #274b8f 55%, #1d3566 100%)",
          minHeight: "calc(100vh - 58px)",
          paddingTop: "24px",
          paddingBottom: "0px",
        }}
      >
        <div
          className="container position-relative my-auto"
          style={{ zIndex: 3 }}
        >
          <div className="row align-items-center g-5">
            {/* Left Content */}
            <div className="col-xl-6 col-lg-6">
              <motion.div
                className="hero-content"
                initial="initial"
                animate="animate"
                variants={slideInFromLeft}
              >
                <span
                  className="badge px-3 py-2 mb-3 d-inline-block"
                  style={{
                    backgroundColor: colors.accent.gold,
                    color: colors.primary.main,
                    borderRadius: borderRadius["2xl"],
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    letterSpacing: "0.5px",
                  }}
                >
                  {homepage?.mainName}
                </span>

                <h1
                  className="fw-bold mb-3"
                  style={{
                    color: colors.text.inverse,
                    fontSize: "clamp(1.85rem, 4.2vw, 3rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                  }}
                >
                  <span style={{ color: colors.accent.gold }}>
                    {homepage?.heroSubTitle}
                  </span>{" "}
                  {homepage?.subTitle}
                </h1>

                {homepage?.mainDecription && (
                  <div className="mb-4 position-relative">
                    <div
                      style={{
                        color: "rgba(255,255,255,0.88)",
                        fontSize: "0.92rem",
                        lineHeight: 1.55,
                        maxHeight: heroExpanded ? "none" : "84px",
                        overflow: heroExpanded ? "visible" : "hidden",
                        position: "relative",
                      }}
                      dangerouslySetInnerHTML={{
                        __html: homepage.mainDecription,
                      }}
                    />
                    {!heroExpanded && (
                      <div
                        style={{
                          position: "absolute",
                          bottom: "34px",
                          left: 0,
                          right: 0,
                          height: "34px",
                          background:
                            "linear-gradient(180deg, transparent 0%, rgba(32, 62, 118, 0.95) 100%)",
                          pointerEvents: "none",
                        }}
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setHeroExpanded((prev) => !prev)}
                      className="btn btn-sm mt-2 px-3 py-1 position-relative"
                      style={{
                        zIndex: 5,
                        backgroundColor: "rgba(255, 215, 0, 0.16)",
                        color: colors.accent.gold,
                        border: `1px solid rgba(255, 215, 0, 0.5)`,
                        borderRadius: "999px",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {heroExpanded ? "View Less ▲" : "View More ▼"}
                    </button>
                  </div>
                )}

                {/* App Links */}
                {contactus && (
                  <div className="d-flex flex-wrap gap-3 align-items-center">
                    <motion.button
                      type="button"
                      onClick={() => setShowUserAppStores(true)}
                      className="btn btn-lg px-4 py-3 d-inline-flex align-items-center gap-2"
                      style={{
                        backgroundColor: colors.accent.gold,
                        color: colors.primary.main,
                        border: "none",
                        borderRadius: borderRadius.xl,
                        fontWeight: 600,
                        boxShadow: shadows.lg,
                        cursor: "pointer",
                      }}
                      whileHover={{ scale: 1.05, boxShadow: shadows.xl }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon
                        name="user-group"
                        size={20}
                        color={colors.primary.main}
                      />
                      User App
                    </motion.button>

                    {contactus.driverAppLink && (
                      <motion.a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={contactus.driverAppLink}
                        className="btn btn-sm px-4 py-3 d-inline-flex align-items-center gap-2"
                        style={{
                          backgroundColor: "transparent",
                          color: colors.text.inverse,
                          border: `2px solid ${colors.accent.gold}`,
                          borderRadius: borderRadius.xl,
                          fontWeight: 600,
                        }}
                        whileHover={{
                          scale: 1.05,
                          backgroundColor: "rgba(255, 215, 0, 0.1)",
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon name="car" size={20} />
                        Driver App
                      </motion.a>
                    )}
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Content - App Screenshots inside iPhones */}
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
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -35%)",
                    width: "280px",
                    height: "280px",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle, rgba(255, 215, 0, 0.32) 0%, transparent 70%)",
                    filter: "blur(12px)",
                    pointerEvents: "none",
                    zIndex: 0,
                  }}
                />

                {/* User App iPhone */}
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
                      style={{
                        width: "100%",
                        height: "100%",
                        backgroundColor: "#ffffff",
                      }}
                    >
                      <div className="swiper-wrapper">
                        {homepage?.userAppImages?.map((img, i) => (
                          <div
                            className="swiper-slide"
                            key={i}
                            style={{ height: "100%" }}
                          >
                            <img
                              src={`${imageBaseUrl}${img}`}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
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
                      backgroundColor: "rgba(11, 21, 48, 0.85)",
                      color: "#ffffff",
                      borderRadius: "999px",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      border: "1px solid rgba(255,255,255,0.18)",
                    }}
                  >
                    User App
                  </span>
                </motion.div>

                {/* Driver App iPhone */}
                <motion.div
                  className="d-flex flex-column align-items-center position-relative"
                  style={{ zIndex: 1, marginTop: "24px" }}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <IPhoneMockup width={220} height={430}>
                    <div
                      className="screen-slider swiper"
                      id="heroDriverSlider"
                      style={{
                        width: "100%",
                        height: "100%",
                        backgroundColor: "#ffffff",
                      }}
                    >
                      <div className="swiper-wrapper">
                        {homepage?.driverAppImages?.map((img, i) => (
                          <div
                            className="swiper-slide"
                            key={i}
                            style={{ height: "100%" }}
                          >
                            <img
                              src={`${imageBaseUrl}${img}`}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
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
                      backgroundColor: "rgba(11, 21, 48, 0.85)",
                      color: colors.accent.gold,
                      borderRadius: "999px",
                      fontSize: "0.78rem",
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
            top: "-10%",
            right: "-5%",
            width: "500px",
            height: "500px",
            background: `radial-gradient(circle, ${colors.accent.gold}20 0%, transparent 70%)`,
            borderRadius: "50%",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
        <div
          className="position-absolute"
          style={{
            bottom: "-15%",
            left: "-10%",
            width: "600px",
            height: "600px",
            background: `radial-gradient(circle, ${colors.secondary.light}30 0%, transparent 70%)`,
            borderRadius: "50%",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        <HeroRoadAnimation />
      </section>

      {/* Location content — main content left, aside right */}
      <section className="location-body">
        <div className="location-shell">
          <motion.div
            className="location-main"
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            {descriptionHtml ? (
              <article className="location-article">
                <div
                  className="location-rich"
                  dangerouslySetInnerHTML={{ __html: descriptionHtml }}
                />
              </article>
            ) : (
              <div className="location-empty">
                <Icon name="location" size={40} color="#e3c629" />
                <h3>Details coming soon</h3>
                <p>
                  Cab services are available here. Check back shortly or book a
                  ride with GK Cabs now.
                </p>
                <Link href="/contact" className="location-btn-primary">
                  Contact Us
                </Link>
              </div>
            )}
          </motion.div>

          <aside className="location-aside">
            <motion.div
              className="location-aside-panel"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <span className="location-kicker">Service area</span>

              <h2 className="location-aside-title">
                {locationData?.name ||
                  locationData?.metaTitle ||
                  "Cab Service Area"}
              </h2>

              {locationData?.locationType && (
                <p className="location-aside-meta">
                  <Icon name="location" size={16} color="#e3c629" />
                  <span>{locationData.locationType}</span>
                </p>
              )}

              <div className="location-aside-actions">
                <Link href="/contact" className="location-btn-primary">
                  Book a Ride
                </Link>

                <button
                  type="button"
                  className="location-btn-ghost"
                  onClick={() => setShowUserAppStores(true)}
                >
                  Get User App
                </button>
              </div>
            </motion.div>
          </aside>
        </div>
      </section>

      {/* User App store chooser — Android + iOS (same as Home) */}
      <AnimatePresence>
        {showUserAppStores && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowUserAppStores(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              backgroundColor: "rgba(11, 21, 48, 0.72)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.25rem",
              backdropFilter: "blur(6px)",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "420px",
                backgroundColor: "#fff",
                borderRadius: "24px",
                padding: "1.75rem 1.5rem 1.5rem",
                boxShadow: "0 24px 60px rgba(15, 31, 85, 0.35)",
                position: "relative",
              }}
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setShowUserAppStores(false)}
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "14px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "none",
                  backgroundColor: "rgba(15, 31, 85, 0.08)",
                  color: "#0e1a3d",
                  fontSize: "1.25rem",
                  cursor: "pointer",
                  lineHeight: 1,
                }}
              >
                ×
              </button>

              <h3
                style={{
                  margin: "0 0 0.35rem",
                  fontSize: "1.35rem",
                  fontWeight: 800,
                  color: "#0e1a3d",
                  textAlign: "center",
                }}
              >
                Get the User App
              </h3>
              <p
                style={{
                  margin: "0 0 1.35rem",
                  color: "#5a6483",
                  fontSize: "0.95rem",
                  textAlign: "center",
                }}
              >
                Choose your platform to download
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  alignItems: "center",
                }}
              >
                <a
                  href={
                    contactus?.userAppLink ||
                    "https://play.google.com/store/apps/details?id=com.gkcabs.user"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowUserAppStores(false)}
                  style={{ display: "block", width: "100%", maxWidth: "240px" }}
                >
                  <img
                    src="/assets/images/Playstore-mb.jpg"
                    alt="Get it on Google Play"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                      borderRadius: "10px",
                      border: "1px solid #e4e8f2",
                    }}
                  />
                </a>

                <a
                  href={
                    contactus?.iosAppLink ||
                    contactus?.userIosAppLink ||
                    contactus?.appleAppLink ||
                    "https://apps.apple.com/in/search?term=GK%20Cabs"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowUserAppStores(false)}
                  style={{ display: "block", width: "100%", maxWidth: "240px" }}
                >
                  <img
                    src="/assets/images/ios-playstore.jpg"
                    alt="Download on the App Store"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                      borderRadius: "10px",
                      border: "1px solid #e4e8f2",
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

export default LocationPage;

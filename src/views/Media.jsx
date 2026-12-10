'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../components/Icon';
import { API_ENDPOINTS, BASE_URL } from '../config/api';
import { colors, borderRadius, shadows } from '../styles/designSystem';
import '../styles/Media.css';

const Media = () => {
  const [galleryImages, setGalleryImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const selectedIndex = galleryImages.findIndex(
    (image) => image.id === selectedImage?.id
  );

  const showPreviousImage = () => {
    setSelectedImage((current) => {
      if (!current || galleryImages.length <= 1) return current;

      const currentIndex = galleryImages.findIndex(
        (image) => image.id === current.id
      );

      const previousIndex =
        (currentIndex - 1 + galleryImages.length) % galleryImages.length;

      return galleryImages[previousIndex];
    });
  };

  const showNextImage = () => {
    setSelectedImage((current) => {
      if (!current || galleryImages.length <= 1) return current;

      const currentIndex = galleryImages.findIndex(
        (image) => image.id === current.id
      );

      const nextIndex = (currentIndex + 1) % galleryImages.length;

      return galleryImages[nextIndex];
    });
  };

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.GALLERY, { method: 'POST' });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (data.success) {
          const activeImages = data.gallerys
            .filter((item) => item.status === 'active')
            .map((item) => ({
              id: item._id,
              src: `${BASE_URL}${item.image}`,
              title: item.title || 'Untitled',
            }));
          setGalleryImages(activeImages);
        } else {
          throw new Error(data.message || 'Failed to fetch gallery');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        showPreviousImage();
      } else if (event.key === 'ArrowRight') {
        showNextImage();
      } else if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage, galleryImages]);

  const renderGallery = () => {
    if (loading) {
      return (
        <div className="d-flex justify-content-center align-items-center py-5" style={{ minHeight: '260px' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="alert alert-danger text-center" role="alert">
          {error}
        </div>
      );
    }

    if (galleryImages.length === 0) {
      return (
        <div className="text-center py-5 text-muted">
          <p>No gallery images available.</p>
        </div>
      );
    }

    return (
      <div className="row g-4">
        {galleryImages.map((image, idx) => (
          <div key={image.id} className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
            <motion.div
              className="position-relative h-100"
              style={{
                borderRadius: borderRadius['2xl'],
                overflow: 'hidden',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                boxShadow: shadows.md,
                cursor: 'pointer',
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.4) }}
              whileHover={{ y: -8, boxShadow: shadows.xl, borderColor: colors.accent.gold }}
              onClick={() => setSelectedImage(image)}
            >
              <div
                className="position-relative overflow-hidden"
                style={{ aspectRatio: '4 / 3', backgroundColor: '#f1f5f9' }}
              >
                <motion.img
                  src={image.src}
                  alt={image.title}
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', display: 'block' }}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  loading="lazy"
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 45%, rgba(15, 23, 42, 0.78) 100%)',
                    pointerEvents: 'none',
                  }}
                />
                {/* <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: colors.accent.gold,
                    color: '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '1.15rem',
                    boxShadow: shadows.md,
                  }}
                >
                  +
                </span> */}
              </div>

              <div className="p-3 d-flex align-items-center justify-content-between gap-2">
                <h5
                  className="mb-0 fw-semibold text-truncate"
                  style={{ color: '#0f172a', fontSize: '1rem' }}
                  title={image.title}
                >
                  {image.title}
                </h5>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: '#1e3a6e',
                    backgroundColor: `${colors.accent.gold}25`,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    flexShrink: 0,
                  }}
                >
                  View
                </span>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="media-page" style={{ backgroundColor: colors.background.secondary, minHeight: '70vh' }}>
      {/* Header Section */}
      <section
        className="position-relative overflow-hidden py-5 text-center"
        style={{
          background: 'linear-gradient(135deg, #1e3a6e 0%, #274b8f 55%, #1d3566 100%)',
        }}
      >
        <div
          className="position-absolute"
          style={{
            top: '-30%',
            right: '-10%',
            width: '400px',
            height: '400px',
            background: `radial-gradient(circle, ${colors.accent.gold}20 0%, transparent 70%)`,
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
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
              letterSpacing: '0.4px',
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Media &amp; Moments
          </motion.span> */}
          <motion.h1
            className="fw-bold text-white mb-3"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            Our Media Gallery
          </motion.h1>
          <motion.p
            className="mx-auto mb-0"
            style={{ color: 'rgba(255, 255, 255, 0.85)', maxWidth: '600px', fontSize: '1.05rem' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            Experience the world of GK Cabs — fleet highlights, events, and memorable journeys.
          </motion.p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-5">
        <div className="container py-2">{renderGallery()}</div>
      </section>

      {/* Animated Lightbox / Modal */}
      {/* <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(6px)',
              zIndex: 1050,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: borderRadius['2xl'],
                overflow: 'hidden',
                maxWidth: '820px',
                width: '100%',
                boxShadow: shadows['2xl'],
                border: `2px solid ${colors.accent.gold}`,
              }}
            >
              <div
                className="d-flex align-items-center justify-content-between px-4 py-3"
                style={{ backgroundColor: '#1e3a6e', color: '#ffffff' }}
              >
                <h5 className="mb-0 fw-bold text-white">{selectedImage.title}</h5>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close modal"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    border: `1px solid ${colors.accent.gold}`,
                    backgroundColor: 'rgba(255, 215, 0, 0.15)',
                    color: colors.accent.gold,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <Icon name="x-mark" size={18} color={colors.accent.gold} />
                </button>
              </div>
              <div style={{ backgroundColor: '#0f172a', maxHeight: '72vh', overflow: 'hidden' }}>
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  style={{
                    width: '100%',
                    maxHeight: '72vh',
                    objectFit: 'contain',
                    display: 'block',
                    margin: '0 auto',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence> */}

      {/* Animated Lightbox / Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.90)',
              backdropFilter: 'blur(6px)',
              zIndex: 1050,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: borderRadius['2xl'],
                overflow: 'hidden',
                maxWidth: '900px',
                width: '100%',
                position: 'relative',
                boxShadow: shadows['2xl'],
                border: `2px solid ${colors.accent.gold}`,
              }}
            >
              {/* Modal Header */}
              <div
                className="d-flex align-items-center justify-content-between px-4 py-3"
                style={{
                  backgroundColor: '#1e3a6e',
                  color: '#ffffff',
                }}
              >
                <div>
                  <h5 className="mb-0 fw-bold text-white">
                    {selectedImage.title}
                  </h5>
                  <small style={{ color: '#dbeafe' }}>
                    {selectedIndex + 1} / {galleryImages.length}
                  </small>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close modal"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: `1px solid ${colors.accent.gold}`,
                    backgroundColor: 'rgba(255, 215, 0, 0.15)',
                    color: colors.accent.gold,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <Icon name="x-mark" size={18} color={colors.accent.gold} />
                </button>
              </div>

              {/* Image Viewer */}
              <div
                style={{
                  backgroundColor: '#0f172a',
                  height: 'min(72vh, 650px)',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage.id}
                    src={selectedImage.src}
                    alt={selectedImage.title}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                    }}
                  />
                </AnimatePresence>

                {/* Previous Button */}
                {galleryImages.length > 1 && (
                  <button
                    type="button"
                    onClick={showPreviousImage}
                    aria-label="Previous image"
                    style={{
                      position: 'absolute',
                      left: '18px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      border: '1px solid rgba(255,255,255,0.3)',
                      backgroundColor: 'rgba(15,23,42,0.75)',
                      color: '#ffffff',
                      fontSize: '28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 5,
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = colors.accent.gold;
                      e.currentTarget.style.color = '#0f172a';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(15,23,42,0.75)';
                      e.currentTarget.style.color = '#ffffff';
                    }}
                  >
                    &#8249;
                  </button>
                )}

                {/* Next Button */}
                {galleryImages.length > 1 && (
                  <button
                    type="button"
                    onClick={showNextImage}
                    aria-label="Next image"
                    style={{
                      position: 'absolute',
                      right: '18px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      border: '1px solid rgba(255,255,255,0.3)',
                      backgroundColor: 'rgba(15,23,42,0.75)',
                      color: '#ffffff',
                      fontSize: '28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 5,
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = colors.accent.gold;
                      e.currentTarget.style.color = '#0f172a';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(15,23,42,0.75)';
                      e.currentTarget.style.color = '#ffffff';
                    }}
                  >
                    &#8250;
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Media;

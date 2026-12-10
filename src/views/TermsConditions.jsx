'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getHomeScreenData } from '../config/api';
import { staggerContainer, staggerItem } from '../utils/animations';

function TermsConditions() {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getHomeScreenData();
        if (data && data.success) {
          setPageData({
            policies: data.policies,
            homepageImage: data.homepage?.mainImage || data.homepage?.bannerImage
          });
        } else {
          throw new Error(data?.message || 'Failed to load policy data');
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
    if (pageData) {
      document.title = "Terms & Conditions - Gk Cabs";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', "Read the Terms & Conditions of Gk Cabs to understand the rules and guidelines for using our taxi services.");
      }
    }
  }, [pageData]);

  const policyText = pageData?.policies?.termsAndCondition || '';
  const policyHtml = policyText.replace(/\n/g, '<br>');

  return (
    <>
      {loading && (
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
      )}

      {error && (
        <motion.div 
          className="alert alert-danger m-4" 
          role="alert"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Error: {error}
        </motion.div>
      )}

      {!loading && !error && (
        <>
          {/* Hero Section */}
          <motion.section
            className="contact-hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="container"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <motion.h1 
                className="text-white display-4 fw-bold mb-0"
                variants={staggerItem}
              >
                Terms &amp; Conditions - GKCABS
              </motion.h1>
              <motion.nav 
                className="breadcrumb-navbar" 
                aria-label="breadcrumb"
                variants={staggerItem}
              >
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href="/">Home</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Terms &amp; Conditions
                  </li>
                </ul>
              </motion.nav>
            </motion.div>
          </motion.section>

          {/* Policy Content */}
          <motion.section 
            className="section-b-space section-t-space content-section"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="container">
              <motion.div
                className="policy-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                dangerouslySetInnerHTML={{ __html: policyHtml }}
              />
            </div>
          </motion.section>
        </>
      )}
    </>
  );
}

export default TermsConditions;
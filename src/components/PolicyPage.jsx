'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getHomeScreenData } from '../config/api';
import { formatPolicyHtml } from '../utils/formatPolicyHtml';
import { staggerContainer, staggerItem } from '../utils/animations';
import '../styles/Policy.css';

const POLICY_LINKS = [
  { href: '/terms-conditions', label: 'Terms & Conditions', key: 'termsAndCondition' },
  { href: '/privacy-policy', label: 'Privacy Policy', key: 'privacyPolicy' },
  { href: '/refund-policy', label: 'Refund Policy', key: 'refundPolicy' },
];

function PolicyPage({
  title,
  accent,
  breadcrumbLabel,
  documentTitle,
  metaDescription,
  policyKey,
}) {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getHomeScreenData();
        if (data && data.success) {
          setPageData({ policies: data.policies });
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
    if (!pageData) return;
    document.title = documentTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && metaDescription) {
      metaDesc.setAttribute('content', metaDescription);
    }
  }, [pageData, documentTitle, metaDescription]);

  const policyHtml = formatPolicyHtml(pageData?.policies?.[policyKey] || '');

  if (loading) {
    return (
      <div className="policy-page policy-loading">
        <div>
          <div className="spinner-border mb-3" role="status" style={{ color: '#e3c629' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mb-0">Loading policy...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="policy-page policy-error">
        <p className="text-danger mb-0">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="policy-page">
      <motion.section
        className="policy-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className="container"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* <motion.span className="policy-hero-chip" variants={staggerItem}>
            Legal
          </motion.span> */}
          <motion.h1 variants={staggerItem}>
            {title}
            {accent ? (
              <>
                {' '}
                – <span>{accent}</span>
              </>
            ) : null}
          </motion.h1>
          <motion.nav aria-label="breadcrumb" variants={staggerItem}>
            <ol className="policy-breadcrumb">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li className="sep" aria-hidden="true">
                /
              </li>
              <li className="current" aria-current="page">
                {breadcrumbLabel}
              </li>
            </ol>
          </motion.nav>
        </motion.div>
      </motion.section>

      <section className="policy-body">
        <div className="container">
          <div className="policy-layout">
            <motion.article
              className="policy-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              {policyHtml ? (
                <div
                  className="policy-content"
                  dangerouslySetInnerHTML={{ __html: policyHtml }}
                />
              ) : (
                <p className="policy-empty">Policy content is currently unavailable.</p>
              )}
            </motion.article>

            <aside className="policy-aside">
              <div className="policy-aside-card">
                <h3>Related policies</h3>
                <ul className="policy-aside-links">
                  {POLICY_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={link.key === policyKey ? 'active' : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PolicyPage;

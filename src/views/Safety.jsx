'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../components/Icon';
import '../styles/Safety.css';
import { API_ENDPOINTS, BASE_URL } from '../config/api';
import { fadeUp, staggerContainer, staggerItem, fadeIn } from '../utils/animations';

const Safety = () => {
  const [activeTab, setActiveTab] = useState('overviews');
  const [showMoreWayForward, setShowMoreWayForward] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.SAFETY_DATA, {
          method: 'POST',
        });
        if (!response.ok) throw new Error('Network error');
        const json = await response.json();
        if (json.success) {
          setData(json);
        } else {
          throw new Error('API returned success: false');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getImageUrl = (path) => {
    if (!path || typeof path !== 'string' || path.trim() === '') return null;
    return path.startsWith('http') ? path : `${BASE_URL}${path}`;
  };

  const overviewData = data?.overviews?.[0] || {};
  const riderData = data?.riderwebs?.[0] || {};
  const driverData = data?.driverwebs?.[0] || {};
  const safetyFeatures = data?.safetyfeatures || [];
  const verificationData = data?.verifications?.[0] || {};
  const measuresData = data?.measures || {};
  const safetyChecks = data?.safetychecks || [];

  const wayForwardMain = safetyChecks.find((item) =>
    item.title?.toLowerCase().includes('way forward')
  );
  const wayForwardCards = safetyChecks.filter((item) => item.title !== wayForwardMain?.title);

  const tabs = [
    { id: 'overviews', label: 'Overviews' },
    { id: 'riders', label: 'Riders' },
    { id: 'drivers', label: 'Drivers' },
  ];

  if (loading) {
    return (
      <div className="safety-page safety-loading">
        <div>
          <div className="spinner-border mb-3" role="status" style={{ color: '#e3c629' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mb-0">Loading safety information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="safety-page safety-error">
        <p className="text-danger mb-0">Failed to load safety data. {error}</p>
      </div>
    );
  }

  const renderMeasuresSection = () => {
    const {
      title1,
      title2,
      title3,
      title4,
      description1,
      description2,
      description3,
      image1,
      image2,
      image3,
      image4,
    } = measuresData;

    const measures = [
      { title: title2, desc: description1, image: image2, fallbackIcon: 'wallet-money' },
      { title: title3, desc: description2, image: image3, fallbackIcon: 'phone' },
      { title: title4, desc: description3, image: image4, fallbackIcon: 'star' },
    ];

    return (
      <motion.section className="safety-panel" {...fadeUp}>
        <div className="row g-4 align-items-start">
          <div className="col-lg-4">
            <div className="safety-panel-icon">
              {image1 ? (
                <img src={getImageUrl(image1)} alt="" />
              ) : (
                <Icon name="shield-tick" size={28} color="#0e1a3d" />
              )}  
            </div>
            <h2>{title1 || 'Safety Measures'}</h2>
          </div>
          <div className="col-lg-8">
            <motion.div
              className="safety-measure-grid"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
            >
              {measures.map((m) => (
                <motion.div className="safety-measure" key={m.title || m.fallbackIcon} variants={staggerItem}>
                  <div className="icon">
                    {m.image ? (
                      <img src={getImageUrl(m.image)} alt={m.title || ''} />
                    ) : (
                      <Icon name={m.fallbackIcon} size={26} color="#0e1a3d" />
                    )}
                  </div>
                  <h4>{m.title}</h4>
                  <p>{m.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>
    );
  };

  const renderHero = ({ title, lead, collage, singleImage, reverse }) => (
    <section className="safety-hero">
      <div className="container">
        <motion.div
          className={`row align-items-center g-4 ${reverse ? 'flex-lg-row-reverse' : ''}`}
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <div className="col-lg-6">
            <motion.div variants={staggerItem}>
              <span className="safety-chip">Safety First</span>
              <h1>
                <span>{title}</span>
              </h1>
              <p className="safety-hero-lead">{lead}</p>
            </motion.div>
          </div>
          <div className="col-lg-6">
            <motion.div variants={staggerItem}>
              {collage ? (
                <div className="safety-collage">
                  <div className="collage-img main">
                    <img src={collage[0]} alt="" />
                  </div>
                  <div className="safety-collage-bottom">
                    <div className="collage-img sub-1">
                      <img src={collage[1]} alt="" />
                    </div>
                    <div className="collage-img sub-2">
                      <img src={collage[2]} alt="" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="safety-main-img">
                  <img src={singleImage} alt="" />
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );

  const overviewImages =
    overviewData.image?.length > 0
      ? overviewData.image.slice(0, 3).map((img) => getImageUrl(img)).filter(Boolean)
      : [
          '/assets/images/Media/Media-1.jpg',
          '/assets/images/Media/Media-2.jpg',
          '/assets/images/Media/Media-3.jpg',
        ];

  const renderOverviews = () => (
    <motion.div className="safety-tab-content" variants={fadeIn} initial="initial" animate="animate" exit="exit">
      {renderHero({
        title: overviewData.title || 'Safety for every ride.',
        lead:
          overviewData.description ||
          'At GK Cabs, the well-being of our riders and drivers comes first — tracked trips, verified partners, and support when you need it.',
        collage: overviewImages,
      })}

      <div className="safety-band">
        <div className="container">
          <div className="safety-section-title">
            <span className="eyebrow">Who we protect</span>
            <h2>Covers Our Riders & Drivers</h2>
            <p>Explore the safeguards built for everyone on the platform.</p>
          </div>

          <div className="safety-audience">
            <motion.article
              className="safety-audience-card"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <div className="card-image">
                <img
                  src={getImageUrl(riderData.image) || '/assets/images/Media/Media-4.jpg'}
                  alt={riderData.name || 'Riders'}
                />
              </div>
              <div className="card-body">
                <h3>{riderData.name || 'Riders'}</h3>
                <p>
                  {riderData.description ||
                    'Every ride is tracked by GK Cabs, with access to granular latitudinal and longitudinal data.'}
                </p>
                <button type="button" className="safety-link-btn" onClick={() => setActiveTab('riders')}>
                  Know More →
                </button>
              </div>
            </motion.article>

            <motion.article
              className="safety-audience-card"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <div className="card-image">
                <img
                  src={getImageUrl(driverData.image) || '/assets/images/Media/Media-5.jpg'}
                  alt={driverData.name || 'Drivers'}
                />
              </div>
              <div className="card-body">
                <h3>{driverData.name || 'Drivers'}</h3>
                <p>
                  {driverData.description ||
                    'From hiring to training to monitoring to ongoing checks, we take all necessary steps to ensure our drivers’ safety.'}
                </p>
                <button type="button" className="safety-link-btn" onClick={() => setActiveTab('drivers')}>
                  Know More →
                </button>
              </div>
            </motion.article>
          </div>

          {renderMeasuresSection()}
        </div>
      </div>
    </motion.div>
  );

  const renderRiders = () => {
    const verifyKeys =
      verificationData.keys?.length > 0
        ? verificationData.keys
        : [
            'Hiring Process',
            'Verification through third party vendor',
            'Driver Training Process',
            'Driver Monitoring Process',
            'Driver Retention Process',
          ];

    return (
      <motion.div className="safety-tab-content" variants={fadeIn} initial="initial" animate="animate" exit="exit">
        {renderHero({
          title: riderData.name || 'Safety of Our Riders',
          lead:
            riderData.description ||
            'By leveraging the latest safety technologies, we keep every rider journey protected from start to finish.',
          singleImage: getImageUrl(riderData.image) || '/assets/images/Media/Media-2.jpg',
          reverse: true,
        })}

        <div className="safety-band">
          <div className="container">
            <section className="safety-verify">
              <h2>
                {verificationData.title && verificationData.title !== 'text'
                  ? verificationData.title
                  : 'Four-Step Background Verification For Drivers'}
              </h2>
              <p className="safety-verify-lead">
                {verificationData.description && verificationData.description !== 'test'
                  ? verificationData.description
                  : 'In line with our Safety First philosophy, we run a stringent background verification for every driver on our platform.'}
              </p>
              <div className="safety-verify-layout">
                <div className="safety-verify-img">
                  <img
                    src={
                      getImageUrl(verificationData.image) ||
                      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80'
                    }
                    alt="Verification"
                  />
                </div>
                <motion.div
                  className="safety-verify-list"
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  {verifyKeys.map((item, index) => (
                    <motion.div className="safety-verify-item" key={item} variants={staggerItem}>
                      <div className="label">
                        <span className="num">{index + 1}</span>
                        <span>{item}</span>
                      </div>
                      <Icon name="chevron-up" size={16} className="rotate-180" />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </section>

            {safetyFeatures.length > 0 && (
              <motion.section className="safety-panel" {...fadeUp}>
                <h2>App Safety Features</h2>
                <p className="panel-sub">Tools in the GK Cabs app that keep every trip accountable and safer.</p>
                <motion.div
                  className="safety-feature-grid"
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  {safetyFeatures.map((feature) => (
                    <motion.div className="safety-feature" key={feature.name} variants={staggerItem}>
                      <div className="icon">
                        {feature.image ? (
                          <img src={getImageUrl(feature.image)} alt={feature.name} />
                        ) : (
                          <Icon name="shield-tick" size={28} color="#0e1a3d" />
                        )}
                      </div>
                      <h4>{feature.name}</h4>
                      <p>{feature.description}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.section>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  const renderDrivers = () => (
    <motion.div className="safety-tab-content" variants={fadeIn} initial="initial" animate="animate" exit="exit">
      {renderHero({
        title: driverData.name || 'Safety of Drivers',
        lead:
          driverData.description ||
          'All rides are insured. Accidental coverage and medical benefits covered up to Rs 5 Lakh for drivers & family.',
        singleImage: getImageUrl(driverData.image) || '/assets/images/Media/Media-4.jpg',
      })}

      <div className="safety-band">
        <div className="container">{renderMeasuresSection()}</div>
      </div>
    </motion.div>
  );

  return (
    <div className="safety-page">
      <nav className="safety-nav" aria-label="Safety sections">
        <div className="container">
          <div className="safety-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`safety-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {activeTab === 'overviews' && (
          <div key="overviews">{renderOverviews()}</div>
        )}
        {activeTab === 'riders' && <div key="riders">{renderRiders()}</div>}
        {activeTab === 'drivers' && <div key="drivers">{renderDrivers()}</div>}
      </AnimatePresence>

      <div className="safety-band" style={{ paddingTop: 0 }}>
        <div className="container">
          <motion.section className="safety-forward" {...fadeUp}>
            <h2>{wayForwardMain?.title || 'Way forward on Safety'}</h2>
            <p>
              {wayForwardMain?.description ||
                'To further substantiate our commitment to Safety First towards riders & drivers, we will be incorporating new features on our platform very soon.'}
            </p>

            {!showMoreWayForward && (
              <button type="button" className="safety-link-btn" onClick={() => setShowMoreWayForward(true)}>
                Know More ↓
              </button>
            )}

            <AnimatePresence>
              {showMoreWayForward && (
                <motion.div
                  className="safety-forward-grid"
                  variants={staggerContainer}
                  initial="initial"
                  animate="animate"
                  exit={{ opacity: 0, y: -12 }}
                >
                  {wayForwardCards.map((card) => (
                    <motion.div className="safety-forward-card" key={card.title} variants={staggerItem}>
                      <div className="icon">
                        {card.image ? (
                          <img src={getImageUrl(card.image)} alt={card.title} />
                        ) : (
                          <Icon name="shield-tick" size={26} color="#e3c629" />
                        )}
                      </div>
                      <div>
                        <h4>{card.title}</h4>
                        <p>{card.description}</p>
                      </div>
                    </motion.div>
                  ))}
                  <div style={{ gridColumn: '1 / -1' }}>
                    <button type="button" className="safety-link-btn" onClick={() => setShowMoreWayForward(false)}>
                      Show Less ↑
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default Safety;

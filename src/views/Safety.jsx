'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../components/Icon';
import '../styles/Safety.css';
import { API_ENDPOINTS, BASE_URL } from '../config/api';
import { pageTransition, fadeUp, staggerContainer, staggerItem, fadeIn } from '../utils/animations';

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

    // Data extractors with fallbacks
    const overviewData = data?.overviews?.[0] || {};
    const riderData = data?.riderwebs?.[0] || {};
    const driverData = data?.driverwebs?.[0] || {};
    const safetyFeatures = data?.safetyfeatures || [];
    const verificationData = data?.verifications?.[0] || {};
    const measuresData = data?.measures || {};
    const safetyChecks = data?.safetychecks || [];

    const wayForwardMain = safetyChecks.find(item =>
        item.title?.toLowerCase().includes('way forward')
    );
    const wayForwardCards = safetyChecks.filter(
        item => item.title !== wayForwardMain?.title
    );

    const tabs = [
        { id: 'overviews', label: 'Overviews' },
        { id: 'riders', label: 'Riders' },
        { id: 'drivers', label: 'Drivers' },
    ];

    // Loading / Error states
    if (loading) {
        return (
            <motion.div
                className="safety-page pb-5 text-center py-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            >
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </motion.div>
        );
    }

    if (error) {
        return (
            <motion.div
                className="safety-page pb-5 text-center py-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <p className="text-danger">Failed to load safety data. {error}</p>
            </motion.div>
        );
    }

    // Sections

    const renderOverviews = () => (
        <motion.div
            className="safety-tab-content"
            variants={fadeIn}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <motion.div
                className="row align-items-center mb-5"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
            >
                <div className="col-lg-6">
                    <motion.h1
                        className="display-4 fw-bold mb-4"
                        variants={staggerItem}
                    >
                        {overviewData.title || 'Safety for every ride.'}
                    </motion.h1>
                    <motion.p
                        className="lead text-muted"
                        variants={staggerItem}
                    >
                        {overviewData.description ||
                            'At Gk Cabs, the well-being of our riders is above everything else...'}
                    </motion.p>
                </div>
                <div className="col-lg-6">
                    <motion.div
                        className="safety-collage"
                        variants={staggerItem}
                    >
                        {overviewData.image?.length > 0 ? (
                            <>
                                <motion.div
                                    className="collage-img main"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <img
                                        src={getImageUrl(overviewData.image[0])}
                                        alt="Safety main"
                                    />
                                </motion.div>
                                {overviewData.image[1] && (
                                    <motion.div
                                        className="collage-img sub-1"
                                        whileHover={{ scale: 1.05, zIndex: 10 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <img
                                            src={getImageUrl(overviewData.image[1])}
                                            alt="Safety sub 1"
                                        />
                                    </motion.div>
                                )}
                                {overviewData.image[2] && (
                                    <motion.div
                                        className="collage-img sub-2"
                                        whileHover={{ scale: 1.05, zIndex: 10 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <img
                                            src={getImageUrl(overviewData.image[2])}
                                            alt="Safety sub 2"
                                        />
                                    </motion.div>
                                )}
                            </>
                        ) : (
                            <>
                                <motion.div
                                    className="collage-img main"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <img src="/assets/images/Media/Media-1.jpg" alt="Safety" />
                                </motion.div>
                                <motion.div
                                    className="collage-img sub-1"
                                    whileHover={{ scale: 1.05, zIndex: 10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <img src="/assets/images/Media/Media-2.jpg" alt="Driver" />
                                </motion.div>
                                <motion.div
                                    className="collage-img sub-2"
                                    whileHover={{ scale: 1.05, zIndex: 10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <img src="/assets/images/Media/Media-3.jpg" alt="Support" />
                                </motion.div>
                            </>
                        )}
                    </motion.div>
                </div>
            </motion.div>

            <motion.div
                className="section-title text-center mb-5"
                {...fadeUp}
            >
                <h2 className="fw-bold">Covers Our Riders & Drivers</h2>
            </motion.div>

            <motion.div
                className="row g-4 mb-5"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.2 }}
            >
                {/* Rider Card */}
                <div className="col-md-6">
                    <motion.div
                        className="safety-card"
                        variants={staggerItem}
                        whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="card-image">
                            <img
                                src={
                                    getImageUrl(riderData.image) ||
                                    '/assets/images/Media/Media-4.jpg'
                                }
                                alt={riderData.name || 'Riders'}
                            />
                        </div>
                        <div className="card-body p-4">
                            <h3 className="fw-bold h4">
                                {riderData.name || 'Riders'}
                            </h3>
                            <p className="text-muted">
                                {riderData.description ||
                                    'Every ride is tracked by Gk Cabs, with access to granular latitudinal and longitudinal data.'}
                            </p>
                            <motion.button
                                className="btn p-0 text-decoration-none text-primary fw-bold"
                                onClick={() => setActiveTab('riders')}
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                            >
                                Know More →
                            </motion.button>
                        </div>
                    </motion.div>
                </div>

                {/* Driver Card */}
                <div className="col-md-6">
                    <motion.div
                        className="safety-card"
                        variants={staggerItem}
                        whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="card-image">
                            <img
                                src={
                                    getImageUrl(driverData.image) ||
                                    '/assets/images/Media/Media-5.jpg'
                                }
                                alt={driverData.name || 'Drivers'}
                            />
                        </div>
                        <div className="card-body p-4">
                            <h3 className="fw-bold h4">
                                {driverData.name || 'Drivers'}
                            </h3>
                            <p className="text-muted">
                                {driverData.description ||
                                    'From hiring to training to monitoring to ongoing checks, we take all necessary steps to ensure our drivers safety'}
                            </p>
                            <motion.button
                                className="btn p-0 text-decoration-none text-primary fw-bold"
                                onClick={() => setActiveTab('drivers')}
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                            >
                                Know More →
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {renderMeasuresSection()}
        </motion.div>
    );

    const renderRiders = () => (
        <motion.div
            className="safety-tab-content"
            variants={fadeIn}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <motion.div
                className="row align-items-center mb-5"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
            >
                <div className="col-lg-6 order-lg-2">
                    <motion.h1
                        className="display-4 fw-bold mb-4"
                        variants={staggerItem}
                    >
                        {riderData.name || 'Safety of Our Riders'}
                    </motion.h1>
                    <motion.p
                        className="lead text-muted"
                        variants={staggerItem}
                    >
                        {riderData.description ||
                            'By leveraging the latest safety technologies...'}
                    </motion.p>
                </div>
                <div className="col-lg-6 order-lg-1">
                    <motion.div
                        className="safety-main-img"
                        variants={staggerItem}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                    >
                        <img
                            src={
                                getImageUrl(riderData.image) ||
                                '/assets/images/Media/Media-2.jpg'
                            }
                            alt="Riders Safety"
                            className="rounded-4 shadow-lg w-100"
                        />
                    </motion.div>
                </div>
            </motion.div>

            <motion.div
                className="drivers-verification-section mb-5"
                {...fadeUp}
            >
                <h2 className="fw-bold mb-4 text-center">
                    {verificationData.title !== 'text'
                        ? verificationData.title
                        : 'Four-Step Background Verification For Drivers'}
                </h2>
                <div className="row align-items-center">
                    <div className="col-lg-5">
                        <motion.img
                            src={
                                getImageUrl(verificationData.image) ||
                                'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80'
                            }
                            alt="Verification"
                            className="img-fluid rounded-4 mb-4"
                            whileHover={{ scale: 1.03 }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                    <div className="col-lg-7">
                        <p className="text-muted mb-4">
                            {verificationData.description !== 'test'
                                ? verificationData.description
                                : 'In line with our Safety First philosophy, we have been conducting a stringent Four-step Background Verification of every drivers on our platform since'}
                        </p>
                        <motion.div
                            className="verification-list"
                            variants={staggerContainer}
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            {(verificationData.keys?.length
                                ? verificationData.keys
                                : [
                                    'Hiring Process',
                                    'Verification through third party vendor',
                                    'Driver Training Process',
                                    'Driver Monitoring Process',
                                    'Driver Retention Process',
                                ]
                            ).map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="verification-item d-flex justify-content-between align-items-center p-3 border-bottom"
                                    variants={staggerItem}
                                    whileHover={{ backgroundColor: '#fdfdce', x: 5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <span className="fw-semibold">{item}</span>
                                    <Icon name="chevron-up" size={16} className="rotate-180" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            <motion.div
                className="app-safety-features yellow-bg py-5 px-4 rounded-4 mb-5"
                {...fadeUp}
            >
                <h2 className="fw-bold mb-5 text-center">App Safety Features</h2>
                <motion.div
                    className="row g-4"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {safetyFeatures.map((feature, index) => (
                        <div key={index} className="col-md-4 mb-4">
                            <motion.div
                                className="feature-item"
                                variants={staggerItem}
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* <div className="feature-icon mb-3">
                                    {feature.image ? (
                                        <img
                                            src={getImageUrl(feature.image)}
                                            alt={feature.name}
                                            style={{ width: 40, height: 40, objectFit: 'contain' }}
                                        />
                                    ) : (
                                        <Icon name="shield-tick" size={40} color="black" />
                                    )}
                                </div> */}

                                <div
                                    className="feature-icon mb-3"
                                    style={{
                                        width: 65,
                                        height: 65,
                                        borderRadius: '14px',
                                        overflow: 'hidden',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        backgroundColor: '#fff',
                                    }}
                                >
                                    {feature.image ? (
                                        <img
                                            src={getImageUrl(feature.image)}
                                            alt={feature.name}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                borderRadius: '14px',
                                                display: 'block',
                                            }}
                                        />
                                    ) : (
                                        <Icon name="shield-tick" size={35} color="black" />
                                    )}
                                </div>

                                <h4 className="fw-bold h5">{feature.name}</h4>
                                <p className="small text-dark opacity-75">
                                    {feature.description}
                                </p>
                            </motion.div>
                        </div>
                    ))}
                </motion.div>
            </motion.div>
        </motion.div>
    );

    const renderDrivers = () => (
        <motion.div
            className="safety-tab-content"
            variants={fadeIn}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <motion.div
                className="row align-items-center mb-5"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
            >
                <div className="col-lg-6">
                    <motion.h1
                        className="display-4 fw-bold mb-4"
                        variants={staggerItem}
                    >
                        {driverData.name || 'Safety of Drivers'}
                    </motion.h1>
                    <motion.p
                        className="lead text-muted"
                        variants={staggerItem}
                    >
                        {driverData.description ||
                            'All rides are insured. Accidental coverage and medical benefits covered up to Rs 5 Lakh for drivers & family.'}
                    </motion.p>
                </div>
                <div className="col-lg-6">
                    <motion.div
                        className="safety-main-img"
                        variants={staggerItem}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                    >
                        <img
                            src={
                                getImageUrl(driverData.image) ||
                                'assets/images/Media/Media-4.jpg'
                            }
                            alt="Driver Safety"
                            className="rounded-4 shadow-lg w-100"
                        />
                    </motion.div>
                </div>
            </motion.div>

            {renderMeasuresSection()}
        </motion.div>
    );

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

        return (

            <motion.div
                className="measures-section yellow-bg py-5 px-4 rounded-4 mb-5"
                {...fadeUp}
            >
                <div className="row">
                    {/* Left Section */}
                    <div className="col-lg-5">
                        <motion.div
                            className="mb-4 d-flex align-items-center justify-content-center rounded-circle overflow-hidden"
                            style={{
                                width: 64,
                                height: 64,
                                backgroundColor: '#fff',
                                flexShrink: 0
                            }}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: 'spring', stiffness: 200 }}
                        >
                            {image1 ? (
                                <img
                                    src={getImageUrl(image1)}
                                    alt="Shield"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        display: 'block'
                                    }}
                                />
                            ) : (
                                <Icon name="shield-tick" size={40} color="black" />
                            )}
                        </motion.div>

                        <h2 className="fw-bold mb-4">{title1}</h2>
                    </div>

                    {/* Right Section */}
                    <div className="col-lg-7">
                        <motion.div
                            className="row"
                            variants={staggerContainer}
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            {/* Measure 1 */}
                            <div className="col-md-6 mb-4">
                                <motion.div
                                    className="measure-item"
                                    variants={staggerItem}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle overflow-hidden mb-2"
                                        style={{
                                            width: 55,
                                            height: 55,
                                            backgroundColor: '#fff',
                                            flexShrink: 0
                                        }}
                                    >
                                        {image2 ? (
                                            <img
                                                src={getImageUrl(image2)}
                                                alt={title2}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    display: 'block'
                                                }}
                                            />
                                        ) : (
                                            <Icon name="wallet-money" size={32} color="black" />
                                        )}
                                    </div>

                                    <h4 className="fw-bold h5">{title2}</h4>
                                    <p className="small text-dark opacity-75">
                                        {description1}
                                    </p>
                                </motion.div>
                            </div>

                            {/* Measure 2 */}
                            <div className="col-md-6 mb-4">
                                <motion.div
                                    className="measure-item"
                                    variants={staggerItem}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle overflow-hidden mb-2"
                                        style={{
                                            width: 55,
                                            height: 55,
                                            backgroundColor: '#fff',
                                            flexShrink: 0
                                        }}
                                    >
                                        {image3 ? (
                                            <img
                                                src={getImageUrl(image3)}
                                                alt={title3}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    display: 'block'
                                                }}
                                            />
                                        ) : (
                                            <Icon name="phone" size={32} color="black" />
                                        )}
                                    </div>

                                    <h4 className="fw-bold h5">{title3}</h4>
                                    <p className="small text-dark opacity-75">
                                        {description2}
                                    </p>
                                </motion.div>
                            </div>

                            {/* Measure 3 */}
                            <div className="col-md-6 mb-4">
                                <motion.div
                                    className="measure-item"
                                    variants={staggerItem}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle overflow-hidden mb-2"
                                        style={{
                                            width: 55,
                                            height: 55,
                                            backgroundColor: '#fff',
                                            flexShrink: 0
                                        }}
                                    >
                                        {image4 ? (
                                            <img
                                                src={getImageUrl(image4)}
                                                alt={title4}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    display: 'block'
                                                }}
                                            />
                                        ) : (
                                            <Icon name="star" size={32} color="black" />
                                        )}
                                    </div>

                                    <h4 className="fw-bold h5">{title4}</h4>
                                    <p className="small text-dark opacity-75">
                                        {description3}
                                    </p>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

        );
    };

    return (
        <div className="safety-page pb-5">
            <motion.div
                className="safety-nav py-3 mb-5 sticky-top bg-white"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
            >
                <div className="container">
                    <div className="d-flex justify-content-center gap-4">
                        {tabs.map(tab => (
                            <motion.button
                                key={tab.id}
                                className={`btn tab-btn px-4 py-2 rounded-pill fw-bold ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                            >
                                {tab.label}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </motion.div>

            <div className="container">
                <AnimatePresence mode="wait">
                    {activeTab === 'overviews' && <div key="overviews">{renderOverviews()}</div>}
                    {activeTab === 'riders' && <div key="riders">{renderRiders()}</div>}
                    {activeTab === 'drivers' && <div key="drivers">{renderDrivers()}</div>}
                </AnimatePresence>

                <motion.div
                    className="way-forward-section py-5 mt-5 border-top"
                    {...fadeUp}
                >
                    <div className="row">
                        <div className="col-lg-8">
                            <h2 className="fw-bold mb-3">
                                {wayForwardMain?.title || 'Way forward on Safety'}
                            </h2>
                            <p className="text-muted lead">
                                {wayForwardMain?.description ||
                                    'To further substantiate our commitment to Safety First towards riders & drivers, we will be incorporating new features on our platform very soon.'}
                            </p>
                            {!showMoreWayForward && (
                                <motion.button
                                    className="btn btn-link p-0 fw-bold mt-2 text-decoration-none"
                                    onClick={() => setShowMoreWayForward(true)}
                                    whileHover={{ x: 5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    Know More ↓
                                </motion.button>
                            )}
                        </div>
                    </div>

                    <AnimatePresence>
                        {showMoreWayForward && (
                            <motion.div
                                className="row mt-5"
                                variants={staggerContainer}
                                initial="initial"
                                animate="animate"
                                exit={{ opacity: 0, y: -20 }}
                            >
                                {wayForwardCards.map((card, idx) => (
                                    <div key={idx} className="col-md-6 mb-4">
                                        <motion.div
                                            className="d-flex gap-4 align-items-start"
                                            variants={staggerItem}
                                            whileHover={{ x: 5 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <motion.div
                                                className="bg-dark rounded-circle d-flex align-items-center justify-content-center overflow-hidden" style={{ width: 64, height: 64, flexShrink: 0 }}
                                                whileHover={{ rotate: 360 }}
                                                transition={{ duration: 0.6 }}
                                            >
                                                {card.image ? (
                                                    <img
                                                        src={getImageUrl(card.image)}
                                                        alt={card.title}
                                                        style={{ width: "100%", height: "100%", objectFit: 'cover', display: 'block', borderRadius: '50%' }}
                                                    />
                                                ) : (
                                                    <Icon name="shield-tick" size={32} color="white" />
                                                )}
                                            </motion.div>
                                            <div>
                                                <h4 className="fw-bold mb-2">{card.title}</h4>
                                                <p className="text-muted mb-0">{card.description}</p>
                                            </div>
                                        </motion.div>
                                    </div>
                                ))}
                                <div className="col-12 mt-4">
                                    <motion.button
                                        className="btn btn-link p-0 fw-bold text-decoration-none"
                                        onClick={() => setShowMoreWayForward(false)}
                                        whileHover={{ x: 5 }}
                                        transition={{ duration: 0.2 }}
                                        variants={staggerItem}
                                    >
                                        Show Less ↑
                                    </motion.button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default Safety;

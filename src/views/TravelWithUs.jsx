
"use client";

import Image from "next/image";
import "../styles/TravelWith.css";

const DRIVER_APP_URL =
  "https://play.google.com/store/apps/details?id=com.gkcabs.drivers";

const features = [
  {
    icon: "shield",
    title: "Insured Rides",
    description:
      "Accidental coverage and medical benefits up to ₹5 Lakh for drivers and their families.",
  },
  {
    icon: "support",
    title: "24×7 Partner Support",
    description:
      "Report any issue through the app, before or during the ride. We are always on call.",
  },
  {
    icon: "clock",
    title: "Flexible Hours",
    description:
      "Go online when it suits you. Work full time or a few hours around your day.",
  },
  {
    icon: "car",
    title: "Every Vehicle Welcome",
    description:
      "Bike, auto, car, SUV, tempo traveller or bus — earn with the vehicle you own.",
  },
  {
    icon: "star",
    title: "Two-way Ratings",
    description:
      "Both drivers and riders rate each ride, keeping the community respectful.",
  },
  {
    icon: "phone",
    title: "Simple Driver App",
    description:
      "Accept rides, track trips and manage your day from one easy app.",
  },
];

const steps = [
  {
    number: "1",
    title: "Download App",
    description: "Get the GK Cabs Driver app from the Play Store.",
  },
  {
    number: "2",
    title: "Get Verified",
    description:
      "Submit your documents and complete the verification process.",
  },
  {
    number: "3",
    title: "Start Earning",
    description: "Go online and start accepting rides.",
  },
];

const testimonials = [
  {
    quote:
      "GK Cabs gives me the freedom to plan my own day. I start early, finish when I want and the support team is always there.",
    location: "Hyderabad",
  },
  {
    quote:
      "Insurance and 24×7 support gave my family peace of mind. I know I am covered on every ride.",
    location: "Katedan",
  },
  {
    quote:
      "The app is simple and ratings are fair. Riders are respectful and trips are easy to manage.",
    location: "Jalpally",
  },
];

function FeatureIcon({ type }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    shield: (
      <>
        <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
    support: (
      <>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="14" width="4" height="6" rx="1" />
        <rect x="17" y="14" width="4" height="6" rx="1" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    car: (
      <>
        <path d="M5 16l1.5-5a2 2 0 0 1 1.9-1.4h7.2a2 2 0 0 1 1.9 1.4L19 16" />
        <path d="M4 16h16v3H4zM7 19v1.5M17 19v1.5" />
      </>
    ),
    star: (
      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
    ),
    phone: (
      <>
        <rect x="6" y="2.5" width="12" height="19" rx="3" />
        <path d="M9.5 12.5l2 2 3.5-4" />
      </>
    ),
  };

  return (
    <div className="icon">
      <svg {...common}>{paths[type]}</svg>
    </div>
  );
}

export default function TravelWithUs() {
  return (
    <main className="page">

      {/* Hero Section */}
      <section className="hero">
        <div className="container heroGrid">

          <div className="heroContent">
            <span className="pill">
              Partner with GK Cabs
            </span>

            <h1>
              Be Your Own Boss.
              <br />
              <span>Start Earning Today.</span>
            </h1>

            <p className="lead">
              Join the GK Cabs driver family. Work on your own
              schedule, drive the vehicle you own and earn what
              you deserve.
            </p>

            <div className="stats">
              <div className="statItem">
                <b>2006</b>
                <span>Serving since</span>
              </div>

              <div className="statItem">
                <b>₹5 Lakh</b>
                <span>Insurance cover</span>
              </div>

              <div className="statItem">
                <b>24×7</b>
                <span>Partner support</span>
              </div>
            </div>

            <div className="heroButtons">
              <a
                className="btn btn-md"
                style={{ backgroundColor: "#e3c629" }}
                href={DRIVER_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Earning <span>→</span>
              </a>

              {/* <a
                className="btn btn-md"
                style={{ backgroundColor: "#e3c629" }}
                href="#how-it-works"
              >
                Learn More <span>→</span>
              </a> */}
            </div>
          </div>

          <div className="photo">
            <Image
              src="/assets/images/Car.jpg"
              alt="GK Cabs driver partner"
              width={700}
              height={700}
              priority
              className="driverImage"
              sizes="(max-width: 900px) 100vw, 50vw"
            />

            <div className="float">
              <div className="verifiedIcon">✓</div>
              <div>
                <b>Verified</b>
                <span>Quick onboarding</span>
              </div>
            </div>

            <div className="imageBadge">
              <span>✦</span> Drive your future
            </div>
          </div>

        </div>
      </section>

      {/* Benefits Section */}
      <section className="section alt">
        <div className="container">

          <div className="sectionHeading">
            <span className="eyebrow">
              WHY CHOOSE GK CABS
            </span>

            <h2>Why Partner with GK Cabs?</h2>

            <p>
              We offer benefits that help you work with
              confidence and succeed.
            </p>
          </div>

          <div className="featureGrid">
            {features.map((feature) => (
              <article className="card" key={feature.title}>
                <FeatureIcon type={feature.icon} />

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="section" id="how-it-works">
        <div className="container">

          <div className="sectionHeading">
            <span className="eyebrow">
              GET STARTED
            </span>

            <h2>How It Works</h2>

            <p>Start earning in just 3 simple steps.</p>
          </div>

          <div className="steps">
            {steps.map((step) => (
              <article className="step" key={step.number}>
                <span className="number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="section alt">
        <div className="container">

          <div className="sectionHeading">
            <span className="eyebrow">
              PARTNER STORIES
            </span>

            <h2>Hear from Our Partners</h2>

            <p>
              Real drivers, real stories from across our service area.
            </p>
          </div>

          <div className="testimonialGrid">
            {testimonials.map((item) => (
              <article
                className="card quoteCard"
                key={item.location}
              >
                <div className="quoteMark">"</div>

                <p className="quoteText">
                  {item.quote}
                </p>

                <div className="quoteAuthor">
                  <div className="avatar">GK</div>

                  <div>
                    <b>Driver Partner</b>
                    <span>{item.location}</span>
                  </div>
                </div>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="cta" id="download-driver-app">
        <div className="container">

          <span className="ctaEyebrow">
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>Ready to Start Earning?</h2>

          <p>
            Download the Driver app, submit your documents
            and start accepting rides.
          </p>

          <a
            className="ctaButton"
            href={DRIVER_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Driver App <span>→</span>
          </a>

        </div>
      </section>

    </main>
  );
}

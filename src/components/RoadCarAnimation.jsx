'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

function YellowCabSvg({ width = 88, height = 41, showLabel = true, moving = true, }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 96 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', overflow: 'visible' }}
    >
      {/* Ground shadow */}
      <ellipse cx="46" cy="36" rx="34" ry="4" fill="rgba(0, 0, 0, 0.35)" />

      {/* Car body facing RIGHT: trunk on left (x=8), long hood & headlight on right (x=84) */}
      <path
        d="M8 26C8 22 10 19.5 14 18.5L22 17.5L32 9.5C34.5 7.5 37.5 7 41 7H53C56.5 7 59.5 8.5 62 11L69 18L79 19.5C82.5 20.2 85 22.5 85 26V29.5C85 30.8 84 31.8 82.5 31.8H10.5C9 31.8 8 30.8 8 29.5V26Z"
        fill="#FFD700"
        stroke="#0F172A"
        strokeWidth="1.6"
      />

      {/* Taxi roof sign */}
      <rect x="42" y="3.5" width="11" height="4" rx="1.2" fill="#FFFBEB" stroke="#0F172A" strokeWidth="1.1" />

      {/* Rear & Front Windows (front windshield sloped on right) */}
      <path d="M33.5 10.5L25 17.5H42V10.5H33.5Z" fill="#1E293B" />
      <path d="M45 10.5V17.5H65L59.5 11.5C58.2 10.8 56.8 10.5 55.2 10.5H45Z" fill="#1E293B" />

      {/* Tail light (left) */}
      <rect x="8.5" y="21.5" width="3" height="4" rx="1" fill="#EF4444" />

      {/* Headlight & forward beam (right) */}
      {/* <ellipse cx="83.5" cy="24" rx="2.2" ry="1.8" fill="#FEF08A" />
      <path d="M85 22L108 17V31L85 26Z" fill="url(#headlightBeamGrad)" opacity="0.65" /> */}

      {/* Brand text on side door */}
      {showLabel && (
        <text
          x="45"
          y="26.5"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="6.5"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.4"
        >
          GK CABS
        </text>
      )}

      {/* Wheels */}
      {/* <circle cx="24" cy="31.8" r="5.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.6" />
      <circle cx="24" cy="31.8" r="2.2" fill="#94A3B8" />
      <circle cx="67" cy="31.8" r="5.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.6" />
      <circle cx="67" cy="31.8" r="2.2" fill="#94A3B8" /> */}

      {/* Wheels */}
      <g
        className="cab-wheel"
        style={{
          transformBox: 'view-box',
          transformOrigin: '24px 31.8px',
          animation: moving
            ? 'cabWheelSpin 0.35s linear infinite'
            : 'none',
        }}
      >
        <circle
          cx="24"
          cy="31.8"
          r="5.5"
          fill="#0F172A"
          stroke="#E2E8F0"
          strokeWidth="1.6"
        />
        <circle cx="24" cy="31.8" r="2.2" fill="#94A3B8" />
      </g>

      <g
        className="cab-wheel"
        style={{
          transformBox: 'view-box',
          transformOrigin: '67px 31.8px',
          animation: moving
            ? 'cabWheelSpin 0.35s linear infinite'
            : 'none',
        }}
      >
        <circle
          cx="67"
          cy="31.8"
          r="5.5"
          fill="#0F172A"
          stroke="#E2E8F0"
          strokeWidth="1.6"
        />
        <circle cx="67" cy="31.8" r="2.2" fill="#94A3B8" />
      </g>


      <defs>
        <linearGradient id="headlightBeamGrad" x1="85" y1="24" x2="108" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEF08A" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFD700" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Layered mountain silhouettes + horizontal dashed road + traveling YellowCabSvg for Hero Section
 */
export function HeroRoadAnimation() {
  return (
    <div
      className="position-absolute w-100 overflow-hidden"
      style={{
        height: '30%',
        minHeight: '200px',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 2,
      }}
      aria-hidden="true"
    >
      {/* Layered mountain background - positioned at bottom, taking ~30% of hero height */}
      <svg
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: '40px',
          left: 0,
          width: '100%',
          height: 'calc(100% - 40px)',
        }}
      >
        {/* Far mountain ridge - lightest blue */}
        <path
          d="M0 300 L0 140 L120 40 L250 125 L390 20 L530 115 L670 30 L820 130 L980 10 L1130 110 L1290 25 L1440 120 L1440 300 Z"
          fill="rgba(37, 99, 235, 0.45)"
        />

        {/* Mid mountain ridge - medium blue */}
        <path
          d="M0 300 L0 170 L160 85 L320 155 L480 60 L640 150 L800 70 L950 165 L1110 65 L1270 155 L1440 80 L1440 300 Z"
          fill="rgba(30, 58, 138, 0.70)"
        />

        {/* Near dark ridge - darkest blue */}
        <path
          d="M0 300 L0 190 L200 120 L400 185 L620 110 L840 180 L1060 115 L1280 180 L1440 130 L1440 300 Z"
          fill="rgba(11, 21, 48, 0.92)"
        />
      </svg>

      {/* Road strip positioned above mountains */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '40px',
          background: '#091124',
          borderTop: '2px solid rgba(255, 215, 0, 0.4)',
        }}
      >
        {/* Dashed center line */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            height: '2.5px',
            transform: 'translateY(-50%)',
            backgroundImage:
              'repeating-linear-gradient(to right, rgba(255, 215, 0, 0.85) 0 26px, transparent 26px 46px)',
          }}
        />
      </div>

      {/* Traveling car moving left-to-right on the road with golden speed trail */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '12px',
          display: 'flex',
          alignItems: 'center',
        }}
        initial={{ left: '-12%' }}
        animate={{ left: '108%' }}
        transition={{
          duration: 8.5,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {/* <div
          style={{
            width: '105px',
            height: '6px',
            borderRadius: '999px',
            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 215, 0, 0.92) 100%)',
            marginRight: '-8px',
            marginTop: '18px',
            filter: 'blur(0.5px)',
          }}
        /> */}
        <YellowCabSvg width={98} height={46} />
      </motion.div>
    </div>
  );
}

/**
 * Curved dotted road + traveling YellowCabSvg for Application Showcase Section
 * progress: accepts Framer Motion scroll progress (0..1) or percentage (0..100)
 */

// export function CurvedRoadAnimation({ progress = 0 }) {

//   const pathRef = useRef(null);
//   const [carPosition, setCarPosition] = useState({
//     x: 30,
//     y: 120,
//     angle: -25,
//   });
//   const normalizedProgress = Math.max(
//     0,
//     Math.min(1, Number(progress) / 100)
//   );

//   const t = normalizedProgress;
//   const leftPercent = 4 + t * 82;
//   const topPx = 56 - Math.sin(t * Math.PI * 1.5) * 22 - t * 18;
//   const rotateDeg = -6 + Math.cos(t * Math.PI * 1.5) * 8;

//   return (
//     <div
//       className="w-100 overflow-hidden"
//       style={{
//         height: '35vh',
//         minHeight: '200px',
//         maxHeight: '350px',
//         // bottom: 0,
//         // left: 0,
//         // right: 0,
//         // zIndex: 1,
//         pointerEvents: 'none',
//         position: 'relative',
//       }}
//       aria-hidden="true"
//     >
//       <div
//         style={{
//           position: 'absolute',
//           bottom: '40%',
//           left: '50%',
//           transform: 'translateX(-50%)',
//           width: '75%',
//           height: '30%',
//           minHeight: '100px',
//         }}
//       >
//         <svg
//           viewBox="0 0 1200 150"
//           preserveAspectRatio="none"
//           style={{
//             width: '100%',
//             height: '100%',
//             display: 'block',
//           }}
//         >
//           {/* <path
//             d="M 30 120 C 180 15, 350 25, 520 80 S 850 140, 1000 30"
//             fill="none"
//             stroke="rgba(10, 18, 40, 0.65)"
//             strokeWidth="28"
//             strokeLinecap="round"
//           /> */}

//           <path
//             d="M 30 120 C 180 15, 350 25, 520 80 S 850 140, 1000 30"
//             fill="none"
//             stroke="rgba(255, 215, 0, 0.75)"
//             strokeWidth="9"
//             // strokeDasharray="12 16"
//             strokeLinecap="round"
//           />
//         </svg>

//         <motion.div
//           style={{
//             position: 'absolute',
//             display: 'flex',
//             alignItems: 'center',
//             left: 0,
//             top: 0,
//             zIndex: 10,
//           }}
//           animate={{
//             left: `${leftPercent}%`,
//             top: `${topPx}%`,
//             rotate: rotateDeg,
//           }}
//           transition={{
//             duration: 0.12,
//             ease: 'linear',
//           }}
//         >
//           <div
//             style={{
//               width: '72px',
//               height: '5px',
//               borderRadius: '999px',
//               background:
//                 'linear-gradient(90deg, transparent 0%, #FFD700 100%)',
//               marginRight: '-8px',
//               marginTop: '14px',
//             }}
//           />

//           <YellowCabSvg width={88} height={41} />
//         </motion.div>
//       </div>
//     </div>
//   );
// }


export function CurvedRoadAnimation({ progress = 0 }) {
  const pathRef = useRef(null);

  const [carPosition, setCarPosition] = useState({
    x: 30,
    y: 120,
    angle: -25,
  });

  const normalizedProgress = Math.max(
    0,
    Math.min(1, Number(progress) / 100)
  );

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const totalLength = path.getTotalLength();

    // Actual position on the road
    const currentLength = normalizedProgress * totalLength;

    const point = path.getPointAtLength(currentLength);

    // Get nearby points to calculate actual road direction
    const sampleDistance = 3;

    const previousPoint = path.getPointAtLength(
      Math.max(0, currentLength - sampleDistance)
    );

    const nextPoint = path.getPointAtLength(
      Math.min(totalLength, currentLength + sampleDistance)
    );

    // Calculate road tangent angle
    const angle =
      Math.atan2(
        nextPoint.y - previousPoint.y,
        nextPoint.x - previousPoint.x
      ) * (180 / Math.PI);

    setCarPosition({
      x: point.x,
      y: point.y,
      angle,
    });
  }, [normalizedProgress]);

  return (
    <div
      className="w-100 overflow-hidden"
      style={{
        height: '35vh',
        minHeight: '200px',
        maxHeight: '350px',
        pointerEvents: 'none',
        position: 'relative',
      }}
      aria-hidden="true"
    >
      <div
        className="curved-road-container"
        style={{
          position: 'absolute',
          bottom: '40%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '75%',
          height: '30%',
          minHeight: '100px',
        }}
      >
        <svg
          viewBox="0 0 1200 150"
          preserveAspectRatio="none"
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            overflow: 'visible',
          }}
        >
          <path
            ref={pathRef}
            d="M 30 120 C 180 15, 350 25, 520 80 S 850 140, 1000 30"
            fill="none"
            stroke="rgba(255, 215, 0, 0.75)"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </svg>


        {/* Car follows the actual road */}
        <div
          style={{
            position: 'absolute',
            width: '88px',
            height: '41px',
            left: `${(carPosition.x / 1200) * 100}%`,
            top: `${(carPosition.y / 150) * 100}%`,
            transform: 'translate(-47.4%, -77.56%)',
            zIndex: 10,
          }}
        >
          <motion.div
            animate={{
              rotate: carPosition.angle,
            }}
            transition={{
              rotate: {
                duration: 0.12,
                ease: 'linear',
              },
            }}
            style={{
              width: '100%',
              height: '100%',
              transformOrigin: '47.4% 77.56%',
              position: 'relative',
            }}
          >
            {/* Car motion trail */}
            {/* <div
              style={{
                position: 'absolute',
                width: '65px',
                height: '4px',
                left: '-65px',
                top: '30px',
                borderRadius: '50px',
                background:
                  'linear-gradient(90deg, transparent, #FFD700)',
              }}
            /> */}

            <YellowCabSvg
              width={88}
              height={41}
              moving={normalizedProgress < 1}
            />
          </motion.div>
        </div>

      </div>
    </div>
  );
}



/**
 * Bottom road strip for Why Choose Us cards — YellowCabSvg travels left-to-right on card hover
 */
export function CardRoadTrack() {
  return (
    <div
      className="card-road-track"
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '28px',
        background: 'rgba(10, 18, 40, 0.78)',
        borderTop: '1.5px solid rgba(255, 215, 0, 0.28)',
        overflow: 'hidden',
        zIndex: 2,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          height: '2.5px',
          transform: 'translateY(-50%)',
          backgroundImage:
            'repeating-linear-gradient(to right, rgba(255, 215, 0, 0.6) 0 16px, transparent 16px 28px)',
        }}
      />
      <div className="card-road-car">
        {/* <div className="card-road-trail" /> */}
        <YellowCabSvg width={76} height={28} showLabel={true} moving={true} />
      </div>
    </div>
  );
}

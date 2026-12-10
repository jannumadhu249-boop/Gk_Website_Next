'use client';

/**
 * Reusable iPhone Frame Mockup
 * Renders a sleek iPhone bezel with Dynamic Island, side buttons, and home bar
 */
export default function IPhoneMockup({
  children,
  width = 270,
  height = 540,
  className = '',
  style = {},
}) {
  return (
    <div
      className={`iphone-mockup position-relative ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        background: 'linear-gradient(145deg, #1f2937 0%, #0b0f19 100%)',
        borderRadius: '44px',
        padding: '11px',
        border: '2.5px solid rgba(255, 255, 255, 0.16)',
        boxShadow:
          '0 25px 50px -12px rgba(0, 0, 0, 0.55), inset 0 0 0 2px rgba(255, 255, 255, 0.08)',
        flexShrink: 0,
        ...style,
      }}
    >
      {/* Left side volume buttons */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-4px',
          top: '96px',
          width: '3px',
          height: '28px',
          borderRadius: '2px 0 0 2px',
          backgroundColor: '#374151',
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-4px',
          top: '134px',
          width: '3px',
          height: '44px',
          borderRadius: '2px 0 0 2px',
          backgroundColor: '#374151',
        }}
      />
      {/* Right side power button */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-4px',
          top: '122px',
          width: '3px',
          height: '56px',
          borderRadius: '0 2px 2px 0',
          backgroundColor: '#374151',
        }}
      />

      {/* Screen container */}
      <div
        className="position-relative w-100 h-100 overflow-hidden"
        style={{
          borderRadius: '34px',
          backgroundColor: '#0f172a',
        }}
      >
        {/* Dynamic Island */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: `${Math.round(width * 0.32)}px`,
            height: '22px',
            backgroundColor: '#000000',
            borderRadius: '999px',
            zIndex: 10,
            boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
          }}
        />

        {children}

        {/* Home Indicator */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '8px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: `${Math.round(width * 0.36)}px`,
            height: '4px',
            backgroundColor: 'rgba(255, 255, 255, 0.55)',
            borderRadius: '999px',
            zIndex: 10,
          }}
        />
      </div>
    </div>
  );
}

export default function LegalIllustration() {
  return (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-xs mx-auto">
      {/* Base circle */}
      <circle cx="200" cy="200" r="160" fill="rgba(255,255,255,0.05)" />
      <circle cx="200" cy="200" r="120" fill="rgba(255,255,255,0.05)" />
      {/* Scale pillar */}
      <rect x="196" y="140" width="8" height="130" rx="4" fill="rgba(255,255,255,0.6)" />
      {/* Scale beam */}
      <rect x="130" y="155" width="140" height="6" rx="3" fill="rgba(255,255,255,0.8)" />
      {/* Left pan strings */}
      <line x1="148" y1="161" x2="135" y2="200" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
      <line x1="155" y1="161" x2="168" y2="200" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
      {/* Right pan strings */}
      <line x1="245" y1="161" x2="232" y2="200" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
      <line x1="252" y1="161" x2="265" y2="200" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
      {/* Left pan */}
      <ellipse cx="152" cy="205" rx="22" ry="8" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
      {/* Right pan */}
      <ellipse cx="248" cy="205" rx="22" ry="8" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
      {/* Base */}
      <rect x="175" y="268" width="50" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
      <rect x="160" y="274" width="80" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
      {/* Books */}
      <rect x="100" y="295" width="16" height="35" rx="2" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
      <rect x="118" y="285" width="14" height="45" rx="2" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      <rect x="134" y="290" width="12" height="40" rx="2" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <rect x="254" y="290" width="14" height="40" rx="2" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
      <rect x="270" y="282" width="16" height="48" rx="2" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      {/* Stars */}
      <circle cx="150" cy="120" r="4" fill="rgba(255,255,255,0.3)" />
      <circle cx="250" cy="100" r="3" fill="rgba(255,255,255,0.2)" />
      <circle cx="320" cy="160" r="5" fill="rgba(255,255,255,0.25)" />
      <circle cx="80" cy="180" r="3" fill="rgba(255,255,255,0.2)" />
    </svg>
  );
}
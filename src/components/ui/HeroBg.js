export default function HeroBg() {
  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
    >
      <defs>
        <radialGradient id="rg1" cx="50%" cy="0%" r="70%">
          <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#eff6ff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lg-strip" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#dbeafe" stopOpacity="0" />
          <stop offset=".5" stopColor="#93c5fd" stopOpacity=".4" />
          <stop offset="1" stopColor="#dbeafe" stopOpacity="0" />
        </linearGradient>
        <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
          <path
            d="M56 0H0V56"
            fill="none"
            stroke="#0a1838"
            strokeOpacity="0.04"
          />
        </pattern>
      </defs>
      <rect width="1400" height="900" fill="url(#rg1)" />
      <rect width="1400" height="900" fill="url(#grid)" />
      <g opacity="0.5" fill="none" stroke="#93c5fd" strokeWidth="1">
        <circle cx="700" cy="40" r="220" />
        <circle cx="700" cy="40" r="380" />
        <circle cx="700" cy="40" r="540" />
        <circle cx="700" cy="40" r="700" />
      </g>
      <rect x="0" y="780" width="1400" height="2" fill="url(#lg-strip)" />
    </svg>
  );
}

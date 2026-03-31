const HeadIcon = () => (
  <svg
    width="160"
    height="180"
    viewBox="0 0 160 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* <!-- Subtle background glow --> */}
    <ellipse
      cx="80"
      cy="90"
      rx="60"
      ry="55"
      fill="#1A2B3C"
      fill-opacity="0.05"
    />

    {/* <!-- Head (luxury oval with soft gradients) --> */}
    <path
      d="M80 35C55 35 35 55 35 80C35 105 55 125 80 125C105 125 125 105 125 80C125 55 105 35 80 35Z"
      fill="url(#headGradient)"
    />

    {/* <!-- Neck (sleek and tapered) --> */}
    <path
      d="M70 125C70 125 75 140 80 140C85 140 90 125 90 125L85 155H75L70 125Z"
      fill="url(#neckGradient)"
    />

    {/* <!-- Shoulders (elegant contour) --> */}
    <path
      d="M50 155C60 150 100 150 110 155L105 165H55L50 155Z"
      fill="url(#shoulderGradient)"
    />

    {/* <!-- Gradient definitions --> */}
    <defs>
      <linearGradient
        id="headGradient"
        x1="80"
        y1="35"
        x2="80"
        y2="125"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#0F1C2E" />
        <stop offset="1" stop-color="#1A2B3C" />
      </linearGradient>
      <linearGradient
        id="neckGradient"
        x1="80"
        y1="125"
        x2="80"
        y2="155"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#142132" />
        <stop offset="1" stop-color="#0F1C2E" />
      </linearGradient>
      <linearGradient
        id="shoulderGradient"
        x1="80"
        y1="150"
        x2="80"
        y2="165"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#0F1C2E" />
        <stop offset="1" stop-color="#142132" />
      </linearGradient>
    </defs>

    {/* <!-- Premium accent: Micro-shine effect --> */}
    <path
      d="M80 45C65 45 50 55 50 70C50 80 60 90 80 95"
      stroke="white"
      stroke-opacity="0.08"
      stroke-width="2"
      stroke-linecap="round"
    />
  </svg>
);

export default HeadIcon;

import './RocheLobeIllustration.css';

const streamPath = 'M 380 190 C 414 190 436 162 464 177 C 479 185 488 194 501 190';

export function RocheLobeIllustration() {
  return (
    <figure className="roche-illustration overflow-hidden rounded-2xl border">
      <div className="roche-illustration__surface p-3 sm:p-5">
        <svg
          viewBox="0 0 720 380"
          className="block h-auto w-full"
          role="img"
          aria-labelledby="roche-title roche-description"
        >
          <title id="roche-title">Roche-lobe overflow in a binary star system</title>
          <desc id="roche-description">
            A giant donor star fills its Roche lobe and transfers gas through the
            inner Lagrange point into an accretion disk around a compact companion.
          </desc>
          <defs>
            <radialGradient id="roche-donor-gradient">
              <stop offset="0" stopColor="var(--roche-donor-core)" />
              <stop offset="0.72" stopColor="var(--roche-donor)" />
              <stop offset="1" stopColor="var(--roche-donor-edge)" />
            </radialGradient>
            <radialGradient id="roche-companion-gradient">
              <stop offset="0" stopColor="var(--roche-companion-core)" />
              <stop offset="1" stopColor="var(--roche-companion)" />
            </radialGradient>
            <filter id="roche-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>

          <ellipse
            className="roche-illustration__orbit"
            cx="365"
            cy="190"
            rx="270"
            ry="130"
            fill="none"
            strokeWidth="1.25"
            strokeDasharray="3 7"
          />
          <path
            className="roche-illustration__lobe"
            d="M380 190C340 150 295 102 230 102C166 102 125 141 125 190s41 88 105 88c65 0 110-48 150-88Z"
          />
          <path
            className="roche-illustration__lobe"
            d="M380 190c28-30 78-53 130-53s80 23 80 53-28 53-80 53-102-23-130-53Z"
          />

          <circle
            cx="230"
            cy="190"
            r="61"
            className="roche-illustration__glow"
            filter="url(#roche-glow)"
          />
          <circle
            cx="230"
            cy="190"
            r="61"
            fill="url(#roche-donor-gradient)"
            className="roche-illustration__donor"
          />
          <path
            d="M189 160c15-17 37-25 59-22"
            className="roche-illustration__highlight"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <ellipse
            cx="518"
            cy="190"
            rx="46"
            ry="21"
            className="roche-illustration__disk"
            fill="none"
            strokeWidth="7"
          />
          <ellipse
            cx="518"
            cy="190"
            rx="33"
            ry="13"
            className="roche-illustration__disk-inner"
            fill="none"
            strokeWidth="2"
          />
          <circle cx="518" cy="190" r="13" fill="url(#roche-companion-gradient)" />

          <path
            d={streamPath}
            className="roche-illustration__stream"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {[0, 1, 2].map((index) => (
            <circle
              key={index}
              r={index === 1 ? 2 : 2.7}
              className="roche-illustration__particle"
            >
              <animateMotion
                dur="3.2s"
                begin={`${index * 1.05}s`}
                repeatCount="indefinite"
                path={streamPath}
              />
            </circle>
          ))}
          <circle cx="380" cy="190" r="4" className="roche-illustration__l1-point" />

          <g className="roche-illustration__label">
            <text x="230" y="303" textAnchor="middle">DONOR STAR</text>
            <text x="380" y="147" textAnchor="middle">L1</text>
            <text x="518" y="250" textAnchor="middle">ACCRETION DISK</text>
            <text x="360" y="352" textAnchor="middle">SCHEMATIC · NOT TO SCALE</text>
          </g>
        </svg>
      </div>
      <figcaption className="roche-illustration__caption flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs">
        <span>Roche-lobe overflow</span>
        <span className="font-mono">Gas flows from donor to companion</span>
      </figcaption>
    </figure>
  );
}

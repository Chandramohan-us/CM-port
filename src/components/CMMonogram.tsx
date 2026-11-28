interface CMMonogramProps {
  className?: string;
}

export function CMMonogram({ className = 'w-9 h-9' }: CMMonogramProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#0D1422" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        stroke="url(#cm-ring-stroke)"
        strokeWidth="1.5"
      />
      <path
        d="M27.5 23.5C25.9 22 23.9 21.2 21.5 21.2C16.3 21.2 12.5 25.4 12.5 32C12.5 38.6 16.3 42.8 21.5 42.8C24 42.8 26.1 41.9 27.6 40.3"
        stroke="#F8FAFC"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M32.5 42.4V21.6L41.2 34.4L49.9 21.6V42.4"
        stroke="#38BDF8"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="cm-ring-stroke" x1="2" y1="2" x2="62" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" stopOpacity="0.65" />
          <stop offset="0.55" stopColor="#22D3EE" stopOpacity="0.3" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.45" />
        </linearGradient>
      </defs>
    </svg>
  );
}

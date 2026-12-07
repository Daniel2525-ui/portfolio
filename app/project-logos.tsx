// Made-up marks for the "Also built" projects. Decorative: the project name sits right next to each one.

export function SweetNibletsLogo() {
  // An egg tart: fluted pastry shell with a glossy custard top.
  return (
    <svg viewBox="0 0 48 48" className="size-12 shrink-0" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#FEF3C7" />
      <path
        d="M9.5 23 L13.5 35.5 Q24 39.5 34.5 35.5 L38.5 23 Z"
        fill="#D9922E"
        stroke="#A8641A"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M15 25.5l1.8 9.5M20 26l.8 10.6M28 26l-.8 10.6M33 25.5l-1.8 9.5" stroke="#A8641A" strokeWidth="1.3" strokeLinecap="round" />
      <ellipse cx="24" cy="23" rx="14.5" ry="5.5" fill="#E9A84A" stroke="#A8641A" strokeWidth="1.4" />
      <ellipse cx="24" cy="22.6" rx="11.5" ry="3.9" fill="#FCD34D" />
      <ellipse cx="21" cy="22" rx="2.6" ry="1.1" fill="#C2410C" opacity="0.55" />
      <ellipse cx="27.5" cy="23.4" rx="1.8" ry="0.8" fill="#C2410C" opacity="0.45" />
      <ellipse cx="19" cy="21.3" rx="2.4" ry="0.7" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

export function UDaysLogo() {
  return (
    <svg viewBox="0 0 48 48" className="size-12 shrink-0" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#EDE9FE" />
      <g fill="none" stroke="#6D28D9" strokeWidth="2.2">
        <rect x="12" y="12" width="9" height="9" rx="1.5" />
        <rect x="27" y="12" width="9" height="9" rx="1.5" />
        <rect x="12" y="27" width="9" height="9" rx="1.5" />
      </g>
      <g fill="#6D28D9">
        <rect x="15" y="15" width="3" height="3" />
        <rect x="30" y="15" width="3" height="3" />
        <rect x="15" y="30" width="3" height="3" />
      </g>
      <circle cx="32" cy="32" r="7" fill="#6D28D9" />
      <path d="M28.8 32.2l2.2 2.2 4-4.4" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

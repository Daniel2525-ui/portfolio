import Image from "next/image";

// Marks for the "Also built" projects. Decorative: the project name sits right next to each one.

export function SweetNibletsLogo() {
  // The real Sweet Niblets logo, used with the owner's permission.
  return (
    <Image
      src="/work/sweet-niblets-logo.png"
      alt=""
      width={48}
      height={48}
      className="size-12 shrink-0 rounded-xl bg-white object-cover ring-1 ring-edge"
    />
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

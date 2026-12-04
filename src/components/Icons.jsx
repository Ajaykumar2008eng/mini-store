const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const HeartIcon = ({ filled = false, className = "" }) => (
  <svg {...base} className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);

export const CartIcon = ({ className = "" }) => (
  <svg {...base} className={className} fill="none" stroke="currentColor">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
  </svg>
);

export const SearchIcon = ({ className = "" }) => (
  <svg {...base} className={className} fill="none" stroke="currentColor">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

export const CloseIcon = ({ className = "" }) => (
  <svg {...base} className={className} fill="none" stroke="currentColor">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const BagIcon = ({ className = "" }) => (
  <svg {...base} className={className} fill="none" stroke="currentColor">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

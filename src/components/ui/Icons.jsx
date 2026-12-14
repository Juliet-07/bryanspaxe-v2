export const ArrowRight = (p) => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true" {...p}>
    <path d="M0 6h14M9 1l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
export const ArrowLeft = (p) => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true" {...p}>
    <path d="M16 6H2M7 1L2 6l5 5" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
export const Download = (p) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" {...p}>
    <path d="M7 0v10M2.5 5.5L7 10l4.5-4.5M1 13h12" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
export const Pin = (p) => (
  <svg width="10" height="13" viewBox="0 0 10 13" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M5 0a5 5 0 015 5c0 3.5-5 8-5 8S0 8.5 0 5a5 5 0 015-5zm0 3a2 2 0 100 4 2 2 0 000-4z" />
  </svg>
);
export const Chevron = (p) => (
  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true" {...p}>
    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
export const LinkedIn = (p) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.5-2.1 2.9V21H9z" />
  </svg>
);

const common = { width: 28, height: 28, viewBox: "0 0 28 28", fill: "none", stroke: "currentColor", strokeWidth: 1.6, "aria-hidden": true };
export const ReasonIcon = ({ name }) => {
  switch (name) {
    case "shield":
      return <svg {...common}><path d="M14 2l10 4v7c0 6.5-4.3 11-10 13C8.3 24 4 19.5 4 13V6l10-4z" /><path d="M9.5 14l3 3 6-6.5" /></svg>;
    case "gear":
      return <svg {...common}><circle cx="14" cy="14" r="5" /><path d="M14 2v4M14 22v4M2 14h4M22 14h4M5.5 5.5l2.8 2.8M19.7 19.7l2.8 2.8M5.5 22.5l2.8-2.8M19.7 8.3l2.8-2.8" /></svg>;
    case "pulse":
      return <svg {...common}><path d="M3 14h5l3-7 6 14 3-7h5" /></svg>;
    default:
      return <svg {...common}><path d="M4 15l6 6L24 7" /></svg>;
  }
};

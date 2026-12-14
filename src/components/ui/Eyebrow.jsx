export default function Eyebrow({ tone = "light", className = "", children }) {
  return <span className={`eyebrow ${tone === "dark" ? "eyebrow-dark" : "eyebrow-light"} ${className}`}>{children}</span>;
}

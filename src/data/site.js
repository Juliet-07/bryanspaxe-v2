// Company details used across the site (navbar, footer, contact section, SEO).
export const company = {
  name: "Bryanspaxe Integrated Services Limited",
  short: "Bryanspaxe",
  rc: "RC 7490342",
  tagline: "Simplified engineering procurement and process automation services. Your performance, our priority.",
  phones: ["+234 817 283 9005", "+234 706 559 1504"],
  emails: { general: "info@bryanspaxe.com", sales: "sales@bryanspaxe.com" },
  address: "7, Block 80B, Plot 3502H, Alh. Kazeem Street, Divine Estate, Amuwo-Odofin, Lagos",
  addressShort: "Amuwo-Odofin, Lagos",
  hours: "Mon–Fri 8:00–17:00 · Sat–Sun closed",
  linkedin: "https://www.linkedin.com/company/bryanspaxe-integrated-services-limited/",
};

// Headline numbers on the home page. "clients" is computed from data/clients.js.
export const stats = [
  { key: "clients", suffix: "", label: "Blue-chip clients across energy, food and manufacturing" },
  { value: 9, suffix: "+", label: "OEM brands, plus direct sourcing from others" },
  { value: 8, suffix: "", label: "Industries served, and many more" },
  { value: 24, suffix: "h", label: "On-call emergency repair team" },
];

export const reasons = [
  { icon: "shield", title: "Quality assurance", text: "Only the best parts, from trusted manufacturers." },
  { icon: "gear", title: "Expertise & experience", text: "Over 10 years in the field, with a team of certified professionals." },
  { icon: "pulse", title: "Comprehensive support", text: "End-to-end solutions, from procurement to installation and ongoing maintenance." },
  { icon: "check", title: "Customer satisfaction", text: "Dedicated to meeting our clients' needs and exceeding their expectations." },
];

export const lifecycle = [
  ["Feasibility", "Technical, financial and regulatory checks before you commit."],
  ["System design", "Tailored designs that integrate with existing systems."],
  ["Procurement", "Quality parts from trusted suppliers and OEMs."],
  ["Site preparation", "Infrastructure, logistics and safety readiness."],
  ["Installation", "Precise set-up to manufacturer and industry standards."],
  ["Commissioning", "System tests, performance checks, handover and training."],
  ["Maintenance", "Scheduled care, spare parts and 24-hour emergency repairs."],
];

export const contactTopics = [
  "Engineering consultation",
  "Procurement / spare parts",
  "Supply catalogue request",
  "Installation & commissioning",
  "Maintenance & support",
  "Something else",
];

export const catalogue = {
  pdf: "/media/Bryanspaxe-Supply-Catalogue.pdf",
  fileName: "Bryanspaxe-Supply-Catalogue.pdf",
  sizeLabel: "6 pages · PDF · 2.6 MB",
  // page images, in order (page 1 is the cover)
  pages: [1, 2, 3, 4, 5, 6].map((n) => `/images/catalogue/cat-${n}.jpg`),
  chips: ["Cables", "Electrical consumables", "Sensors", "Valves", "Transmitters", "Flow meters", "Analysers", "Control systems", "Mechanical & hydraulics"],
  categories: [
    { kicker: "Electrical", title: "Cables and consumables", items: ["Cable, Nigerian and foreign", "Electrical consumables"] },
    { kicker: "Instrumentation & controls", title: "Measure, control, protect", items: ["Sensors", "Valves, manual and control", "Transmitters", "Flow meters", "Control systems: PLC, DCS, SIS, SCADA", "Gas and dust analysers, flare meters"] },
    { kicker: "Mechanical & hydraulics", title: "Tools and hydraulics", items: ["Power tools and breakers", "Cutting discs and drill bits", "Tool kits"] },
  ],
  // product tiles on the Procurement service page
  products: [
    { image: "/images/products/flow.jpg", kicker: "Metering", title: "Flow meters", text: "Flow meters from leading OEMs, including explosion-proof thermal mass meters." },
    { image: "/images/products/transmitters.jpg", kicker: "Metering", title: "Transmitters & gauges", text: "Process transmitters and gauges for accurate measurement." },
    { image: "/images/products/valves.jpg", kicker: "Instrumentation & controls", title: "Valves", text: "Control valves and manual valves of all kinds." },
    { image: "/images/products/sensors.jpg", kicker: "Instrumentation & controls", title: "Sensors", text: "Photoelectric sensors, gas leak detectors and mobile calibrators." },
    { image: "/images/products/cables.jpg", kicker: "Electrical", title: "Cables", text: "Electrical cable, both Nigerian and foreign." },
    { image: "/images/products/electrical.jpg", kicker: "Electrical", title: "Electrical consumables", text: "Breakers, contactors, conduit, sockets, lugs and fittings." },
    { image: "/images/products/mechanical.jpg", kicker: "Mechanical & hydraulics", title: "Tools & hydraulics", text: "Power tools, cutting discs, drill bits and tool kits." },
  ],
};

// Projects. To add one: add its photos to public/images/projects/ and add an entry here.
// `services` uses the service ids from services.js; `coords` is [latitude, longitude] for the map
// (leave null when the site is not shown on the map). A project with a single photo shows no gallery.
const p = (id, n) => `/images/projects/${id}-${n}.jpg`;

export const projects = [
  {
    id: "sentuo",
    client: "Sentuo Oil & Petrochemical Refinery",
    site: "",
    location: "Tema, Ghana",
    sector: "Oil & Gas",
    services: ["installation", "consultation"],
    coords: [5.67, -0.01],
    title: "SUPCON supOS installation and commissioning",
    summary:
      "Executed the installation and commissioning of SUPCON supOS software for advanced asset performance monitoring and complex process control optimisation under the Phase I project scope. Also conducted a comprehensive technical evaluation to support engineering inputs and qualification for participation in the proposed Phase II expansion project.",
    scope: [
      "Installation of SUPCON supOS software (Phase I)",
      "Commissioning",
      "Advanced asset performance monitoring",
      "Complex process control optimisation",
      "Technical evaluation for Phase II qualification",
    ],
    outcomes: [],
    images: [p("sentuo", 0), p("sentuo", 1), p("sentuo", 2), p("sentuo", 3)],
  },
  {
    id: "omotosho",
    client: "Pacific Energy",
    site: "Omotosho Power Plant",
    location: "Ore, Ondo State",
    sector: "Power",
    services: ["consultation", "procurement", "installation"],
    coords: [6.73, 4.87],
    title: "Inlet gas flow meter replacement",
    summary:
      "Performed a comprehensive technical assessment for the replacement of all inlet gas flow meters, including evaluation of the existing metering systems and accuracy verification. Supplied and supported installation of OEM-certified flow meters.",
    scope: [
      "Technical assessment of all inlet gas flow meters",
      "Evaluation of existing metering systems",
      "Accuracy verification",
      "Supply of OEM-certified flow meters",
      "Installation support",
    ],
    outcomes: [
      "Measurement precision",
      "Gas accountability",
      "Operational reliability",
    ],
    images: [p("omotosho", 0), p("omotosho", 1), p("omotosho", 2)],
  },
  {
    id: "olorunsogo",
    client: "Pacific Energy",
    site: "Olorunsogo Power Plant",
    location: "Olorunsogo, Ogun State",
    sector: "Power",
    services: ["procurement", "installation"],
    coords: [6.87, 3.31],
    title: "Explosion-proof thermal mass flow meters",
    summary:
      "Supplied and installed MT211x-Ex and MT2122x-Ex explosion-proof thermal mass flow meters, improving safety and accuracy.",
    scope: [
      "Supply of MT211x-Ex and MT2122x-Ex thermal mass flow meters",
      "Installation in an explosion-proof (hazardous area) application",
    ],
    outcomes: [
      "Enhanced compliance",
      "Safer operations",
      "Improved process accuracy",
    ],
    images: [p("olorunsogo", 0)],
  },
  {
    id: "bua",
    client: "BUA Sugar Refinery",
    site: "",
    location: "Apapa, Lagos State",
    sector: "Food & Beverage",
    services: ["installation", "maintenance"],
    coords: [6.44, 3.37],
    title: "Wastewater treatment plant revamp",
    summary:
      "Executed the full revamping of the wastewater treatment plant (WWTP), covering system rehabilitation, process optimisation and performance validation.",
    scope: [
      "Full WWTP revamp",
      "System rehabilitation",
      "Process optimisation",
      "Performance validation",
    ],
    outcomes: ["Regulatory compliance", "Sustained operational efficiency"],
    images: [p("bua", 0), p("bua", 1), p("bua", 2), p("bua", 3)],
  },
  {
    id: "seplat",
    client: "Seplat Energy",
    site: "",
    location: "Ohaji, Imo State",
    sector: "Oil & Gas",
    services: ["procurement", "installation", "maintenance"],
    coords: [5.45, 6.82],
    title: "Flow control network intervention",
    summary:
      "Executed the supply, installation and technical intervention of manual ball valves, butterfly valves and associated flow control components. The scope included inspection, calibration and functional testing of the facility's flow control network.",
    scope: [
      "Supply of manual ball and butterfly valves",
      "Associated flow control components",
      "Installation and technical intervention",
      "Inspection, calibration and functional testing",
    ],
    outcomes: ["System integrity", "Operational safety", "Optimal performance"],
    images: [
      p("seplat", 0),
      p("seplat", 1),
      p("seplat", 2),
      p("seplat", 3),
      p("seplat", 4),
    ],
  },
  {
    id: "stockgap",
    client: "Stockgap Fuel Limited",
    site: "Bitumen Plant",
    location: "Port Harcourt, Rivers State",
    sector: "Oil & Gas",
    services: ["maintenance"],
    coords: [4.82, 7.03],
    title: "MCR control panel inspection and maintenance",
    summary:
      "Successfully carried out inspection and maintenance of the MCR control panel, optimising flow control and distribution line performance.",
    scope: [
      "Inspection of the MCR control panel",
      "Maintenance of the MCR control panel",
      "Flow control optimisation",
      "Distribution line performance",
    ],
    outcomes: [],
    images: [
      p("stockgap", 0),
      p("stockgap", 1),
      p("stockgap", 2),
      p("stockgap", 3),
    ],
  },
  {
    id: "gevernova",
    client: "GE Vernova",
    site: "",
    location: "",
    sector: "Power",
    services: ["maintenance", "procurement"],
    coords: null,
    title: "Gas analyser calibration and genuine spares",
    summary:
      "Calibrated gas analysers, supplied genuine Honeywell spares and provided certified calibration gases to restore accuracy and reliability.",
    scope: [
      "Gas analyser calibration",
      "Supply of genuine Honeywell spares",
      "Certified calibration gases",
    ],
    outcomes: ["Restored accuracy", "Restored reliability"],
    images: [p("gevernova", 0), p("gevernova", 1)],
    heroFocus: "50% 78%", // which part of the photo stays in view in the wide project banner
  },
  {
    id: "navante",
    client: "Navante Oil & Gas / Grey Ocean",
    site: "",
    location: "OML 111",
    sector: "Oil & Gas",
    services: ["procurement"],
    coords: null,
    title: "Spares for fuel gas scrubber and HP1 water outlet",
    summary:
      "Supported Navante Oil & Gas Company Limited / Grey Ocean in the purchase and delivery of spares for the fuel gas scrubber and HP1 water outlet at the OML 111 operations and maintenance project site.",
    scope: [
      "Sourcing and purchase of spares",
      "Fuel gas scrubber spares",
      "HP1 water outlet spares",
      "Delivery to the O&M project site",
    ],
    outcomes: [],
    images: [p("navante", 0), p("navante", 1), p("navante", 2)],
  },
];

export const projectById = Object.fromEntries(projects.map((x) => [x.id, x]));
export const placeOf = (x) => x.location || x.site || "Site undisclosed";
export const sectors = [...new Set(projects.map((x) => x.sector))];

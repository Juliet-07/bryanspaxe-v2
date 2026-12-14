// The four services. `path` keeps the URLs the old website already used.
const img = (n) => `/images/services/${n}.jpg`;

export const services = [
  {
    id: "consultation", path: "/consultation", no: "01", name: "Engineering Consultation", short: "Consultation",
    tag: "Receive expert assistance at every stage of your project with our guidance.",
    intro: "Bryanspaxe offers engineering consultation services that support you from concept to completion with our team of expert engineers.",
    cardImage: img("consult1"), heroImages: [img("consult1"), img("consult2")],
    menu: "Feasibility, system design, project management",
    subs: [
      { title: "Feasibility Studies", image: img("feasibility"), text: "Prior to initiating any project, it is essential to evaluate its feasibility. Our feasibility assessments offer thorough analysis and perspectives to ascertain the practicality of your project, enabling you to make well-informed choices.", listTitle: "Key aspects", list: ["Evaluating the technical requirements and potential challenges", "Analysing costs, financial benefits and financial viability", "Assessing the practicality of the project in terms of operation and resources", "Ensuring compliance with all relevant regulations and standards"] },
      { title: "System Design", image: img("system"), text: "Our system design services are tailored to create efficient and reliable systems that meet your specific operational needs. We work closely with you to develop designs that optimise performance and cost-effectiveness.", listTitle: "Key aspects", list: ["Tailored solutions to meet your unique requirements", "Seamless integration with existing systems and infrastructure", "Leveraging the latest technologies and best practices", "Comprehensive documentation to support implementation and maintenance"] },
      { title: "Project Management", image: img("project"), text: "Effective project management is essential for the successful completion of any engineering project. Our project management services ensure that your projects are completed on time, within budget and to the highest standards.", listTitle: "Key aspects", list: ["Detailed plans and schedules to keep everything on track", "Efficient allocation and management of resources", "Identifying and mitigating potential losses", "Ensuring all aspects of the project meet quality standards"] },
      { title: "Technical Support", image: img("technical"), text: "Our technical support services provide ongoing assistance to help you overcome any challenges that arise during the project lifecycle. From troubleshooting to optimisation, our team is here to support you.", listTitle: "Key aspects", list: ["Rapid troubleshooting of technical issues", "Enhancing system performance and maintenance", "Providing training and support to the team", "Ongoing support to adapt to new training needs and technologies"] },
    ],
    why: [["Experienced Team", "Our engineers bring decades of combined experience to every project."], ["Customised Solutions", "We tailor our services to meet your specific needs."], ["Proven Track Record", "Successful projects across various industries."], ["Client-Centric Approach", "We prioritise your goals and work closely with you to achieve them."]],
    cta: "Ready to advance your project? Talk to us about your engineering needs and how we can help you achieve your goals.",
  },
  {
    id: "procurement", path: "/procurement", no: "02", name: "Procurement Services", short: "Procurement",
    tag: "Efficient and reliable procurement solutions for engineering projects.",
    intro: "For your engineering projects, Bryanspaxe provides procurement services that ensure timely delivery of quality materials at competitive prices.",
    cardImage: img("procure1"), heroImages: [img("procure1"), img("procure2")],
    menu: "Vendor selection, OEM sourcing, quality assurance",
    subs: [
      { title: "Vendor Selection", image: img("vendor"), text: "Choosing the right vendors is critical to the success of any project. Our vendor selection service identifies and partners with the most reliable and reputable suppliers in the industry.", listTitle: "Key benefits", list: ["Access to a network of trusted suppliers", "Assurance of high-quality materials", "Competitive pricing through effective negotiation", "Strong long-term supplier partnerships"] },
      { title: "Contract Negotiation", image: img("contract"), text: "Effective contract negotiation ensures that you get the best terms and conditions, protecting your interests and ensuring a smooth procurement process.", listTitle: "Key benefits", list: ["Optimal contract terms that benefit your project", "Reduced risk and enhanced protection", "Cost savings through strategic negotiation", "Legal and regulatory compliance"] },
      { title: "Order Management", image: img("order"), text: "Keep your projects running smoothly with our order management service, which ensures timely processing and delivery.", listTitle: "Key benefits", list: ["Streamlined order processing and tracking", "On-time delivery of parts and services", "Effective inventory management", "Quick resolution of procurement issues"] },
      { title: "Quality Assurance", image: img("qualityAssurance"), text: "Get top-notch parts and materials with our quality assurance. We inspect, test and certify everything to meet your standards.", listTitle: "Key benefits", list: ["High-quality materials that meet specifications", "Reduced risk of defects and failures", "Compliance with industry standards and regulations", "Continuous improvement in procurement quality"] },
    ],
    why: [["Expertise and Experience", "Our team has extensive experience in procurement for engineering projects."], ["Comprehensive Solutions", "We handle every aspect of procurement, from vendor selection to quality assurance."], ["Cost Efficiency", "We leverage our relationships and negotiation skills to secure the best prices."], ["Reliability", "We ensure timely delivery of high-quality materials, minimising project delays."]],
    cta: "Need to improve your procurement process? Talk to us about your engineering needs. Our reliable services can help you succeed efficiently.",
    showProducts: true,
  },
  {
    id: "installation", path: "/installation", no: "03", name: "Installation Services", short: "Installation",
    tag: "Professional and reliable installation for engineering projects.",
    intro: "Our installation services guarantee flawless execution for your engineering projects. Our experts manage every step from site preparation to final testing, ensuring precise set-up and efficient operation.",
    cardImage: img("install2"), heroImages: [img("install2"), img("install1")],
    menu: "Site preparation, installation, commissioning",
    subs: [
      { title: "Site Preparation", image: img("site"), text: "To install any system smoothly, we ensure site readiness through detailed assessment and infrastructure preparation, along with proper logistics planning and safety measures.", listTitle: "Key benefits", list: ["Minimised risks and potential delays", "A solid foundation for installation", "Streamlined logistics and efficient use of resources", "A safe and compliant worksite"] },
      { title: "Equipment Installation", image: img("equipment"), text: "Our team expertly installs engineering equipment, ensuring precision and compliance with specifications. We offer detailed planning, accurate installation, seamless integration and thorough testing for optimal performance.", listTitle: "Key benefits", list: ["Expert installation by experienced technicians", "Compliance with manufacturer and industry standards", "Smooth integration with existing systems", "Optimised equipment performance"] },
      { title: "Commissioning", image: img("commission"), text: "Commissioning completes the installation, testing everything to ensure it works properly and meets standards. It includes system tests, performance checks, documentation, and client handover with training.", listTitle: "Key aspects", list: ["Systems that are fully operational and efficient", "Comprehensive documentation for future reference", "A smooth transition to operational use", "Empowered and knowledgeable staff"] },
      { title: "Training and Support", image: img("trainingSupport"), text: "We provide tailored training sessions to meet your team's needs and ensure they can operate the new systems effectively.", listTitle: "Key aspects", list: ["Enhanced knowledge and skills for your team", "Reduced downtime and maintenance issues", "Ongoing support for continuous improvement", "Access to comprehensive resource materials"] },
    ],
    why: [["Experienced Team", "Our technicians and engineers have extensive experience installing complex engineering systems."], ["Comprehensive Solutions", "We manage the entire installation from start to finish."], ["Quality and Precision", "We adhere to the highest standards of quality and precision."], ["Customer Focused", "We prioritise your needs and ensure minimal disruption."]],
    cta: "Ready for a successful installation? Contact us today to discuss your needs and discover how we can deliver your project goals reliably and efficiently.",
  },
  {
    id: "maintenance", path: "/support", no: "04", name: "Maintenance & Support", short: "Maintenance",
    tag: "Comprehensive maintenance and support for optimal performance.",
    intro: "Our maintenance and support services are designed to help you keep your engineering systems in top shape, ensuring smooth operations and equipment longevity.",
    cardImage: img("support2"), heroImages: [img("support2"), img("support1")],
    menu: "Scheduled care and 24-hour emergency repairs",
    subs: [
      { title: "Scheduled Maintenance", image: img("scheduled"), text: "Stay ahead of issues with our scheduled maintenance services, which include inspections, timely repairs and detailed documentation of all activities.", listTitle: "Key benefits", list: ["Reduced risk of unexpected breakdowns", "Prolonged equipment lifespan", "Consistent performance and efficiency", "Detailed maintenance history for future reference"] },
      { title: "Emergency Repairs", image: img("emergency"), text: "Quick fixes when issues pop up. Our team is on call 24 hours, with speedy response times to keep your systems running smoothly.", listTitle: "Key aspects", list: ["Minimised downtime and operational disruption", "Rapid resolution of unexpected issues", "Expert repair services available at any time", "Continued operation with temporary solutions when needed"] },
      { title: "Spare Parts Management", image: img("spareParts"), text: "Keep your operations running smoothly with our spare parts management services. We ensure you have the parts you need, when you need them.", listTitle: "Key benefits", list: ["Reduced downtime with readily available spare parts", "Assurance of high-quality replacements", "Cost-effective inventory management", "Smooth and efficient parts replacement"] },
      { title: "Technical Support", image: img("technicalSupport"), text: "Get expert assistance for system issues with our technical support services. Features include help desk support, on-site visits, remote monitoring and training.", listTitle: "Key aspects", list: ["Immediate access to technical expertise", "Proactive identification and resolution of issues", "Enhanced skills and knowledge for your team", "Continuous support for uninterrupted operations"] },
    ],
    why: [["Experienced Team", "Our engineers bring decades of combined experience to every project."], ["Customised Solutions", "We tailor our services to meet your specific needs."], ["Proven Track Record", "Successful projects across various industries."], ["Client-Centric Approach", "We prioritise your goals and work closely with you to achieve them."]],
    cta: "Need help maintaining optimal performance? Reach out to talk about maintenance and support.",
  },
];

export const serviceById = Object.fromEntries(services.map((s) => [s.id, s]));

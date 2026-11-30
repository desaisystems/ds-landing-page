import {
  Building2,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  ShoppingCart,
  Truck,
  Factory,
  type LucideIcon,
} from "lucide-react";

export type IndustryContent = {
  slug: string;
  name: string;
  title: string;
  cardDescription: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  icon: LucideIcon;
  introduction: string;
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  approach: string;
  outcomes: string[];
  faqs: { question: string; answer: string }[];
  relatedServiceSlugs: string[];
};

export const industries: IndustryContent[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    title: "Healthcare Software Development Solutions",
    cardDescription:
      "Connect care teams and patients with practical healthcare platforms, patient portals, telemedicine, and hospital workflows.",
    metaTitle: "Healthcare Software Development | Desai Systems",
    metaDescription:
      "Explore custom healthcare software, patient portals, telemedicine, and hospital management solutions designed around care workflows.",
    keywords: [
      "healthcare software development",
      "healthcare application development",
      "patient portal development",
      "hospital management software",
      "telemedicine platform development",
    ],
    icon: HeartPulse,
    introduction:
      "Healthcare organizations rely on dependable systems to coordinate appointments, records, staff, and patient communication. Desai Systems builds tailored healthcare software that connects these workflows and gives patients and care teams clearer digital experiences. We work with you to define the right scope, protect sensitive information, and plan integrations around your existing systems and operational requirements.",
    challenges: [
      {
        title: "Disconnected care workflows",
        description:
          "Separate tools for appointments, patient communication, and administration can create repeated data entry and make coordination harder.",
      },
      {
        title: "Digital access for patients",
        description:
          "Patients need convenient ways to request appointments, access appropriate information, and communicate with care providers.",
      },
      {
        title: "Sensitive information and integrations",
        description:
          "Healthcare software must be designed with privacy, access controls, audit needs, and the realities of existing clinical systems in mind.",
      },
    ],
    solutions: [
      {
        title: "Patient portals and mobile experiences",
        description:
          "Create secure, accessible interfaces for appointment requests, patient resources, notifications, and approved self-service workflows.",
      },
      {
        title: "Telemedicine and care coordination",
        description:
          "Build virtual-care experiences and coordination tools that help connect patients, clinicians, and administrative teams.",
      },
      {
        title: "Hospital and clinic operations",
        description:
          "Digitize selected operational workflows such as scheduling, staff coordination, service requests, and management reporting.",
      },
    ],
    approach:
      "We begin by mapping the care and administrative journeys the software needs to support. From there, we prioritize workflows, define roles and permissions, assess integration requirements, and deliver an accessible application in stages. Security and privacy considerations are addressed during architecture and development; specific regulatory obligations are confirmed with the client and relevant specialists.",
    outcomes: [
      "More consistent patient and staff workflows",
      "Convenient digital access to appropriate services",
      "A platform designed around privacy and role-based access",
      "An integration plan aligned with existing systems",
    ],
    faqs: [
      {
        question: "Can you build a patient portal for our clinic or hospital?",
        answer:
          "Yes. We can develop a patient portal around agreed workflows such as appointment requests, patient communications, and access to approved resources, with integrations scoped to your existing systems.",
      },
      {
        question: "Can a healthcare application connect to our existing systems?",
        answer:
          "Integration feasibility depends on the systems, interfaces, permissions, and data requirements involved. We assess these during discovery and define a practical integration scope before development.",
      },
      {
        question: "How do you handle healthcare privacy requirements?",
        answer:
          "Privacy and security requirements are established with your organization during discovery and reflected in the design, access controls, data handling, and testing. Compliance obligations should be validated with your legal and regulatory advisors.",
      },
    ],
    relatedServiceSlugs: [
      "web-development",
      "mobile-app-development",
      "crm-erp-solutions",
    ],
  },
  {
    slug: "finance-fintech",
    name: "Finance & FinTech",
    title: "Finance & FinTech Software Development",
    cardDescription:
      "Build financial products, payment experiences, reporting dashboards, and internal tools with clear controls and dependable workflows.",
    metaTitle: "Finance & FinTech Software Development | Desai Systems",
    metaDescription:
      "Custom finance and fintech software for payment experiences, financial dashboards, reporting, and digital financial products.",
    keywords: [
      "fintech software development",
      "finance application development",
      "financial dashboard development",
      "payment software development",
      "custom financial software",
    ],
    icon: Landmark,
    introduction:
      "Financial products need to present complex information clearly while supporting careful, traceable operations. We develop finance and fintech applications, dashboards, payment-related workflows, and business systems shaped around your users and operating model. Project scope can include integration planning, permission design, reporting, and deployment requirements identified during discovery.",
    challenges: [
      {
        title: "Complex financial workflows",
        description:
          "Manual reviews, approvals, reconciliation, and reporting can slow teams down when processes span disconnected tools.",
      },
      {
        title: "Trustworthy user experiences",
        description:
          "Customers and teams need clear status, understandable information, and predictable interactions when working with financial products.",
      },
      {
        title: "Control and traceability",
        description:
          "Financial systems benefit from carefully designed roles, approval paths, audit records, and data access boundaries.",
      },
    ],
    solutions: [
      {
        title: "Financial dashboards and reporting",
        description:
          "Bring relevant operational and financial indicators together in dashboards tailored to different team responsibilities.",
      },
      {
        title: "Payment and account workflows",
        description:
          "Develop user-facing and internal payment workflows, integrating third-party providers where supported and appropriate.",
      },
      {
        title: "Finance operations software",
        description:
          "Streamline selected processes such as requests, approvals, reconciliation support, document handling, and reporting.",
      },
    ],
    approach:
      "We translate business rules into explicit user journeys, permissions, and system states before implementation. Integration boundaries, data flows, audit needs, and failure handling are reviewed early so that financial workflows remain understandable to users and maintainable by your team. Any licensing, regulatory, or payment-network requirements are confirmed with your organization and relevant providers.",
    outcomes: [
      "Financial workflows aligned to business rules",
      "Clearer reporting and operational visibility",
      "Defined user roles, approvals, and audit trails",
      "A product architecture prepared for planned integrations",
    ],
    faqs: [
      {
        question: "Can you integrate a fintech product with a payment provider?",
        answer:
          "We can scope integrations with supported payment providers based on their APIs, your account access, compliance responsibilities, and the product requirements.",
      },
      {
        question: "Can you modernize an existing finance application?",
        answer:
          "Yes. We can assess the current application, identify usability and maintenance issues, and plan incremental improvements or a broader rebuild depending on the risks and goals.",
      },
      {
        question: "Do you provide regulatory or financial compliance certification?",
        answer:
          "No. We build software to agreed technical and operational requirements, but regulatory interpretation, certification, and legal advice must come from qualified specialists.",
      },
    ],
    relatedServiceSlugs: [
      "web-development",
      "mobile-app-development",
      "crm-erp-solutions",
    ],
  },
  {
    slug: "e-commerce",
    name: "E-Commerce",
    title: "E-Commerce Software Development Solutions",
    cardDescription:
      "Launch and grow online stores and marketplaces with connected catalogs, checkout, inventory, and order operations.",
    metaTitle: "E-Commerce Software Development | Desai Systems",
    metaDescription:
      "Custom e-commerce development for online stores and marketplaces, including product catalogs, checkout, inventory, and order workflows.",
    keywords: [
      "e-commerce software development",
      "e-commerce website development",
      "online marketplace development",
      "custom online store development",
      "e-commerce integration",
    ],
    icon: ShoppingCart,
    introduction:
      "An effective commerce platform connects the shopping experience with the work behind every order. Desai Systems develops online stores, marketplaces, and commerce applications that can bring product discovery, checkout, inventory, fulfillment, and customer support into a coherent experience. We tailor the platform to your catalog, business model, integrations, and expected growth.",
    challenges: [
      {
        title: "Friction across the buying journey",
        description:
          "Confusing navigation, slow pages, or unexpected checkout steps can make it harder for customers to complete a purchase.",
      },
      {
        title: "Disconnected commerce operations",
        description:
          "Catalog, inventory, order, and fulfillment information can become inconsistent when systems do not share the right data.",
      },
      {
        title: "Changing business requirements",
        description:
          "New product lines, sales channels, promotions, and business models can outgrow a store that was not designed for extension.",
      },
    ],
    solutions: [
      {
        title: "Online stores and marketplaces",
        description:
          "Deliver responsive shopping experiences with product discovery, account features, reviews, and seller or catalog workflows as needed.",
      },
      {
        title: "Checkout and payment integrations",
        description:
          "Design a clear purchase flow and connect suitable payment providers, shipping services, and tax tools based on the project scope.",
      },
      {
        title: "Inventory and order management",
        description:
          "Create operational views and integrations that help teams manage stock, order status, returns, and fulfillment activities.",
      },
    ],
    approach:
      "We start with the commerce model, customer journey, catalog structure, and operational systems. The team then prioritizes the storefront and admin workflows, defines integrations, and builds for usability, performance, and maintainable product management. Analytics and search visibility can be planned into the experience without making unsupported promises about conversion or rankings.",
    outcomes: [
      "A shopping journey shaped around your customers",
      "Connected catalog, order, and fulfillment workflows",
      "A flexible foundation for new products and channels",
      "Easier day-to-day store administration",
    ],
    faqs: [
      {
        question: "Can you build a custom online store or marketplace?",
        answer:
          "Yes. We can build a store or marketplace tailored to your catalog, customer journeys, seller model, operations, and third-party integrations.",
      },
      {
        question: "Can you connect an e-commerce website to inventory or accounting software?",
        answer:
          "We can assess and implement integrations where suitable APIs or other supported interfaces are available. The integration scope depends on the systems and data flows involved.",
      },
      {
        question: "Should we choose custom development or a hosted commerce platform?",
        answer:
          "The right choice depends on your budget, desired flexibility, integrations, operating model, and maintenance capacity. We can help compare options during discovery.",
      },
    ],
    relatedServiceSlugs: [
      "ecommerce-development",
      "web-development",
      "cloud-solutions",
    ],
  },
  {
    slug: "education",
    name: "Education",
    title: "Education Software & E-Learning Development",
    cardDescription:
      "Support learners and educators with learning platforms, student portals, assessments, and education administration software.",
    metaTitle: "Education Software Development | Desai Systems",
    metaDescription:
      "Education software development for learning management systems, e-learning, student portals, assessments, and school workflows.",
    keywords: [
      "education software development",
      "learning management system development",
      "e-learning platform development",
      "student portal development",
      "education app development",
    ],
    icon: GraduationCap,
    introduction:
      "Education technology should make learning and administration more accessible without adding unnecessary complexity for teachers, students, or staff. We build learning platforms, student portals, assessment tools, and education management applications that reflect your teaching model, user roles, content needs, and delivery environment.",
    challenges: [
      {
        title: "Learning across devices and schedules",
        description:
          "Learners need dependable access to course materials and activities across different devices, locations, and study routines.",
      },
      {
        title: "Managing courses and learner progress",
        description:
          "Educators need practical ways to organize content, communicate with learners, assess work, and understand progress.",
      },
      {
        title: "Administrative coordination",
        description:
          "Enrollment, scheduling, notices, and records can create avoidable effort when information is spread across tools.",
      },
    ],
    solutions: [
      {
        title: "Learning management systems",
        description:
          "Organize courses, learning resources, assignments, progress tracking, and role-based learning experiences.",
      },
      {
        title: "Student and educator portals",
        description:
          "Provide focused spaces for schedules, updates, resources, requests, and communication between learners and institutions.",
      },
      {
        title: "Assessment and education workflows",
        description:
          "Support quizzes, submissions, feedback, certificates, and selected academic administration processes.",
      },
    ],
    approach:
      "We map the learning experience for students, educators, and administrators, then define content structures, accessibility needs, permissions, and reporting. Delivery is organized around usable milestones so educators can review the experience early and course teams can plan content migration and training.",
    outcomes: [
      "Accessible learning experiences across devices",
      "More organized course and learner workflows",
      "Clearer communication between learners and educators",
      "Administration tools shaped around institutional processes",
    ],
    faqs: [
      {
        question: "Can you develop a learning management system?",
        answer:
          "Yes. We can build an LMS with course management, learning materials, assignments, progress tracking, roles, and integrations based on your requirements.",
      },
      {
        question: "Can an education platform support mobile users?",
        answer:
          "Yes. We design responsive web applications and can also develop mobile apps when the user experience or device capabilities call for a dedicated application.",
      },
      {
        question: "Can you migrate content from an existing learning platform?",
        answer:
          "Content migration can be included after we review the current platform, export options, content formats, user records, and the destination structure.",
      },
    ],
    relatedServiceSlugs: [
      "web-development",
      "mobile-app-development",
      "saas-product-development",
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    title: "Manufacturing Software & ERP Solutions",
    cardDescription:
      "Coordinate production, inventory, quality, and supply-chain workflows with manufacturing software designed around your operations.",
    metaTitle: "Manufacturing Software Development | Desai Systems",
    metaDescription:
      "Custom manufacturing software for production planning, ERP workflows, inventory, quality processes, and supply-chain visibility.",
    keywords: [
      "manufacturing software development",
      "manufacturing ERP software",
      "production management software",
      "factory workflow automation",
      "manufacturing inventory software",
    ],
    icon: Factory,
    introduction:
      "Manufacturers manage connected processes across planning, production, procurement, inventory, quality, and delivery. Custom software can make information easier to coordinate across these teams and systems. We build manufacturing applications and integrations around the workflows, reporting needs, and operational constraints identified with your team.",
    challenges: [
      {
        title: "Limited production visibility",
        description:
          "Teams may rely on manual updates or disconnected records to understand work-in-progress, capacity, and delays.",
      },
      {
        title: "Inventory and procurement coordination",
        description:
          "Stock levels, purchase requirements, and supplier information can be difficult to reconcile across departments.",
      },
      {
        title: "Inconsistent operational data",
        description:
          "When production, quality, and planning use separate systems, reporting and decision-making can become slower.",
      },
    ],
    solutions: [
      {
        title: "Production planning and tracking",
        description:
          "Coordinate work orders, production stages, schedules, and operational updates through a system built for your process.",
      },
      {
        title: "ERP and inventory workflows",
        description:
          "Connect relevant purchasing, inventory, order, and finance workflows, including integrations with existing ERP platforms.",
      },
      {
        title: "Quality and operational reporting",
        description:
          "Support inspection records, issue tracking, operational dashboards, and reporting defined by your manufacturing teams.",
      },
    ],
    approach:
      "We work with stakeholders to document production flows, system touchpoints, data ownership, and exception handling. The implementation plan accounts for operational continuity, existing equipment or software interfaces, permissions, and phased rollout so teams can validate changes against real work.",
    outcomes: [
      "A shared view of selected production activities",
      "More consistent inventory and work-order workflows",
      "Operational reporting aligned to team responsibilities",
      "An integration roadmap for existing business systems",
    ],
    faqs: [
      {
        question: "Can you build custom ERP software for a manufacturer?",
        answer:
          "Yes. We can build or extend ERP workflows for manufacturing, inventory, purchasing, order management, and reporting based on your operating requirements.",
      },
      {
        question: "Can manufacturing software integrate with machines or existing ERP systems?",
        answer:
          "Potential integrations depend on available protocols, APIs, vendor access, and equipment capabilities. We assess these constraints before confirming a technical approach.",
      },
      {
        question: "Can you modernize one manufacturing workflow at a time?",
        answer:
          "Yes. A phased approach can focus first on a well-defined workflow, validate it with users, and then expand based on operational priorities.",
      },
    ],
    relatedServiceSlugs: [
      "crm-erp-solutions",
      "cloud-solutions",
      "web-development",
    ],
  },
  {
    slug: "logistics",
    name: "Logistics",
    title: "Logistics & Supply Chain Software Development",
    cardDescription:
      "Improve coordination across dispatch, fleet, warehouse, shipment tracking, and delivery operations with connected software.",
    metaTitle: "Logistics Software Development | Desai Systems",
    metaDescription:
      "Custom logistics software for fleet tracking, warehouse operations, dispatch, shipment visibility, and delivery management.",
    keywords: [
      "logistics software development",
      "fleet management software",
      "warehouse management software",
      "shipment tracking system",
      "delivery management software",
    ],
    icon: Truck,
    introduction:
      "Logistics teams coordinate people, vehicles, facilities, shipments, and changing delivery conditions. Purpose-built applications can bring operational updates into one place, help teams manage exceptions, and give customers or partners clearer status information. We develop logistics platforms around your routes, workflows, integrations, and the devices used by your teams.",
    challenges: [
      {
        title: "Scattered shipment information",
        description:
          "Dispatchers, drivers, warehouse teams, and customers can work from different updates when tracking information is fragmented.",
      },
      {
        title: "Dynamic dispatch and routing",
        description:
          "Changing availability, delivery windows, and service constraints make it difficult to coordinate day-to-day assignments.",
      },
      {
        title: "Warehouse and delivery handoffs",
        description:
          "Manual handoffs between storage, dispatch, and delivery can create delays or unclear responsibility for exceptions.",
      },
    ],
    solutions: [
      {
        title: "Fleet and field applications",
        description:
          "Equip operations teams and drivers with tools for assignments, status updates, proof of delivery, and task communication.",
      },
      {
        title: "Warehouse and dispatch software",
        description:
          "Coordinate receiving, inventory movements, picking, dispatch, and exception handling through tailored workflows.",
      },
      {
        title: "Shipment visibility and customer portals",
        description:
          "Share appropriate shipment status, notifications, and delivery information with customers and business partners.",
      },
    ],
    approach:
      "We document shipment lifecycles, operational roles, devices, and existing transport or warehouse systems. The solution is then designed around reliable status transitions, offline or low-connectivity considerations where needed, integration boundaries, and reports that help teams respond to exceptions.",
    outcomes: [
      "Clearer status across dispatch and delivery handoffs",
      "Field tools tailored to driver and operations needs",
      "More structured warehouse and shipment workflows",
      "Customer visibility based on the information you choose to share",
    ],
    faqs: [
      {
        question: "Can you create a fleet tracking application?",
        answer:
          "Yes. We can build fleet applications and dashboards, with location or telematics integrations scoped to the hardware, data providers, and permissions available to your business.",
      },
      {
        question: "Can drivers use the logistics app on mobile devices?",
        answer:
          "Yes. We can build mobile applications or responsive field tools for tasks such as assignments, delivery updates, communication, and proof of delivery.",
      },
      {
        question: "Can the platform connect with our warehouse or transport systems?",
        answer:
          "We can evaluate integrations with your current systems during discovery and define data exchange, synchronization, and exception-handling requirements.",
      },
    ],
    relatedServiceSlugs: [
      "mobile-app-development",
      "web-development",
      "cloud-solutions",
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    title: "Real Estate Software & Property Management Solutions",
    cardDescription:
      "Manage property listings, inquiries, tenant interactions, and portfolio workflows with connected real estate software.",
    metaTitle: "Real Estate Software Development | Desai Systems",
    metaDescription:
      "Real estate software development for property portals, CRM, listings, tenant workflows, and property management systems.",
    keywords: [
      "real estate software development",
      "property management software",
      "real estate CRM development",
      "property portal development",
      "real estate application development",
    ],
    icon: Building2,
    introduction:
      "Property businesses handle listings, inquiries, viewings, transactions, tenants, and ongoing asset operations. We create real estate platforms that organize these activities and make important information easier to find for agents, owners, tenants, and prospective buyers. The right feature set depends on your portfolio, business model, and existing listing or accounting systems.",
    challenges: [
      {
        title: "Managing property information",
        description:
          "Outdated or duplicated listing details can make it harder for teams and customers to find accurate property information.",
      },
      {
        title: "Following up on inquiries",
        description:
          "Leads and viewing requests may be missed when conversations and follow-ups are scattered across channels.",
      },
      {
        title: "Coordinating ongoing property operations",
        description:
          "Maintenance requests, documents, tenant communication, and portfolio reporting can require repeated manual coordination.",
      },
    ],
    solutions: [
      {
        title: "Property portals and listing platforms",
        description:
          "Publish and manage property data with search, filters, inquiry flows, and tools for agents or administrators.",
      },
      {
        title: "Real estate CRM and lead management",
        description:
          "Organize inquiries, follow-ups, appointments, and client relationships across the sales or leasing process.",
      },
      {
        title: "Property and tenant management",
        description:
          "Coordinate tenant requests, documents, maintenance workflows, and portfolio information through a shared platform.",
      },
    ],
    approach:
      "We clarify who will use the platform, how property information is created and approved, and which actions need to be tracked. Search, permissions, document handling, communications, and third-party integrations are then planned around your portfolio and day-to-day operations.",
    outcomes: [
      "More consistent property listing workflows",
      "Organized lead follow-up and viewing coordination",
      "A shared space for selected tenant and maintenance processes",
      "Property information structured for useful search and reporting",
    ],
    faqs: [
      {
        question: "Can you build a property listing portal?",
        answer:
          "Yes. We can develop a property portal with listing management, search and filters, inquiry flows, and administrative tools tailored to your business.",
      },
      {
        question: "Can a real estate CRM integrate with our website?",
        answer:
          "Yes, subject to the website and CRM interfaces available. We can scope lead capture, synchronization, and follow-up workflows during discovery.",
      },
      {
        question: "Can you create software for property and tenant management?",
        answer:
          "We can build workflows for property records, tenant requests, documents, maintenance coordination, and reporting based on your portfolio and processes.",
      },
    ],
    relatedServiceSlugs: [
      "web-development",
      "crm-erp-solutions",
      "mobile-app-development",
    ],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    title: "Hospitality & Hotel Management Software",
    cardDescription:
      "Support reservations, guest communication, hotel operations, and service teams with hospitality software built for your workflows.",
    metaTitle: "Hospitality Software Development | Desai Systems",
    metaDescription:
      "Hospitality software for hotel management, booking platforms, guest experiences, reservations, and service operations.",
    keywords: [
      "hospitality software development",
      "hotel management software",
      "hotel booking platform development",
      "hospitality app development",
      "reservation management software",
    ],
    icon: Hotel,
    introduction:
      "Hospitality businesses need to coordinate reservations, guest requests, staff, rooms, and services while keeping the guest experience simple. We develop booking platforms and hotel or hospitality applications that connect selected guest-facing journeys with the operational tools behind them. Solutions can be tailored for hotels, restaurants, venues, and other service operators.",
    challenges: [
      {
        title: "Reservation and availability coordination",
        description:
          "Teams need current availability and reservation details across channels to reduce confusion and manual updates.",
      },
      {
        title: "Guest communication across the stay",
        description:
          "Requests and updates can be difficult to track when they arrive through different channels or reach multiple teams.",
      },
      {
        title: "Service operations and handoffs",
        description:
          "Housekeeping, front desk, food service, and maintenance teams need clear task ownership and timely updates.",
      },
    ],
    solutions: [
      {
        title: "Booking and reservation platforms",
        description:
          "Create guest-friendly booking experiences with availability, reservation management, and integrations scoped to your systems.",
      },
      {
        title: "Guest apps and digital services",
        description:
          "Offer digital access to information, requests, itineraries, or services based on your guest experience strategy.",
      },
      {
        title: "Hotel and hospitality operations",
        description:
          "Coordinate staff tasks, service requests, room or venue workflows, and operational reporting through tailored software.",
      },
    ],
    approach:
      "We map the guest journey alongside the staff workflows that support it, from booking through service and follow-up. Integration needs, availability rules, roles, and exception handling are planned before development, with attention to the operational realities of busy service environments.",
    outcomes: [
      "A more coherent reservation and guest-service journey",
      "Clearer task coordination between hospitality teams",
      "Digital services aligned to your brand and operating model",
      "Operational data organized for management review",
    ],
    faqs: [
      {
        question: "Can you build a hotel booking website or app?",
        answer:
          "Yes. We can build booking experiences with availability, room or service information, and reservation workflows, integrating existing systems where supported.",
      },
      {
        question: "Can hospitality software handle guest service requests?",
        answer:
          "Yes. Guest requests can be routed to the appropriate teams, tracked through completion, and surfaced in operational dashboards based on your workflow.",
      },
      {
        question: "Can the platform connect with existing hotel systems?",
        answer:
          "We can assess property-management, channel, payment, and other system integrations based on vendor interfaces, access, and your business requirements.",
      },
    ],
    relatedServiceSlugs: [
      "web-development",
      "mobile-app-development",
      "cloud-solutions",
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}

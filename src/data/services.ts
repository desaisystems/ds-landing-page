import {
  BrainCircuit,
  Blocks,
  CloudCog,
  CodeXml,
  Files,
  Smartphone,
  Store,
  Workflow,
  PanelsTopLeft,
  type LucideIcon,
} from "lucide-react";
import { siteAssets } from "@/data/assets";

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceContent = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  exampleEngagement?: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  introduction: string;
  solutions: { title: string; description: string }[];
  capabilities: { title: string; description: string }[];
  projectDeliverables: { title: string; description: string }[];
  engineeringConsiderations: { title: string; description: string }[];
  outcomes: string[];
  process: { title: string; description: string }[];
  faqs: ServiceFaq[];
};

export const services: ServiceContent[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    summary:
      "High-performance, responsive websites and web applications built around your users, business goals, and future growth.",
    exampleEngagement:
      "Example: replace a spreadsheet-based quote process with a responsive customer portal that validates requests, routes approvals, and gives staff a searchable record.",
    icon: CodeXml,
    image: siteAssets.services.webDevelopment,
    imageAlt:
      "Illustration of a responsive website with a desktop browser and mobile layout",
    metaTitle: "Web Development Services | Desai Systems",
    metaDescription:
      "Plan and build responsive websites and custom web applications with Desai Systems. Serving businesses in Gujarat, across India, and worldwide remotely.",
    keywords: [
      "web development services",
      "custom web application development",
      "responsive website development",
      "business website development",
      "web development company Gujarat",
    ],
    introduction:
      "Your website or web application is often the first way a customer experiences your business. We design and engineer fast, responsive web products that make it easier for people to understand your offer, complete important tasks, and return. Our team works with you from requirements and interface planning through development, launch, and ongoing improvements. Whether you need a new company website, a customer portal, or a more complex business application, the solution is shaped around real user needs rather than a one-size-fits-all template.",
    solutions: [
      {
        title: "Marketing and company websites",
        description:
          "Present your services, expertise, and contact options in a structured website that your team can maintain and visitors can navigate across devices.",
      },
      {
        title: "Customer and partner portals",
        description:
          "Give users a secure place to access account information, submit requests, review updates, or complete tasks related to your service.",
      },
      {
        title: "Dashboards and internal tools",
        description:
          "Bring operational information and repeatable workflows into browser-based tools designed for the people who use them.",
      },
      {
        title: "Product and subscription experiences",
        description:
          "Create web interfaces for digital products, from onboarding and account management to the core features customers use.",
      },
    ],
    capabilities: [
      {
        title: "Business and marketing websites",
        description:
          "Build accessible, mobile-first websites that clearly explain your services, strengthen your brand, and guide visitors toward meaningful actions.",
      },
      {
        title: "Custom web applications",
        description:
          "Create browser-based tools, dashboards, customer portals, and workflow applications that fit how your team and customers actually work.",
      },
      {
        title: "Front-end and back-end engineering",
        description:
          "Connect clear, responsive interfaces to dependable APIs, databases, and integrations using a maintainable application architecture.",
      },
      {
        title: "Performance and technical SEO foundations",
        description:
          "Consider page speed, semantic structure, metadata, accessibility, and crawlability as part of implementation—not as last-minute additions.",
      },
    ],
    projectDeliverables: [
      {
        title: "Requirements and page or feature map",
        description:
          "A documented view of the agreed scope, key pages or application areas, integrations, and acceptance expectations.",
      },
      {
        title: "Responsive interface and application",
        description:
          "Implemented layouts and interactions for the agreed screens, connected to the required content, data, and services.",
      },
      {
        title: "Tested release candidate",
        description:
          "Review of agreed user journeys, responsive behavior, and error states before preparing the application for launch.",
      },
      {
        title: "Deployment handover",
        description:
          "Launch notes and project documentation covering the delivered scope and practical next steps for maintenance.",
      },
    ],
    engineeringConsiderations: [
      {
        title: "Performance and loading behavior",
        description:
          "Page weight, images, fonts, and client-side code are considered in relation to the experience and functionality the site needs.",
      },
      {
        title: "Accessibility and semantic structure",
        description:
          "Meaningful headings, labels, keyboard behavior, and readable contrast help make important journeys easier to use.",
      },
      {
        title: "Search and share previews",
        description:
          "Page structure, metadata, canonical URLs, and social-sharing details can be included as part of the implementation scope.",
      },
      {
        title: "Security and maintainability",
        description:
          "Data access, third-party integrations, dependencies, and ownership boundaries are reviewed against the application requirements.",
      },
    ],
    outcomes: [
      "A responsive experience across mobile, tablet, and desktop screens.",
      "A maintainable codebase with a structure suited to your product roadmap.",
      "Clear calls to action and user journeys based on your business goals.",
      "A launch plan that includes testing, analytics readiness, and handover.",
    ],
    process: [
      {
        title: "Discover",
        description:
          "Align on users, requirements, existing systems, scope, and what success should look like.",
      },
      {
        title: "Plan and design",
        description:
          "Shape the information architecture, key user journeys, responsive layouts, and technical approach.",
      },
      {
        title: "Build and test",
        description:
          "Develop in manageable stages, review progress with you, and test key flows across supported devices.",
      },
      {
        title: "Launch and improve",
        description:
          "Prepare deployment, provide a clear handover, and prioritize future improvements using real feedback.",
      },
    ],
    faqs: [
      {
        question: "Can you build a website as well as a web application?",
        answer:
          "Yes. We can develop marketing websites, interactive web applications, customer portals, and dashboards. The project scope and architecture depend on the features and users you need to support.",
      },
      {
        question: "Will the website work on mobile devices?",
        answer:
          "Responsive behavior is considered throughout the design and development process so layouts and interactions work across mobile, tablet, and desktop sizes.",
      },
      {
        question: "Do you work with businesses in Gujarat?",
        answer:
          "Yes. We work remotely with businesses in Ahmedabad, Vadodara, Anand, Nadiad, and across Gujarat, as well as with clients elsewhere in India and internationally. We do not claim to have a local office in those cities.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile App Development",
    summary:
      "Native and cross-platform Android and iOS applications designed for useful features, reliable performance, and a thoughtful user experience.",
    exampleEngagement:
      "Example: give field staff an offline-ready app for assignments, inspections, photo capture, and synchronized status updates.",
    icon: Smartphone,
    image: siteAssets.services.mobileAppDevelopment,
    imageAlt:
      "Illustration of Android and iOS mobile application screens and app interface components",
    metaTitle: "Mobile App Development for iOS and Android | Desai Systems",
    metaDescription:
      "Develop Android and iOS apps with product planning, interface design, engineering, and testing. Remote app development across Gujarat and worldwide.",
    keywords: [
      "mobile app development",
      "Android app development",
      "iOS app development",
      "cross-platform mobile apps",
      "mobile application development Gujarat",
    ],
    introduction:
      "A successful mobile app starts with a clear reason for users to install and keep using it. We help turn that purpose into a practical product plan, intuitive screen flows, and a dependable application for Android, iOS, or both. From an early-stage MVP to a feature-rich companion for an existing service, we consider usability, device behavior, performance, data handling, and future maintenance together. You stay involved through regular reviews, so product decisions remain connected to your customers and business priorities.",
    solutions: [
      {
        title: "Customer-facing mobile apps",
        description:
          "Bring your service to a mobile experience with focused navigation, account journeys, notifications, and features relevant to your users.",
      },
      {
        title: "Mobile tools for field teams",
        description:
          "Support on-the-go tasks such as viewing assignments, recording updates, and accessing job information from a phone or tablet.",
      },
      {
        title: "Booking and service applications",
        description:
          "Help users discover services, request or manage bookings, and receive relevant updates through a clear app journey.",
      },
      {
        title: "MVPs and companion apps",
        description:
          "Validate a focused product idea or extend an existing web service with a mobile application connected to its APIs.",
      },
    ],
    capabilities: [
      {
        title: "Android and iOS applications",
        description:
          "Build mobile experiences for the platforms your audience uses, with platform-aware interactions and a consistent product experience.",
      },
      {
        title: "Cross-platform app development",
        description:
          "Evaluate shared-code approaches when they fit your product, delivery goals, and the device capabilities your features require.",
      },
      {
        title: "App interfaces and user journeys",
        description:
          "Map onboarding, navigation, account, and core task flows so people can understand and use the app with less friction.",
      },
      {
        title: "API integration and app testing",
        description:
          "Connect mobile apps to existing services and test important flows across devices, network conditions, and app states.",
      },
    ],
    projectDeliverables: [
      {
        title: "Platform and scope recommendations",
        description:
          "An agreed initial feature set and implementation direction based on your users, device needs, and release priorities.",
      },
      {
        title: "Mobile screen flows and interface",
        description:
          "Designed screens and interactions for onboarding, navigation, core tasks, and important app states.",
      },
      {
        title: "Application and service integrations",
        description:
          "The agreed app functionality connected to required APIs, with clear handling of loading, failure, and success states.",
      },
      {
        title: "Test and release handover",
        description:
          "A review of agreed device scenarios plus release notes and documentation for the delivered app scope.",
      },
    ],
    engineeringConsiderations: [
      {
        title: "Platform fit",
        description:
          "Native or cross-platform implementation is considered against required device capabilities, user experience, and maintenance needs.",
      },
      {
        title: "Network and app states",
        description:
          "Connectivity changes, loading, empty, retry, and error states are planned for the workflows in scope.",
      },
      {
        title: "Permissions and user data",
        description:
          "Device permissions and personal data use should be limited to what the app features need and clearly explained to users.",
      },
      {
        title: "Device and release testing",
        description:
          "Representative screen sizes, operating system behavior, and app-store submission requirements are considered during release planning.",
      },
    ],
    outcomes: [
      "A product scope focused on user needs and essential launch features.",
      "Consistent, accessible interfaces designed for smaller screens.",
      "Thoughtful handling of loading, offline, error, and empty states.",
      "A release-ready application with a practical maintenance plan.",
    ],
    process: [
      {
        title: "Product discovery",
        description:
          "Identify user groups, primary use cases, platform needs, integrations, and a focused first release.",
      },
      {
        title: "Experience design",
        description:
          "Create screen flows and interface designs, then validate the direction before implementation.",
      },
      {
        title: "Development and quality checks",
        description:
          "Build app features in stages, connect required services, and test behavior on representative devices.",
      },
      {
        title: "Release and support",
        description:
          "Prepare store-ready releases, document key decisions, and plan ongoing updates and fixes.",
      },
    ],
    faqs: [
      {
        question: "Can you build an app for both Android and iOS?",
        answer:
          "Yes. We can discuss native and cross-platform options for Android and iOS. The right approach depends on the product experience, integrations, device features, and long-term plans.",
      },
      {
        question: "Can you help plan an MVP mobile app?",
        answer:
          "Yes. We can help prioritize the smallest useful set of features for an initial release, then structure the app so future capabilities can be evaluated and added deliberately.",
      },
      {
        question: "Can we work together remotely from Gujarat?",
        answer:
          "Yes. We collaborate remotely with teams in Ahmedabad, Vadodara, Anand, Nadiad, and other Gujarat locations, as well as across India and internationally.",
      },
    ],
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    shortTitle: "Cloud Solutions",
    summary:
      "Cloud infrastructure, migration, deployment, and DevOps practices designed to make your applications easier to operate and scale.",
    exampleEngagement:
      "Example: containerize an existing web application, separate staging and production, and add repeatable deployments with health and error monitoring.",
    icon: CloudCog,
    image: siteAssets.services.cloudSolutions,
    imageAlt:
      "Illustration of cloud infrastructure connected to application services and data",
    metaTitle: "Cloud Solutions and DevOps Services | Desai Systems",
    metaDescription:
      "Plan cloud migration, infrastructure, deployment, and DevOps services with our remote team for Gujarat, India, and worldwide.",
    keywords: [
      "cloud solutions",
      "cloud migration services",
      "cloud infrastructure",
      "DevOps services",
      "cloud deployment Gujarat",
    ],
    introduction:
      "Cloud adoption should make your software more dependable and manageable—not add complexity without a clear benefit. We help review your current application and operational needs, plan a suitable hosting and deployment approach, and improve the path from code changes to production. Whether you are moving an existing workload, preparing a new product for launch, or looking to improve reliability, we focus on clear architecture, secure defaults, observable systems, and an operating model your team can understand.",
    solutions: [
      {
        title: "Cloud readiness and architecture",
        description:
          "Assess an application and its constraints to plan environments, managed services, and operating responsibilities before a move or launch.",
      },
      {
        title: "Application and data migration",
        description:
          "Plan the order, dependencies, validation, and transition steps involved in moving agreed workloads to a cloud environment.",
      },
      {
        title: "Release and deployment workflows",
        description:
          "Improve how changes are built, checked, and deployed so teams can understand releases and reduce avoidable manual steps.",
      },
      {
        title: "Monitoring and reliability improvements",
        description:
          "Add operational visibility and review recovery practices for the services and workloads included in the project.",
      },
    ],
    capabilities: [
      {
        title: "Cloud architecture and hosting",
        description:
          "Plan environments and application services around workload requirements, expected usage, reliability, and operational capability.",
      },
      {
        title: "Cloud migration planning",
        description:
          "Assess existing applications and dependencies, identify migration risks, and organize a phased path to a suitable cloud environment.",
      },
      {
        title: "Deployment automation and DevOps",
        description:
          "Improve repeatability with build, test, and deployment workflows that reduce avoidable manual steps and make releases easier to review.",
      },
      {
        title: "Monitoring and operational readiness",
        description:
          "Plan logging, health checks, alerts, backups, and recovery practices so teams have a clearer view of application operations.",
      },
    ],
    projectDeliverables: [
      {
        title: "Current-state assessment",
        description:
          "A summary of relevant workloads, dependencies, constraints, operational risks, and migration or deployment requirements.",
      },
      {
        title: "Target architecture and implementation plan",
        description:
          "A documented proposed setup with environments, service boundaries, assumptions, and an ordered delivery approach.",
      },
      {
        title: "Infrastructure and deployment changes",
        description:
          "The agreed cloud configuration and release workflow, implemented and reviewed against the project scope.",
      },
      {
        title: "Operations and recovery notes",
        description:
          "Practical handover information for monitoring, backups, common operational tasks, and agreed recovery procedures.",
      },
    ],
    engineeringConsiderations: [
      {
        title: "Identity and access",
        description:
          "Cloud permissions and secrets handling should follow the responsibilities and access boundaries agreed for the team.",
      },
      {
        title: "Reliability and recovery",
        description:
          "Health checks, backups, recovery expectations, and failure handling are considered according to workload importance.",
      },
      {
        title: "Observability",
        description:
          "Logs, metrics, and alerts should help the people responsible understand system health and investigate relevant failures.",
      },
      {
        title: "Cost awareness",
        description:
          "Service choices and resource use should be reviewed against expected workloads, budget constraints, and ongoing ownership.",
      },
    ],
    outcomes: [
      "A cloud plan tied to application requirements and team capabilities.",
      "More consistent deployments and clearer release procedures.",
      "Improved visibility into application health and operational issues.",
      "Documented infrastructure decisions and next steps for maintenance.",
    ],
    process: [
      {
        title: "Assess",
        description:
          "Review workloads, dependencies, constraints, security needs, current hosting, and operational pain points.",
      },
      {
        title: "Design",
        description:
          "Compare practical architecture and migration options against reliability, maintainability, and budget considerations.",
      },
      {
        title: "Implement",
        description:
          "Configure environments, improve deployment workflows, and move or release application components in manageable stages.",
      },
      {
        title: "Observe and refine",
        description:
          "Validate production behavior, document operations, and identify improvements based on system signals and team feedback.",
      },
    ],
    faqs: [
      {
        question: "Can you help migrate an existing application to the cloud?",
        answer:
          "Yes. We can assess the application and its dependencies, discuss migration options, and plan a phased implementation that fits your technical and operational requirements.",
      },
      {
        question: "Do cloud projects include DevOps and deployment automation?",
        answer:
          "They can. The scope may include deployment pipelines, environment configuration, monitoring, and operational documentation, depending on your current setup and goals.",
      },
      {
        question: "Do you provide cloud services remotely in Gujarat?",
        answer:
          "Yes. Cloud planning and implementation can be delivered remotely for businesses in Ahmedabad, Vadodara, Anand, Nadiad, and throughout Gujarat, India, and worldwide.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    summary:
      "User-centered product design that makes digital experiences easier to understand, navigate, and use.",
    exampleEngagement:
      "Example: map a self-service onboarding journey, test the highest-friction screens, and deliver a tested interface specification for development.",
    icon: PanelsTopLeft,
    image: siteAssets.services.uiUxDesign,
    imageAlt:
      "Illustration of interface wireframes, color swatches, and a product design canvas",
    metaTitle: "UI/UX Design Services for Digital Products | Desai Systems",
    metaDescription:
      "Improve app and website usability with user flows, wireframes, accessible UI design, and remote collaboration across Gujarat and worldwide.",
    keywords: [
      "UI UX design services",
      "web application UX design",
      "mobile app UI design",
      "product design services",
      "UI UX design Gujarat",
    ],
    introduction:
      "Good product design helps people recognize what they can do, understand what happens next, and complete important tasks with confidence. We combine user journeys, information structure, interaction patterns, and visual design to make websites and applications more coherent. Design work can support a new product or help identify friction in an existing experience. We collaborate with your stakeholders and development team so the final designs are useful to users and practical to build.",
    solutions: [
      {
        title: "New product experience design",
        description:
          "Shape the navigation, screen flows, and interface direction for a new website, application, or digital product.",
      },
      {
        title: "Website and application redesign",
        description:
          "Review existing journeys and develop a clearer design direction while accounting for current features and technical constraints.",
      },
      {
        title: "Mobile and responsive interface systems",
        description:
          "Create layouts and reusable components that adapt to the devices and contexts where customers use your product.",
      },
      {
        title: "Product design handoff",
        description:
          "Prepare interaction details, component states, and design references to support collaboration with implementation teams.",
      },
    ],
    capabilities: [
      {
        title: "User journeys and information architecture",
        description:
          "Organize content and map important tasks so navigation and product structure reflect how people look for information and complete work.",
      },
      {
        title: "Wireframes and interaction design",
        description:
          "Explore page layouts and interactions early, making it easier to discuss structure before committing to detailed visual styling.",
      },
      {
        title: "Responsive interface design",
        description:
          "Design reusable components and layouts for the screen sizes and contexts your customers use.",
      },
      {
        title: "Accessibility-minded design reviews",
        description:
          "Consider readable contrast, clear labels, keyboard interactions, and inclusive patterns as part of the design process.",
      },
    ],
    projectDeliverables: [
      {
        title: "Experience and user-flow maps",
        description:
          "A shared view of the main user journeys, navigation, tasks, and decision points included in the design scope.",
      },
      {
        title: "Wireframes and screen layouts",
        description:
          "Structure-first layouts that make content hierarchy and important interactions easier to review.",
      },
      {
        title: "Responsive interface designs",
        description:
          "High-fidelity screens and reusable patterns for the agreed device sizes and states.",
      },
      {
        title: "Design handoff references",
        description:
          "Organized design files and interaction notes that help developers understand components and intended behavior.",
      },
    ],
    engineeringConsiderations: [
      {
        title: "Usability assumptions",
        description:
          "Design decisions should be linked to known user needs or identified assumptions that can be validated.",
      },
      {
        title: "Accessibility",
        description:
          "Contrast, readable text, focus visibility, labels, and interaction patterns are considered in the designs.",
      },
      {
        title: "Responsive behavior",
        description:
          "Layouts should adapt to different screen sizes and content lengths, rather than only scaling a desktop canvas.",
      },
      {
        title: "Implementation feasibility",
        description:
          "Component reuse, content variation, states, and technical constraints are reviewed with the delivery team.",
      },
    ],
    outcomes: [
      "Clearer navigation, content hierarchy, and task flows.",
      "Consistent interface patterns that support product growth.",
      "Design files and interaction details that developers can use.",
      "More opportunities to spot usability questions before implementation.",
    ],
    process: [
      {
        title: "Understand",
        description:
          "Discuss the audience, product goals, current experience, constraints, and questions the design needs to answer.",
      },
      {
        title: "Structure",
        description:
          "Map user journeys, navigation, key states, and low-fidelity layouts for important screens.",
      },
      {
        title: "Design and review",
        description:
          "Develop visual direction and responsive interface patterns, then review them with your stakeholders.",
      },
      {
        title: "Handoff and iterate",
        description:
          "Prepare implementation-ready details and refine the design as development and user feedback reveal new needs.",
      },
    ],
    faqs: [
      {
        question: "Do you design both websites and mobile apps?",
        answer:
          "Yes. We can work on websites, web applications, and mobile product interfaces, adapting layouts and interactions to the intended platform.",
      },
      {
        question: "Can you redesign an existing product?",
        answer:
          "Yes. We can review the current experience, identify areas to improve, and plan a redesign that accounts for existing users, functionality, and technical constraints.",
      },
      {
        question: "Can UI/UX design be done remotely for Gujarat businesses?",
        answer:
          "Yes. We work remotely with businesses in Ahmedabad, Vadodara, Anand, Nadiad, and across Gujarat, using online reviews and shared design files.",
      },
    ],
  },
  {
    slug: "ai-machine-learning",
    title: "AI & Machine Learning",
    shortTitle: "AI & Machine Learning",
    summary:
      "Practical AI features and machine learning workflows that address a defined business need and fit into your existing product.",
    exampleEngagement:
      "Example: prototype a document-review assistant with source citations, confidence signals, access controls, and a clear escalation path.",
    icon: BrainCircuit,
    image: siteAssets.services.aiMachineLearning,
    imageAlt:
      "Illustration of an AI application connecting data, model analysis, and useful results",
    metaTitle: "AI and Machine Learning Development Services | Desai Systems",
    metaDescription:
      "Build AI and machine learning features, chatbots, recommendations, and workflow automation with our remote team in Gujarat, India, and worldwide.",
    keywords: [
      "AI development services",
      "machine learning development",
      "AI application development",
      "AI chatbot development",
      "AI solutions Gujarat",
    ],
    introduction:
      "AI is most useful when it solves a specific problem and can be evaluated against a clear outcome. We help explore suitable AI and machine learning use cases, understand available data and workflow constraints, and design features that support—not obscure—human decisions. Projects may include conversational interfaces, recommendations, classification, or task automation. We also consider privacy, accuracy, integration, and fallback behavior so the feature remains understandable and useful when predictions are uncertain.",
    solutions: [
      {
        title: "Knowledge and support assistants",
        description:
          "Explore conversational interfaces that help users find relevant information, with clear limits and paths to other support.",
      },
      {
        title: "Document and information workflows",
        description:
          "Assess opportunities to classify, extract, summarize, or route information with appropriate review for consequential outputs.",
      },
      {
        title: "Recommendations and discovery",
        description:
          "Use available data to evaluate whether personalized suggestions can improve how users find relevant content or products.",
      },
      {
        title: "AI-assisted internal workflows",
        description:
          "Connect assistance to a defined business task while keeping permissions, human review, and exception handling visible.",
      },
    ],
    capabilities: [
      {
        title: "AI-powered application features",
        description:
          "Integrate AI capabilities into web and mobile products where they can make a defined task simpler or provide useful assistance.",
      },
      {
        title: "Chatbots and conversational experiences",
        description:
          "Design conversational flows for customer or internal use, including clear boundaries and routes to human support when appropriate.",
      },
      {
        title: "Recommendations and classification",
        description:
          "Explore approaches for organizing information, suggesting relevant items, or categorizing inputs based on available data and evaluation criteria.",
      },
      {
        title: "Workflow automation and integration",
        description:
          "Connect AI-assisted steps to existing business systems with appropriate review points, access controls, and error handling.",
      },
    ],
    projectDeliverables: [
      {
        title: "Use-case and feasibility assessment",
        description:
          "A documented problem statement, intended users, data considerations, constraints, and measurable evaluation questions.",
      },
      {
        title: "Focused prototype or product feature",
        description:
          "A scoped AI-assisted experience or integration designed to test the agreed use case.",
      },
      {
        title: "Evaluation scenarios",
        description:
          "Representative test inputs and expected review criteria for discussing quality, limitations, and failure behavior.",
      },
      {
        title: "Integration and operation notes",
        description:
          "Documentation of the implemented workflow, dependencies, user review points, and agreed maintenance considerations.",
      },
    ],
    engineeringConsiderations: [
      {
        title: "Data suitability and privacy",
        description:
          "The availability, quality, sensitivity, and permitted use of data should be reviewed before selecting an approach.",
      },
      {
        title: "Evaluation and uncertainty",
        description:
          "Outputs should be tested against representative cases, with limitations and uncertain results made clear to users.",
      },
      {
        title: "Human review and fallback",
        description:
          "Important workflows need appropriate review, correction, and fallback paths rather than assuming every model output is correct.",
      },
      {
        title: "Cost, latency, and provider constraints",
        description:
          "External services, response times, usage costs, and operational dependencies are evaluated as part of the product design.",
      },
    ],
    outcomes: [
      "A use case and success measure defined before selecting a technical approach.",
      "AI features integrated into a product or workflow with clear user expectations.",
      "Human review and fallback paths for uncertain or exceptional cases.",
      "A practical evaluation and improvement plan based on observed performance.",
    ],
    process: [
      {
        title: "Identify the problem",
        description:
          "Clarify the task, intended users, risks, available data, and what would make an AI-assisted result useful.",
      },
      {
        title: "Evaluate feasibility",
        description:
          "Review data quality, privacy constraints, integration needs, and how results can be tested against a baseline.",
      },
      {
        title: "Prototype and integrate",
        description:
          "Build a focused solution, connect it to the relevant workflow, and include appropriate review and fallback behavior.",
      },
      {
        title: "Measure and improve",
        description:
          "Test representative scenarios, review results with users, and refine the feature using agreed evaluation criteria.",
      },
    ],
    faqs: [
      {
        question: "What kinds of AI applications can you build?",
        answer:
          "Depending on the use case and available data, we can explore chatbots, recommendations, classification, AI-assisted workflows, and AI features integrated into web or mobile products.",
      },
      {
        question: "Do all business processes need AI?",
        answer:
          "No. We start with the problem and compare practical options. A simpler rule-based workflow or conventional application feature may be more appropriate than machine learning.",
      },
      {
        question: "Can we explore an AI project remotely from Gujarat?",
        answer:
          "Yes. We can discuss AI and machine learning use cases remotely with teams in Ahmedabad, Vadodara, Anand, Nadiad, and across Gujarat.",
      },
    ],
  },
  {
    slug: "cms-development",
    title: "CMS Development",
    shortTitle: "CMS Development",
    summary:
      "Flexible content management systems that help your team publish and maintain website content without routine developer involvement.",
    exampleEngagement:
      "Example: replace a slow, inconsistent company site with a structured CMS covering approvals, reusable page blocks, media, and preview.",
    icon: Files,
    image: siteAssets.services.cmsDevelopment,
    imageAlt:
      "Illustration of a content management dashboard with editable website sections",
    metaTitle: "CMS Development and Content Management | Desai Systems",
    metaDescription:
      "Build a content management system tailored to your website, publishing workflow, and team. Remote CMS development for businesses in Gujarat and worldwide.",
    keywords: [
      "CMS development services",
      "custom content management system",
      "headless CMS development",
      "website CMS development",
      "CMS development Gujarat",
    ],
    introduction:
      "A content management system should make publishing safer and easier for the people who maintain your website. We help define content types, editor roles, approval steps, and the relationship between your CMS and public-facing site. Depending on your requirements, a project may adapt an existing platform or build a custom or headless content workflow. The goal is to give your team useful editorial control while keeping the published experience consistent, performant, and maintainable.",
    solutions: [
      {
        title: "Marketing website content management",
        description:
          "Help authorized editors update page copy, media, and reusable sections within a structure that preserves site consistency.",
      },
      {
        title: "Editorial and approval workflows",
        description:
          "Organize draft, review, and publishing responsibilities around the way your content team collaborates.",
      },
      {
        title: "Headless content delivery",
        description:
          "Manage content in an editorial platform and deliver it to an independently built website or application where that separation is useful.",
      },
      {
        title: "Content migrations and restructuring",
        description:
          "Move and reorganize existing pages and media while preserving agreed content relationships and URL requirements.",
      },
    ],
    capabilities: [
      {
        title: "CMS selection and architecture",
        description:
          "Compare content platforms and architectures against your publishing needs, technical environment, integrations, and growth plans.",
      },
      {
        title: "Content models and editor workflows",
        description:
          "Structure pages and reusable content with suitable fields, relationships, roles, and review steps for your editorial team.",
      },
      {
        title: "Headless CMS integrations",
        description:
          "Connect a content API to a website or application while keeping publishing tools separate from the presentation layer where appropriate.",
      },
      {
        title: "Migration and CMS improvements",
        description:
          "Plan content migration, improve existing editorial workflows, and reduce repetitive publishing or maintenance tasks.",
      },
    ],
    projectDeliverables: [
      {
        title: "Content inventory and model",
        description:
          "A documented structure for the content types, fields, relationships, and pages included in the project.",
      },
      {
        title: "Editor roles and workflows",
        description:
          "Configured or specified permissions and publishing steps for the agreed editorial responsibilities.",
      },
      {
        title: "Connected publishing experience",
        description:
          "The CMS connected to the website or application with the agreed preview and publishing behavior.",
      },
      {
        title: "Migration and editor guidance",
        description:
          "Migration notes and practical instructions for maintaining common content after the project handover.",
      },
    ],
    engineeringConsiderations: [
      {
        title: "Editorial usability",
        description:
          "Field labels, previews, validation, and reusable content patterns should make frequent publishing tasks clear.",
      },
      {
        title: "Roles and publishing controls",
        description:
          "Editor access and approval steps should match the responsibilities and review needs of the content team.",
      },
      {
        title: "URLs and search continuity",
        description:
          "When content is migrated, URL changes, redirects, metadata, and internal links should be planned and tested.",
      },
      {
        title: "Preview and content validation",
        description:
          "Preview workflows and required fields can help editors review content before it is published.",
      },
    ],
    outcomes: [
      "Content structures aligned with the way your team publishes.",
      "Clearer editor permissions and a more predictable publishing process.",
      "A website experience that remains consistent as content changes.",
      "Documentation that helps your team manage content after launch.",
    ],
    process: [
      {
        title: "Map content needs",
        description:
          "Review current pages, content owners, update frequency, approval needs, and future publishing plans.",
      },
      {
        title: "Design the content model",
        description:
          "Define reusable content types, editor roles, integrations, and the CMS architecture that fits the project.",
      },
      {
        title: "Build and migrate",
        description:
          "Implement the CMS experience, connect the website, and migrate or organize agreed content.",
      },
      {
        title: "Train and refine",
        description:
          "Test editor workflows, document common tasks, and refine the setup using feedback from content owners.",
      },
    ],
    faqs: [
      {
        question: "What is a headless CMS?",
        answer:
          "A headless CMS manages content separately from the website or app that displays it. This can offer flexibility, but whether it is a good fit depends on your editors, integrations, and technical needs.",
      },
      {
        question: "Can you migrate content from an existing website?",
        answer:
          "Yes. We can review existing content and plan a migration as part of a redesign or CMS implementation, including how pages and media should map to the new structure.",
      },
      {
        question: "Can CMS development be delivered remotely in Gujarat?",
        answer:
          "Yes. We work remotely with teams in Ahmedabad, Vadodara, Anand, Nadiad, and across Gujarat, as well as elsewhere in India and internationally.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce Development",
    shortTitle: "E-Commerce Development",
    summary:
      "Secure online shopping experiences with product discovery, checkout, payment integrations, inventory workflows, and order management.",
    exampleEngagement:
      "Example: improve a product catalog and checkout by connecting inventory, payment, order status, returns, and customer notifications.",
    icon: Store,
    image: siteAssets.services.ecommerceDevelopment,
    imageAlt:
      "Illustration of an online storefront with product cards, cart, and checkout steps",
    metaTitle: "E-Commerce Website and Store Development | Desai Systems",
    metaDescription:
      "Build an online store with product catalogs, payment integration, inventory, checkout, and order workflows for Gujarat and beyond.",
    keywords: [
      "ecommerce development services",
      "ecommerce website development",
      "online store development",
      "ecommerce payment integration",
      "ecommerce development Gujarat",
    ],
    introduction:
      "An online store needs to make it easy to find products, understand their details, and complete an order with confidence. We build e-commerce experiences around your catalog, fulfillment process, payment requirements, and customer support needs. From storefront and product pages to checkout and order management, we map the full purchase journey and the operational steps behind it. The implementation is planned for mobile use, clear product information, secure integrations, and the way your team will manage the store day to day.",
    solutions: [
      {
        title: "Direct-to-customer storefronts",
        description:
          "Present products, variants, pricing information, and policies in a storefront built around how customers browse and buy.",
      },
      {
        title: "Catalog and product discovery",
        description:
          "Organize categories, product details, filters, and search to help shoppers navigate a catalog of the agreed scope.",
      },
      {
        title: "Checkout and payment journeys",
        description:
          "Connect selected payment providers and design clear steps for cart review, payment, confirmation, and order status.",
      },
      {
        title: "Store operations and integrations",
        description:
          "Connect agreed inventory, shipping, order, and customer workflows to the tools your team uses to operate the store.",
      },
    ],
    capabilities: [
      {
        title: "Storefront and product catalog",
        description:
          "Organize products, categories, search, filters, and product details so shoppers can find and compare relevant items.",
      },
      {
        title: "Cart, checkout, and payment integration",
        description:
          "Design a clear purchase flow and connect suitable payment providers, with careful handling of order and payment states.",
      },
      {
        title: "Inventory and order workflows",
        description:
          "Plan how products, stock information, order updates, fulfillment, and customer communications fit together.",
      },
      {
        title: "E-commerce integrations",
        description:
          "Connect the store to relevant business systems such as shipping, inventory, analytics, or customer tools where appropriate.",
      },
    ],
    projectDeliverables: [
      {
        title: "Store and catalog requirements",
        description:
          "An agreed view of product structure, purchase journeys, payment needs, fulfillment, and store administration.",
      },
      {
        title: "Responsive storefront",
        description:
          "Product discovery, product details, and shopping interfaces implemented for the agreed screen sizes and catalog model.",
      },
      {
        title: "Checkout and integration flows",
        description:
          "Configured or implemented payment and business-system integrations included in the agreed scope.",
      },
      {
        title: "Operational testing and handover",
        description:
          "Review of key order scenarios and guidance for the store management tasks covered by the implementation.",
      },
    ],
    engineeringConsiderations: [
      {
        title: "Payment provider boundaries",
        description:
          "Payment data handling should follow the selected provider's supported integration patterns and applicable requirements.",
      },
      {
        title: "Order and inventory consistency",
        description:
          "Stock, payment, order, cancellation, and fulfillment states should be considered across the complete purchase flow.",
      },
      {
        title: "Checkout accessibility and clarity",
        description:
          "Forms, validation, costs, delivery information, and confirmation steps should be understandable and usable.",
      },
      {
        title: "Catalog and content operations",
        description:
          "Product updates, media, variants, and promotional information should be manageable using the agreed store tools.",
      },
    ],
    outcomes: [
      "A shopping journey that is understandable on mobile and desktop.",
      "A product and category structure suited to your catalog.",
      "Clearer handling of checkout, payment, and order status.",
      "Store operations that reflect your inventory and fulfillment workflows.",
    ],
    process: [
      {
        title: "Define the store requirements",
        description:
          "Review your products, customer journeys, payment needs, delivery options, and operational workflows.",
      },
      {
        title: "Plan the shopping experience",
        description:
          "Structure product discovery, product details, cart, checkout, account, and order communication flows.",
      },
      {
        title: "Build and integrate",
        description:
          "Implement the storefront and connect agreed payment, inventory, shipping, and business services.",
      },
      {
        title: "Test and prepare launch",
        description:
          "Review key shopping and operational scenarios, prepare content, and document routine store management tasks.",
      },
    ],
    faqs: [
      {
        question: "Can you build a custom online store?",
        answer:
          "Yes. We can discuss a custom storefront or an implementation based on an existing e-commerce platform, depending on your catalog, integrations, and operating needs.",
      },
      {
        question: "Can payment and inventory systems be integrated?",
        answer:
          "Integration options depend on the providers and systems you use. We can review the available APIs and workflows during discovery and define a practical scope.",
      },
      {
        question: "Do you serve Gujarat e-commerce businesses remotely?",
        answer:
          "Yes. We provide remote e-commerce development for businesses in Ahmedabad, Vadodara, Anand, Nadiad, and across Gujarat, along with clients elsewhere.",
      },
    ],
  },
  {
    slug: "crm-erp-solutions",
    title: "CRM & ERP Solutions",
    shortTitle: "CRM & ERP Solutions",
    summary:
      "Custom customer and business operations software that brings important data, processes, and teams into a more connected workflow.",
    exampleEngagement:
      "Example: replace disconnected spreadsheets with role-based leads, approvals, audit history, reporting, and integrations to existing systems.",
    icon: Workflow,
    image: siteAssets.services.crmErpSolutions,
    imageAlt:
      "Illustration of connected CRM and ERP dashboards for customers, teams, and operations",
    metaTitle: "Custom CRM and ERP Software Development | Desai Systems",
    metaDescription:
      "Design CRM and ERP software around your sales, customer service, finance, and operations workflows. Remote implementation across Gujarat and worldwide.",
    keywords: [
      "custom CRM development",
      "ERP software development",
      "CRM ERP integration",
      "business workflow software",
      "CRM ERP development Gujarat",
    ],
    introduction:
      "Customer and operational information is often spread across spreadsheets and disconnected tools. A CRM or ERP solution can bring key processes together, but it should reflect how your people actually work. We begin by mapping users, workflows, information, and existing systems before defining a suitable implementation. Depending on your requirements, that may mean custom modules, integrations, or a focused internal application. We aim for clear permissions, useful reporting, and workflows your team can adopt and maintain.",
    solutions: [
      {
        title: "Lead and customer relationship workflows",
        description:
          "Organize prospective customers, accounts, activities, ownership, and follow-up steps around your sales process.",
      },
      {
        title: "Operations and approval workflows",
        description:
          "Coordinate internal requests, task states, approvals, and handoffs between the teams involved in a process.",
      },
      {
        title: "Business data and reporting views",
        description:
          "Bring agreed information into dashboards and reports that support routine operational reviews and decisions.",
      },
      {
        title: "Connected business applications",
        description:
          "Evaluate integrations between customer, finance, inventory, and other systems to reduce avoidable duplicate work.",
      },
    ],
    capabilities: [
      {
        title: "Customer and sales management",
        description:
          "Organize leads, accounts, activities, follow-ups, and sales stages around the way your team manages customer relationships.",
      },
      {
        title: "Business operations workflows",
        description:
          "Model operational tasks and approvals so information can move more consistently between teams and process stages.",
      },
      {
        title: "CRM, ERP, and system integrations",
        description:
          "Connect relevant systems and reduce duplicate data entry where integration is technically and operationally appropriate.",
      },
      {
        title: "Roles, reporting, and dashboards",
        description:
          "Plan access to information and create useful operational views based on responsibilities and decision-making needs.",
      },
    ],
    projectDeliverables: [
      {
        title: "Workflow and stakeholder map",
        description:
          "An agreed record of user roles, current process steps, systems, information, and priority improvement areas.",
      },
      {
        title: "Functional and data requirements",
        description:
          "A scoped definition of modules, key records, permissions, reporting, and integrations for the planned release.",
      },
      {
        title: "Configured or custom workflow solution",
        description:
          "The agreed screens, process logic, and connections implemented and reviewed with representative users.",
      },
      {
        title: "Migration and adoption guidance",
        description:
          "A plan for agreed data movement, testing, onboarding, and documentation for the new workflows.",
      },
    ],
    engineeringConsiderations: [
      {
        title: "Process fit before automation",
        description:
          "Existing workflows should be understood before encoding them, including exceptions and approval responsibilities.",
      },
      {
        title: "Data quality and migration",
        description:
          "Duplicate, incomplete, or inconsistent records can affect adoption, so migration rules and validation need attention.",
      },
      {
        title: "Role-based access",
        description:
          "Users should have access suited to their responsibilities, especially where customer or operational data is involved.",
      },
      {
        title: "Integration ownership",
        description:
          "Each integration should have clear data ownership, error handling, and a way to investigate synchronization issues.",
      },
    ],
    outcomes: [
      "A clearer view of customer or operational workflows.",
      "Less reliance on disconnected records for agreed processes.",
      "Access and reporting designed around team responsibilities.",
      "A phased delivery plan that can support adoption and future change.",
    ],
    process: [
      {
        title: "Map current workflows",
        description:
          "Document teams, process steps, pain points, systems, information, and the outcomes a new solution should support.",
      },
      {
        title: "Define the first release",
        description:
          "Prioritize workflows and agree on data, permissions, integrations, and reporting for an achievable initial scope.",
      },
      {
        title: "Build and validate",
        description:
          "Develop modules in stages and review them with the people who will use the system in their day-to-day work.",
      },
      {
        title: "Roll out and improve",
        description:
          "Support testing, onboarding, and documentation, then prioritize improvements using team feedback.",
      },
    ],
    faqs: [
      {
        question: "Should we build a custom CRM or ERP?",
        answer:
          "It depends on how closely existing products fit your workflows, integrations, and reporting needs. We can help compare adapting a platform with building custom functionality.",
      },
      {
        question: "Can you connect a CRM or ERP to our existing tools?",
        answer:
          "Potential integrations depend on the systems, APIs, and data requirements involved. We review these during discovery and define integration scope before implementation.",
      },
      {
        question: "Can you work with our team remotely in Gujarat?",
        answer:
          "Yes. Workflow discovery, design reviews, development, and training can be coordinated remotely with teams in Ahmedabad, Vadodara, Anand, Nadiad, and across Gujarat.",
      },
    ],
  },
  {
    slug: "saas-product-development",
    title: "SaaS Product Development",
    shortTitle: "SaaS Product Development",
    summary:
      "End-to-end SaaS product engineering, from validating core workflows through building a maintainable, subscription-ready application.",
    exampleEngagement:
      "Example: define a focused MVP for team work management, including account setup, roles, billing, core workflows, analytics, and a support handover.",
    icon: Blocks,
    image: siteAssets.services.saasProductDevelopment,
    imageAlt:
      "Illustration of a cloud SaaS product dashboard with connected subscription and user modules",
    metaTitle: "SaaS Product Development Services | Desai Systems",
    metaDescription:
      "Build a SaaS product with product planning, application development, account management, subscription workflows, and cloud deployment. Serving Gujarat remotely.",
    keywords: [
      "SaaS product development",
      "SaaS application development",
      "SaaS MVP development",
      "subscription software development",
      "SaaS development Gujarat",
    ],
    introduction:
      "Building SaaS software involves more than delivering a set of screens. The product needs a focused first release, clear account and subscription workflows, dependable application foundations, and a plan for learning from customers. We work with you to define the initial product scope and develop the parts needed to deliver it, from user-facing features to operational tools and deployment. The architecture and release plan are considered together so your team can make informed decisions as usage and requirements evolve.",
    solutions: [
      {
        title: "SaaS MVPs and new products",
        description:
          "Turn a product concept into a focused initial release with user journeys that help evaluate the core value proposition.",
      },
      {
        title: "Subscription business applications",
        description:
          "Build account, plan, subscription, and billing workflows aligned with the product model and selected billing integrations.",
      },
      {
        title: "Multi-user business platforms",
        description:
          "Support organizations, teams, user roles, and shared workflows according to the product's tenancy and access requirements.",
      },
      {
        title: "Existing SaaS product improvements",
        description:
          "Extend or refine an existing application through planned features, usability improvements, and technical updates.",
      },
    ],
    capabilities: [
      {
        title: "SaaS discovery and MVP planning",
        description:
          "Identify target users, core workflows, essential first-release features, assumptions, and questions to validate after launch.",
      },
      {
        title: "Multi-user product foundations",
        description:
          "Plan accounts, roles, access boundaries, onboarding, and shared product workflows appropriate to your application.",
      },
      {
        title: "Subscription and billing workflows",
        description:
          "Define plans, subscription states, billing integrations, and user-facing account experiences based on your business model.",
      },
      {
        title: "Cloud deployment and product operations",
        description:
          "Prepare deployment, monitoring, and application operations to support a managed product release and future iteration.",
      },
    ],
    projectDeliverables: [
      {
        title: "Product scope and release plan",
        description:
          "A prioritized view of user needs, first-release features, assumptions, dependencies, and review milestones.",
      },
      {
        title: "SaaS application foundations",
        description:
          "The agreed application structure, user journeys, account workflows, and supporting product functionality.",
      },
      {
        title: "Subscription and operational workflows",
        description:
          "The agreed plan, billing, administration, or support flows integrated with selected services where applicable.",
      },
      {
        title: "Launch and iteration handover",
        description:
          "Release documentation and a list of considered follow-on improvements to support product learning after launch.",
      },
    ],
    engineeringConsiderations: [
      {
        title: "Tenant and account boundaries",
        description:
          "Data isolation and organization membership should be designed and tested according to the product's tenant model.",
      },
      {
        title: "Identity, roles, and access",
        description:
          "Authentication, permissions, invitations, and account lifecycle behavior need to match product responsibilities.",
      },
      {
        title: "Subscription lifecycle",
        description:
          "Plan changes, payment status, renewals, cancellations, and access behavior should be mapped as explicit product states.",
      },
      {
        title: "Operations and growth assumptions",
        description:
          "Monitoring, backups, deployment practices, and infrastructure choices should reflect current requirements and known growth plans.",
      },
    ],
    outcomes: [
      "A focused product scope based on intended users and core value.",
      "A maintainable application foundation for iterative product development.",
      "Account, access, and subscription flows considered in the product design.",
      "A release and feedback plan for learning from early product usage.",
    ],
    process: [
      {
        title: "Shape the product",
        description:
          "Clarify target users, product value, core workflows, business model, and the assumptions that need validation.",
      },
      {
        title: "Design the first release",
        description:
          "Prioritize features, user journeys, application boundaries, integrations, and delivery milestones.",
      },
      {
        title: "Develop and review",
        description:
          "Build the product in reviewable increments, test critical workflows, and keep product decisions visible.",
      },
      {
        title: "Launch and learn",
        description:
          "Prepare deployment and support processes, gather early feedback, and plan improvements based on evidence.",
      },
    ],
    faqs: [
      {
        question: "Can you help develop a SaaS MVP?",
        answer:
          "Yes. We can help prioritize an initial release around the product's essential user workflows and plan an implementation that supports future learning and iteration.",
      },
      {
        question: "Can a SaaS product include subscriptions and multiple user roles?",
        answer:
          "Yes. Subscription, account, and role requirements can be included in the scope. Specific billing integrations and access needs are evaluated during discovery.",
      },
      {
        question: "Can we build our SaaS product remotely from Gujarat?",
        answer:
          "Yes. We work remotely with founders and teams in Ahmedabad, Vadodara, Anand, Nadiad, and across Gujarat, as well as with clients throughout India and worldwide.",
      },
    ],
  },
];



export type Industry = {
  slug: string;
  number: string;
  name: string;
  category: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  introduction: string;

  challenges: {
    title: string;
    description: string;
  }[];

  solutions: {
    title: string;
    description: string;
  }[];

  workflow: {
    title: string;
    description: string;
  }[];

  benefits: string[];

  faqs: {
    question: string;
    answer: string;
  }[];
};


export const industries: Industry[] = [
  {
    slug: "manufacturing",
    number: "01",
    name: "Manufacturing",
    category: "Production & Industrial",
    eyebrow: "Smarter manufacturing operations",
    headline: "Bring every part of your",
    headlineAccent: "manufacturing operation together.",
    description:
      "Connect equipment, maintenance activities, inspections and production support workflows with QRBuddy. Give manufacturing teams a more structured way to manage everyday operational responsibilities.",
    metaTitle: "Manufacturing Operations Management Software | QRBuddy",
    metaDescription:
      "Organize manufacturing operations with QRBuddy. Connect equipment information, maintenance requests, inspections and operational workflows through QR-enabled processes.",
    keywords: [
      "manufacturing operations management software",
      "manufacturing asset management",
      "factory maintenance management",
      "industrial inspection management",
      "QR code asset tracking",
      "manufacturing workflow software",
    ],
    introduction:
      "Manufacturing environments depend on coordinated teams, operational equipment and repeatable processes. When maintenance requests, inspections and equipment information are spread across disconnected systems, it becomes harder to maintain a clear operational picture. QRBuddy helps bring these activities into organized, accessible workflows.",
    challenges: [
      {
        title: "Scattered equipment information",
        description:
          "Teams may need to search across documents or systems to find relevant equipment details and operational records.",
      },
      {
        title: "Disconnected maintenance requests",
        description:
          "Maintenance issues can be difficult to coordinate when requests, assignments and updates are handled through separate channels.",
      },
      {
        title: "Inconsistent inspection records",
        description:
          "Routine equipment and facility checks need a structured process for recording activities and follow-up actions.",
      },
      {
        title: "Limited task visibility",
        description:
          "Supervisors need a clearer view of operational responsibilities, assigned work and completion status.",
      },
    ],
    solutions: [
      {
        title: "QR-enabled equipment access",
        description:
          "Connect physical equipment to relevant digital information and operational workflows using QR codes.",
      },
      {
        title: "Maintenance request workflows",
        description:
          "Organize maintenance reporting, task assignment and follow-up activities through a structured process.",
      },
      {
        title: "Digital inspection processes",
        description:
          "Create more organized routines for equipment checks, facility inspections and operational records.",
      },
      {
        title: "Task and team coordination",
        description:
          "Help teams understand assigned responsibilities and keep operational activities easier to follow.",
      },
    ],
    workflow: [
      { title: "Identify", description: "Scan equipment or access its operational context." },
      { title: "Report", description: "Submit a maintenance request or operational issue." },
      { title: "Assign", description: "Coordinate the responsible team and task." },
      { title: "Record", description: "Document completion and relevant activity." },
    ],
    benefits: [
      "More accessible equipment information",
      "Structured maintenance request handling",
      "Organized inspection workflows",
      "Clearer operational task ownership",
      "More consistent records of activities",
    ],
    faqs: [
      {
        question: "How can QRBuddy support manufacturing operations?",
        answer:
          "QRBuddy can help organize equipment-related information, maintenance requests, inspection routines and operational tasks through QR-enabled workflows.",
      },
      {
        question: "Can QR codes be used for factory equipment?",
        answer:
          "QR codes can be associated with physical equipment to provide teams with convenient access to relevant information and connected workflows.",
      },
      {
        question: "Can manufacturing teams manage maintenance requests?",
        answer:
          "QRBuddy can support structured request and task workflows, helping teams report issues, coordinate responsibilities and record activity.",
      },
      {
        question: "Is QRBuddy suitable for multiple manufacturing facilities?",
        answer:
          "QRBuddy's operational approach can support businesses that need to organize activities across different facilities. The exact setup depends on the workflows and configuration required.",
      },
    ],
  },
  {
    slug: "healthcare",
    number: "02",
    name: "Healthcare",
    category: "Healthcare & Medical",
    eyebrow: "Connected healthcare facilities",
    headline: "Support better-organized",
    headlineAccent: "healthcare operations.",
    description:
      "Bring facility requests, equipment checks, housekeeping activities and maintenance workflows together with QRBuddy across hospitals, clinics and healthcare environments.",
    metaTitle: "Healthcare Facility Operations Management Software | QRBuddy",
    metaDescription:
      "Organize healthcare facility operations with QRBuddy. Manage service requests, equipment checks, maintenance workflows and operational tasks across medical facilities.",
    keywords: [
      "healthcare facility management software",
      "hospital operations management",
      "clinic facility management",
      "medical equipment inspection",
      "healthcare maintenance management",
      "QR code facility management",
    ],
    introduction:
      "Healthcare environments rely on coordinated facility and support operations. From maintenance activities and equipment checks to housekeeping requests, teams need organized processes that help them manage responsibilities without adding unnecessary complexity to their day.",
    challenges: [
      {
        title: "Facility requests across departments",
        description:
          "Requests from different areas can become difficult to coordinate when they arrive through multiple communication channels.",
      },
      {
        title: "Equipment information access",
        description:
          "Support teams need convenient access to relevant equipment details and operational records.",
      },
      {
        title: "Recurring facility checks",
        description:
          "Routine checks require consistent task ownership and accessible records of completed activities.",
      },
      {
        title: "Coordination between support teams",
        description:
          "Maintenance, housekeeping and facility teams need a clear way to manage their respective responsibilities.",
      },
    ],
    solutions: [
      {
        title: "Facility service requests",
        description:
          "Organize maintenance and facility-related requests through a more structured reporting process.",
      },
      {
        title: "Equipment-related workflows",
        description:
          "Use QR-enabled access to connect equipment with relevant operational information.",
      },
      {
        title: "Housekeeping coordination",
        description:
          "Structure housekeeping and common-area service activities with clear task responsibilities.",
      },
      {
        title: "Facility inspection records",
        description:
          "Support recurring checks with organized task workflows and activity documentation.",
      },
    ],
    workflow: [
      { title: "Identify", description: "Access the relevant facility or equipment." },
      { title: "Request", description: "Report a facility or maintenance requirement." },
      { title: "Coordinate", description: "Route work to the responsible support team." },
      { title: "Document", description: "Record the activity and its completion." },
    ],
    benefits: [
      "Organized facility service requests",
      "Convenient access to equipment information",
      "Structured housekeeping workflows",
      "More consistent facility inspection records",
      "Clearer support team coordination",
    ],
    faqs: [
      {
        question: "Can QRBuddy be used in hospitals and clinics?",
        answer:
          "QRBuddy can support operational workflows in hospitals, clinics and other healthcare facilities, including facility requests, maintenance activities, equipment checks and housekeeping coordination.",
      },
      {
        question: "Can healthcare facilities use QR codes for equipment?",
        answer:
          "QR codes can connect physical equipment to relevant digital information and operational processes, making it easier for authorized teams to access the appropriate context.",
      },
      {
        question: "Does QRBuddy manage clinical patient records?",
        answer:
          "This industry page focuses on facility and operational workflows, not clinical patient record management. Healthcare organizations should assess their specific data, privacy and compliance requirements before implementation.",
      },
      {
        question: "Can different healthcare departments use separate workflows?",
        answer:
          "Operational workflows can be organized around different teams and responsibilities, depending on the configuration and requirements of the healthcare organization.",
      },
    ],
  },
  {
    slug: "hospitality",
    number: "03",
    name: "Hospitality",
    category: "Hotels & Guest Services",
    eyebrow: "Better-connected hospitality operations",
    headline: "Keep hospitality teams",
    headlineAccent: "in sync, every day.",
    description:
      "Coordinate housekeeping, facility maintenance, room-related tasks and service requests with a connected operational workflow for hotels and hospitality businesses.",
    metaTitle: "Hotel & Hospitality Operations Management Software | QRBuddy",
    metaDescription:
      "Streamline hotel and hospitality operations with QRBuddy. Organize housekeeping, maintenance requests, facility inspections and service workflows.",
    keywords: [
      "hotel operations management software",
      "hospitality facility management",
      "hotel housekeeping management",
      "hotel maintenance software",
      "hospitality workflow management",
      "QR code hotel operations",
    ],
    introduction:
      "Hospitality operations involve multiple teams working together to maintain facilities and deliver consistent service. Housekeeping, maintenance and support activities need to be coordinated across rooms, common areas and operational departments.",
    challenges: [
      {
        title: "Housekeeping coordination",
        description:
          "Housekeeping activities need clear responsibilities and organized communication between teams.",
      },
      {
        title: "Maintenance follow-ups",
        description:
          "Facility issues require a consistent process for reporting, assigning and documenting work.",
      },
      {
        title: "Multiple operational areas",
        description:
          "Hotels manage rooms, shared spaces and back-of-house facilities that all require attention.",
      },
      {
        title: "Service task visibility",
        description:
          "Managers need to understand what has been requested, assigned and completed.",
      },
    ],
    solutions: [
      {
        title: "Housekeeping task workflows",
        description:
          "Organize recurring housekeeping activities and operational responsibilities.",
      },
      {
        title: "Maintenance request management",
        description:
          "Create a structured route for reporting facility issues and coordinating maintenance work.",
      },
      {
        title: "QR-enabled location access",
        description:
          "Connect rooms, facilities or assets to relevant operational information and workflows.",
      },
      {
        title: "Operational task records",
        description:
          "Keep activities easier to follow through documented tasks and completion records.",
      },
    ],
    workflow: [
      { title: "Scan", description: "Access a room, facility or operational asset." },
      { title: "Create", description: "Raise a service or maintenance request." },
      { title: "Coordinate", description: "Assign the activity to the relevant team." },
      { title: "Complete", description: "Record the work and close the activity." },
    ],
    benefits: [
      "More organized housekeeping activities",
      "Structured facility maintenance requests",
      "Clearer task coordination between departments",
      "QR-enabled access to operational context",
      "Documented service activities",
    ],
    faqs: [
      {
        question: "How can QRBuddy help hotel operations?",
        answer:
          "QRBuddy can help hotels organize housekeeping activities, maintenance requests, facility inspections and service-related workflows.",
      },
      {
        question: "Can hotel staff scan QR codes to report issues?",
        answer:
          "QR codes can be linked to relevant locations or assets and used as an entry point to connected operational workflows, depending on the implementation.",
      },
      {
        question: "Can QRBuddy support housekeeping and maintenance teams?",
        answer:
          "The platform can help organize tasks and requests for different operational teams, providing a more structured approach to task ownership and activity records.",
      },
      {
        question: "Is QRBuddy only for large hotels?",
        answer:
          "The operational use cases can be relevant to different hospitality environments. The appropriate setup depends on the size, workflows and requirements of the business.",
      },
    ],
  },
  {
    slug: "logistics",
    number: "04",
    name: "Logistics & Warehousing",
    category: "Supply Chain & Distribution",
    eyebrow: "Connected warehouse operations",
    headline: "Bring more visibility to",
    headlineAccent: "your logistics operations.",
    description:
      "Organize warehouse facility activities, equipment checks, maintenance requests and operational tasks with QR-enabled workflows from QRBuddy.",
    metaTitle: "Logistics & Warehouse Operations Management Software | QRBuddy",
    metaDescription:
      "Organize logistics and warehouse operations with QRBuddy. Connect facility workflows, equipment information, inspections and operational task coordination.",
    keywords: [
      "warehouse operations management software",
      "logistics facility management",
      "warehouse maintenance management",
      "warehouse inspection software",
      "QR code warehouse management",
      "distribution centre operations",
    ],
    introduction:
      "Warehouses and logistics facilities depend on equipment, infrastructure and coordinated teams. Keeping operational tasks organized across storage areas, shared facilities and equipment locations is essential to maintaining a clear view of day-to-day responsibilities.",
    challenges: [
      {
        title: "Distributed operational information",
        description:
          "Relevant equipment and facility information may be difficult to locate across large operational environments.",
      },
      {
        title: "Equipment maintenance requests",
        description:
          "Issues need a clear reporting and assignment process to support maintenance coordination.",
      },
      {
        title: "Facility inspection routines",
        description:
          "Routine checks across storage and shared areas require consistent records and task ownership.",
      },
      {
        title: "Team task coordination",
        description:
          "Different teams need a common way to follow operational requests and assigned work.",
      },
    ],
    solutions: [
      {
        title: "QR-enabled asset information",
        description:
          "Connect equipment and relevant operational assets to accessible digital information.",
      },
      {
        title: "Maintenance workflows",
        description:
          "Organize equipment and facility-related requests with structured task handling.",
      },
      {
        title: "Warehouse inspection routines",
        description:
          "Create organized processes for recurring facility and operational checks.",
      },
      {
        title: "Task coordination",
        description:
          "Support clear task ownership and accessible activity records across teams.",
      },
    ],
    workflow: [
      { title: "Locate", description: "Identify the relevant facility area or asset." },
      { title: "Report", description: "Record an issue or operational requirement." },
      { title: "Assign", description: "Coordinate the responsible person or team." },
      { title: "Track", description: "Document the task and its completion." },
    ],
    benefits: [
      "Accessible equipment-related information",
      "Organized maintenance workflows",
      "Structured facility inspection activities",
      "Clearer operational task ownership",
      "More accessible activity documentation",
    ],
    faqs: [
      {
        question: "Can QRBuddy support warehouse operations?",
        answer:
          "QRBuddy can help organize warehouse facility activities, equipment-related workflows, inspections, maintenance requests and operational tasks.",
      },
      {
        question: "Can QR codes be used for warehouse assets?",
        answer:
          "QR codes can be associated with physical assets or locations to provide access to relevant digital information and operational workflows.",
      },
      {
        question: "Can logistics teams manage facility maintenance requests?",
        answer:
          "QRBuddy can support structured maintenance request and task workflows to help teams report, assign and document operational activities.",
      },
      {
        question: "Can QRBuddy be used across distribution locations?",
        answer:
          "Businesses can explore using QRBuddy to organize workflows across multiple facilities, with the implementation tailored to their operational requirements.",
      },
    ],
  },
  {
    slug: "retail",
    number: "05",
    name: "Retail",
    category: "Stores & Retail Networks",
    eyebrow: "Consistent retail operations",
    headline: "Bring every store into",
    headlineAccent: "one connected workflow.",
    description:
      "Organize store inspections, maintenance requests, housekeeping activities and recurring operational tasks across retail outlets and store networks.",
    metaTitle: "Retail Operations Management Software | QRBuddy",
    metaDescription:
      "Organize retail store operations with QRBuddy. Manage store inspections, facility requests, maintenance activities and recurring operational workflows.",
    keywords: [
      "retail operations management software",
      "store operations management",
      "retail facility management",
      "retail inspection software",
      "multi-store operations management",
      "retail maintenance workflow",
    ],
    introduction:
      "Retail businesses need consistent operational processes across stores, stockrooms and shared facilities. When different locations handle requests and inspections in different ways, maintaining visibility and consistent task ownership can become challenging.",
    challenges: [
      {
        title: "Different store-level processes",
        description:
          "Store teams may follow inconsistent methods for handling routine operational activities.",
      },
      {
        title: "Facility issues and requests",
        description:
          "Maintenance issues need a reliable process for reporting and coordinating follow-up work.",
      },
      {
        title: "Recurring store inspections",
        description:
          "Routine checks require organized responsibilities and accessible activity records.",
      },
      {
        title: "Multi-location coordination",
        description:
          "Operations teams need a clearer way to follow activities across different outlets.",
      },
    ],
    solutions: [
      {
        title: "Store inspection workflows",
        description:
          "Organize recurring checks across store spaces, stockrooms and shared facilities.",
      },
      {
        title: "Facility service requests",
        description:
          "Create structured workflows for reporting and coordinating maintenance activities.",
      },
      {
        title: "QR-enabled location access",
        description:
          "Connect relevant store areas and assets to operational information and workflows.",
      },
      {
        title: "Operational task coordination",
        description:
          "Help teams follow assigned tasks and document their completion.",
      },
    ],
    workflow: [
      { title: "Access", description: "Scan a store area or relevant asset." },
      { title: "Record", description: "Create an inspection or service request." },
      { title: "Coordinate", description: "Assign the relevant operational activity." },
      { title: "Review", description: "Document the outcome and completion." },
    ],
    benefits: [
      "Organized store inspection routines",
      "Structured facility requests",
      "More consistent operational processes",
      "QR-enabled access to store information",
      "Clearer multi-location task coordination",
    ],
    faqs: [
      {
        question: "How can QRBuddy help retail store operations?",
        answer:
          "QRBuddy can help retailers organize store inspections, facility maintenance requests, recurring tasks and operational workflows.",
      },
      {
        question: "Can QRBuddy support multiple retail outlets?",
        answer:
          "Businesses can use QRBuddy to organize operational workflows across different locations, depending on the configuration and their requirements.",
      },
      {
        question: "Can store teams report maintenance issues using QR codes?",
        answer:
          "QR codes can provide a convenient entry point to relevant location or asset workflows, allowing teams to access information and submit operational requests.",
      },
      {
        question: "Does QRBuddy manage retail inventory and point-of-sale transactions?",
        answer:
          "This industry page focuses on operational workflows, facility activities and task coordination rather than claiming inventory or point-of-sale functionality.",
      },
    ],
  },
  {
    slug: "education",
    number: "06",
    name: "Education",
    category: "Schools & Institutions",
    eyebrow: "Better-managed learning environments",
    headline: "Create more organized",
    headlineAccent: "campus operations.",
    description:
      "Connect campus facility requests, equipment-related workflows, inspections and maintenance activities across schools, colleges and educational institutions.",
    metaTitle: "Education & Campus Facility Management Software | QRBuddy",
    metaDescription:
      "Organize school and campus operations with QRBuddy. Coordinate facility requests, equipment checks, maintenance workflows and recurring inspections.",
    keywords: [
      "education facility management software",
      "school facility management",
      "campus operations management",
      "college maintenance management",
      "school asset management",
      "QR code campus management",
    ],
    introduction:
      "Educational institutions manage classrooms, laboratories, libraries, common spaces and campus facilities. Keeping these environments operational requires coordinated maintenance, equipment checks and support activities across multiple teams.",
    challenges: [
      {
        title: "Campus maintenance requests",
        description:
          "Facility issues across classrooms and shared spaces need a clear reporting and follow-up process.",
      },
      {
        title: "Equipment information",
        description:
          "Support staff need accessible information about relevant campus equipment and assets.",
      },
      {
        title: "Routine facility checks",
        description:
          "Recurring inspections require structured processes and clear responsibilities.",
      },
      {
        title: "Department coordination",
        description:
          "Administrators and facility teams need a more organized approach to operational requests.",
      },
    ],
    solutions: [
      {
        title: "Campus service requests",
        description:
          "Organize maintenance and facility-related requests across different campus areas.",
      },
      {
        title: "QR-enabled asset access",
        description:
          "Connect equipment and relevant facilities to accessible operational information.",
      },
      {
        title: "Inspection workflows",
        description:
          "Structure routine checks for classrooms, common areas and campus facilities.",
      },
      {
        title: "Support team coordination",
        description:
          "Help facility teams organize assigned tasks and document activities.",
      },
    ],
    workflow: [
      { title: "Identify", description: "Select or scan a campus location or asset." },
      { title: "Submit", description: "Record a facility request or inspection." },
      { title: "Assign", description: "Coordinate the responsible support team." },
      { title: "Complete", description: "Record the work and its outcome." },
    ],
    benefits: [
      "More organized campus facility requests",
      "Accessible equipment information",
      "Structured inspection activities",
      "Clearer facility team responsibilities",
      "Documented operational workflows",
    ],
    faqs: [
      {
        question: "Can QRBuddy be used by schools and colleges?",
        answer:
          "QRBuddy can support operational workflows in educational institutions, including facility requests, maintenance activities, equipment-related processes and inspections.",
      },
      {
        question: "Can QR codes be used for classrooms and campus assets?",
        answer:
          "QR codes can be associated with campus locations or physical assets to provide convenient access to relevant information and operational workflows.",
      },
      {
        question: "Can campus maintenance requests be organized?",
        answer:
          "QRBuddy can help structure the reporting, assignment and documentation of facility-related tasks.",
      },
      {
        question: "Is QRBuddy a student information management system?",
        answer:
          "This page describes campus and facility operations use cases. It does not claim student information system or academic administration functionality.",
      },
    ],
  },
  {
    slug: "real-estate",
    number: "07",
    name: "Construction",
    category: "Projects & Infrastructure",
    eyebrow: "More organized site operations",
    headline: "Keep site activities",
    headlineAccent: "connected and accountable.",
    description:
      "Structure construction site inspections, equipment-related workflows, maintenance requests and operational task coordination with QRBuddy.",
    metaTitle: "Construction Site Operations Management Software | QRBuddy",
    metaDescription:
      "Organize construction site operations with QRBuddy. Coordinate site inspections, equipment workflows, maintenance requests and operational task records.",
    keywords: [
      "construction site management software",
      "construction operations management",
      "construction site inspection software",
      "construction equipment management",
      "construction maintenance workflow",
      "QR code construction management",
    ],
    introduction:
      "Construction sites involve changing work environments, multiple teams, equipment and recurring site activities. A structured way to report issues, coordinate responsibilities and document inspections can help teams maintain better visibility into everyday operations.",
    challenges: [
      {
        title: "Site-level issue reporting",
        description:
          "Issues across different site areas need an organized way to be reported and followed up.",
      },
      {
        title: "Equipment-related activities",
        description:
          "Equipment information and maintenance requests need to be accessible to relevant teams.",
      },
      {
        title: "Inspection documentation",
        description:
          "Site checks and recurring inspections require consistent records and task ownership.",
      },
      {
        title: "Distributed team coordination",
        description:
          "Site supervisors and support teams need clear responsibilities across operational activities.",
      },
    ],
    solutions: [
      {
        title: "Site inspection workflows",
        description:
          "Organize routine checks and record activities across construction site areas.",
      },
      {
        title: "Equipment information access",
        description:
          "Connect relevant equipment to QR-enabled operational information and workflows.",
      },
      {
        title: "Issue and maintenance requests",
        description:
          "Structure the reporting and coordination of site and equipment-related issues.",
      },
      {
        title: "Task accountability",
        description:
          "Help teams follow operational responsibilities and document completed work.",
      },
    ],
    workflow: [
      { title: "Scan", description: "Access the relevant site area or asset." },
      { title: "Report", description: "Record an issue or inspection activity." },
      { title: "Assign", description: "Coordinate the responsible team." },
      { title: "Document", description: "Record completion and follow-up details." },
    ],
    benefits: [
      "Structured site inspection workflows",
      "Accessible equipment information",
      "Organized maintenance requests",
      "Clearer site task ownership",
      "More consistent operational documentation",
    ],
    faqs: [
      {
        question: "How can QRBuddy support construction site operations?",
        answer:
          "QRBuddy can help organize site inspections, equipment-related workflows, maintenance requests and operational task coordination.",
      },
      {
        question: "Can construction teams use QR codes for equipment?",
        answer:
          "QR codes can connect physical equipment to relevant operational information and workflows, depending on the implementation.",
      },
      {
        question: "Can QRBuddy help document site inspections?",
        answer:
          "QRBuddy can support structured inspection and task workflows that help teams record relevant operational activities.",
      },
      {
        question: "Does QRBuddy replace dedicated construction project planning software?",
        answer:
          "This page focuses on operational workflows and task coordination. It does not claim to replace specialist project scheduling, engineering or construction planning platforms.",
      },
    ],
  },
  {
    slug: "corporate",
    number: "08",
    name: "Corporate & Offices",
    category: "Workplaces & Facilities",
    eyebrow: "Connected workplace operations",
    headline: "Make workplace operations",
    headlineAccent: "easier to coordinate.",
    description:
      "Organize office maintenance, workplace service requests, facility inspections and recurring operational tasks across corporate environments.",
    metaTitle: "Corporate & Office Operations Management Software | QRBuddy",
    metaDescription:
      "Organize corporate workplace operations with QRBuddy. Manage facility requests, office maintenance, inspections and recurring operational workflows.",
    keywords: [
      "office operations management software",
      "corporate facility management",
      "workplace maintenance software",
      "office service request management",
      "corporate asset management",
      "QR code office management",
    ],
    introduction:
      "Modern workplaces depend on well-coordinated facility and support activities. From office maintenance and meeting-space checks to recurring workplace inspections, teams need an organized way to manage requests and responsibilities.",
    challenges: [
      {
        title: "Scattered workplace requests",
        description:
          "Requests from employees and different office areas can be spread across multiple communication channels.",
      },
      {
        title: "Facility maintenance coordination",
        description:
          "Office issues require clear ownership and an organized follow-up process.",
      },
      {
        title: "Recurring workplace checks",
        description:
          "Shared facilities and office areas need consistent inspection and service routines.",
      },
      {
        title: "Limited operational context",
        description:
          "Teams need accessible information about the locations and assets they support.",
      },
    ],
    solutions: [
      {
        title: "Workplace service requests",
        description:
          "Organize office-related requests and route activities through structured workflows.",
      },
      {
        title: "Facility maintenance workflows",
        description:
          "Coordinate maintenance activities and document relevant operational tasks.",
      },
      {
        title: "QR-enabled office information",
        description:
          "Connect workplace areas and assets to relevant digital information.",
      },
      {
        title: "Recurring facility inspections",
        description:
          "Structure routine checks and create more consistent activity records.",
      },
    ],
    workflow: [
      { title: "Access", description: "Scan a workplace area or asset." },
      { title: "Request", description: "Submit a facility or service requirement." },
      { title: "Coordinate", description: "Assign the task to the relevant team." },
      { title: "Close", description: "Record completion and activity details." },
    ],
    benefits: [
      "Organized office service requests",
      "Structured facility maintenance activities",
      "More accessible workplace information",
      "Consistent recurring inspection workflows",
      "Clearer support team coordination",
    ],
    faqs: [
      {
        question: "Can QRBuddy be used for corporate office management?",
        answer:
          "QRBuddy can support workplace operations such as office maintenance requests, facility inspections, service activities and task coordination.",
      },
      {
        question: "Can employees use QR codes to report office issues?",
        answer:
          "QR codes can provide an access point to relevant location or asset workflows, depending on the configuration of the workplace.",
      },
      {
        question: "Can QRBuddy support multiple office locations?",
        answer:
          "Businesses can explore organizing operational workflows across multiple offices and facilities based on their specific requirements.",
      },
      {
        question: "Does QRBuddy manage HR and payroll?",
        answer:
          "This page focuses on workplace and facility operations. It does not claim HR, payroll or employee administration functionality.",
      },
    ],
  },
  {
    slug: "other-industries",
    number: "09",
    name: "Other Industries",
    category: "Flexible Business Operations",
    eyebrow: "Operations without boundaries",
    headline: "Your operations are unique.",
    headlineAccent: "Your workflows can be too.",
    description:
      "Explore how QRBuddy can help specialized businesses organize service requests, assets, inspections and recurring operational activities through QR-enabled workflows.",
    metaTitle: "Flexible Operations Management for Every Industry | QRBuddy",
    metaDescription:
      "Discover flexible QR-enabled operational workflows with QRBuddy. Organize assets, service requests, inspections and tasks for specialized business environments.",
    keywords: [
      "business operations management software",
      "custom operations workflows",
      "QR code workflow management",
      "service request management software",
      "digital inspection management",
      "flexible asset operations",
    ],
    introduction:
      "Not every business fits into a predefined industry category. Specialized facilities, service organizations and unique operational environments often need processes that reflect the way their teams actually work. QRBuddy provides a connected foundation for organizing these activities.",
    challenges: [
      {
        title: "Specialized operational requirements",
        description:
          "Standard workflows may not reflect the unique processes and responsibilities of a business.",
      },
      {
        title: "Disconnected information",
        description:
          "Operational details may be spread across documents, messages and separate systems.",
      },
      {
        title: "Inconsistent task handling",
        description:
          "Different teams may follow different approaches to reporting and completing routine activities.",
      },
      {
        title: "Limited process visibility",
        description:
          "Businesses need a clearer view of operational requests, responsibilities and recorded activities.",
      },
    ],
    solutions: [
      {
        title: "Adaptable operational workflows",
        description:
          "Organize processes around the tasks, teams and operational needs of the business.",
      },
      {
        title: "QR-enabled information access",
        description:
          "Connect relevant physical locations and assets to digital operational information.",
      },
      {
        title: "Structured request handling",
        description:
          "Create an organized way to report and coordinate service and operational requests.",
      },
      {
        title: "Activity documentation",
        description:
          "Maintain more consistent records of tasks and operational activities.",
      },
    ],
    workflow: [
      { title: "Identify", description: "Define the relevant operational context." },
      { title: "Capture", description: "Record a request, task or inspection." },
      { title: "Coordinate", description: "Assign the required operational work." },
      { title: "Review", description: "Document completion and activity records." },
    ],
    benefits: [
      "Flexible workflow-led operations",
      "Accessible asset and location information",
      "Organized service requests",
      "Structured inspection activities",
      "Clearer task coordination",
    ],
    faqs: [
      {
        question: "Can QRBuddy support industries beyond the listed sectors?",
        answer:
          "Yes. QRBuddy's workflow-led approach can be explored for specialized businesses that need to organize assets, service requests, inspections and operational tasks.",
      },
      {
        question: "Can workflows be tailored to a specific business?",
        answer:
          "The appropriate workflow setup depends on the business's processes and the capabilities available in its QRBuddy configuration. Discuss your requirements with the QRBuddy team.",
      },
      {
        question: "Can QRBuddy connect physical assets to digital workflows?",
        answer:
          "QR codes can be used as an access point connecting physical assets or locations with relevant operational information and processes.",
      },
      {
        question: "How do I know if QRBuddy is suitable for my industry?",
        answer:
          "Share your operational requirements, the types of activities you manage and the workflows you want to organize. The QRBuddy team can help assess the fit.",
      },
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}

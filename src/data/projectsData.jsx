export const projectsData = [
  {
    id: 1,
    title: "Inventory ERP",
    techStack: ["Node.js", "Express.js", "MongoDB", "React Native"],
    overview: "Designed and developed a featured inventory management system with item, vendor, and customer masters.",
    features: [
      "Batch-wise and store-wise stock tracking",
      "POS billing workflows with automatic stock updates",
      "Real-time stock deduction and purchase history pricing",
      "Scalable backend APIs using Node.js"
    ],
    images: [
      {
        url: "/assets/images/inv-1.png",
        caption: "Main Dashboard with real-time stock metrics & sales overview."
      },
      {
        url: "/assets/images/inv-2.png",
        caption: "Over-the-counter POS Billing interface optimized for fast retail transactions."
      },
      {
        url: "/assets/images/inv-3.png",
        caption: "Customer ledger and batch-wise tracking logic handling opening stock."
      }
    ]
  },
  {
    id: 2,
    title: "Info Era Dashboard",
    techStack: ["React.js", "Node.js", "Express.js", "Tailwind", "MongoDB"],
    overview: "Company website for Infoera Software Services Pvt. Ltd. with dedicated Admin, HR, and Accounts panels.",
    features: [
      "Secure authentication & Role-based access control",
      "Dynamic data management for employees and operations",
      "Scalable and responsive business system"
    ],
    images: [
      {
        url: "/assets/images/info-1.png",
        caption: "Admin Panel displaying dynamic employee data and operations."
      },
      {
        url: "/assets/images/info-2.png",
        caption: "Role-Based Access Control (RBAC) implementation for HR & Accounts."
      }
    ]
  },
  {
    id: 3,
    title: "Akash Architect",
    techStack: ["React.js", "Node.js", "Express.js", "Tailwind", "MongoDB"],
    overview: "Admin Panel for Akash Architect to manage architectural project data, including listings and images.",
    features: [
      "Dynamic CRUD operations",
      "Project listings and categories management",
      "Streamlined content management for operational efficiency"
    ],
    images: [
      {
        url: "/assets/images/arch-1.png",
        caption: "Centralized dashboard for managing architectural portfolios."
      }
    ]
  }
];
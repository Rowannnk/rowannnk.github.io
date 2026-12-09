export interface ProjectImage {
  src: string;
  label: string;
  type: "web" | "mobile";
}

export interface ProjectContribution {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  number: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  overview: string[];
  role: string;
  technologies: string[];
  features: string[];
  contributions: ProjectContribution[];
  images: ProjectImage[];
  github: string;
  demo: string;
  color: "yellow" | "blue";
}

export const projects: Project[] = [
  {
    slug: "digitalpm",
    number: "01",
    name: "DigitalPM",

    category: "Learning Management Platform",
    subtitle:
      "A learning platform with Flutter mobile apps and dedicated instructor and admin dashboards.",
    description:
      "A multi-platform learning management system featuring Flutter applications for iOS and Android learners, alongside web dashboards for instructors and administrators. Built with Laravel, PHP, React, TypeScript, and PostgreSQL.",
    overview: [
      "DigitalPM is a learning platform connecting learners and instructors through mobile applications and dedicated web portals.",
      "The learner experience is delivered through Flutter applications for iOS and Android. Instructors use a web dashboard to create and manage courses, sections, lessons, pricing, and learning content, while administrators manage users, instructor approvals, courses, and platform governance.",
      "The backend uses a Laravel modular monolith architecture with a versioned REST API for mobile communication, PostgreSQL for data storage, and Laravel Sanctum for API authentication. The web dashboards use Inertia.js, React, and TypeScript.",
    ],
    role: "Backend Developer",
    technologies: [
      "Laravel — Modular Monolith",
      "PHP",
      "Inertia.js",
      "React",
      "TypeScript",
      "Flutter — iOS & Android",
      "PostgreSQL",
      "Versioned REST API ",
      "Laravel Sanctum",
      "Laravel Policies",
      "Roles & Permissions",
    ],
    features: [
      "Flutter learner applications for iOS and Android",
      "Dedicated instructor dashboard",
      "Dedicated admin dashboard",
      "Instructor registration and approval workflows",
      "Course, section, and lesson management",
      "Course publishing and review workflows",
      "Learner enrollment and course access management",
      "Manual payment submission and verification",
      "Points-based course redemption",
      "Wallet and referral reward management",
      "Course access expiry and refund handling",
      "Role-based administration and permissions",
    ],

    contributions: [
      {
        title: "Course Management",
        description:
          "Worked on instructor course authoring workflows, including course details, sections, lessons, pricing, and video content management.",
      },
      {
        title: "Enrollment & Access Control",
        description:
          "Implemented enrollment-related business logic, including snapshotted course access terms and access expiration.",
      },
      {
        title: "Payment Workflows",
        description:
          "Developed manual payment submission and verification workflows with payment evidence, transaction consistency, and idempotent processing.",
      },
      {
        title: "Wallet & Points",
        description:
          "Worked on wallet ledger operations, referral rewards, and points-based course redemption.",
      },
      {
        title: "Administration",
        description:
          "Contributed to administrative user, instructor, and course governance with role-based permissions.",
      },
      {
        title: "Backend Engineering",
        description:
          "Worked on API endpoints, database design, business logic, and production-oriented backend workflows.",
      },
    ],
    images: [
      {
        src: "/images/projects/digitalpm/dashboard.png",
        label: "Dashboard",
        type: "web",
      },
    ],
    github: "",
    demo: "",
    color: "yellow",
  },

  {
    slug: "reward-system",
    number: "02",
    name: "Reward System",
    category: "Web Application",
    subtitle:
      "A customer loyalty platform designed to reward engagement through points and rewards.",
    description:
      "A full-stack customer loyalty system that helps businesses manage reward programs, allowing customers to earn and redeem points while providing an administrative dashboard to manage the loyalty experience.",
    overview: [
      "Reward System is a customer loyalty platform focused on encouraging customer engagement and retention through a points-based rewards experience.",
      "Customers can participate in reward programs, accumulate points, and use their rewards according to the platform's business rules. Administrators can manage the reward system and its operations through a web dashboard.",
      "The application uses Laravel and PHP for backend services, with Vue.js powering the frontend. It also makes use of Laravel's built-in capabilities for background jobs, task scheduling, email delivery, and other application services.",
    ],
    role: "Full Stack Developer",
    technologies: [
      "Laravel",
      "PHP",
      "Vue.js",
      "JavaScript",
      "REST API",
      "Laravel Queues",
      "Laravel Scheduler",
      "Laravel Mail",
      "Background Jobs",
      "Email Notifications",
    ],
    features: [
      "Customer loyalty and reward programs",
      "Points-based customer rewards",
      "Customer engagement and retention",
      "Reward management workflows",
      "Administrative dashboard",
      "Automated background processing",
      "Scheduled application tasks",
      "Email notifications",
      "Frontend and backend integration",
    ],
    contributions: [
      {
        title: "Backend Development",
        description:
          "Developed backend functionality using Laravel and PHP, implementing application logic and service integrations.",
      },
      {
        title: "Loyalty & Rewards",
        description:
          "Worked on the points-based reward system and customer loyalty workflows.",
      },
      {
        title: "Laravel Ecosystem",
        description:
          "Used Laravel queues, scheduled tasks, mail services, and background processing to support application workflows.",
      },
      {
        title: "Frontend Development",
        description:
          "Built interactive web interfaces using Vue.js and JavaScript.",
      },
      {
        title: "Application Integration",
        description:
          "Integrated frontend functionality with backend services and REST APIs.",
      },
    ],
    images: [
      {
        src: "/images/projects/reward-system/dashboard.png",
        label: "Dashboard",
        type: "web",
      },
    ],
    github: "",
    demo: "",
    color: "blue",
  },

  {
    slug: "wildlife-hub",
    number: "03",
    name: "Wildlife Hub",
    category: "Zoo Management & Conservation Platform",
    subtitle:
      "A platform connecting zoo visitors, animal conservation, and daily zoo operations.",
    description:
      "A web-based zoo and wildlife management platform where visitors can book zoo visits, adopt or sponsor animals, and where administrators and zookeepers coordinate animal care and daily operations.",
    overview: [
      "Wildlife Hub is a platform designed to connect zoo visitors with wildlife conservation while supporting the daily operations of a zoo.",
      "Visitors can explore animals, book zoo visits, and participate in conservation initiatives by adopting or sponsoring animals.",
      "The platform also provides dedicated dashboards for administrators and zookeepers. Administrators can manage zoo operations and assign animal-care tasks, such as feeding schedules, to zookeepers, who can manage and follow their assigned responsibilities.",
    ],
    role: "Full Stack Developer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "REST API",
      "Tailwind CSS",
      "Supabase",
    ],
    features: [
      "Online zoo visit booking",
      "Animal information and profiles",
      "Animal adoption and sponsorship",
      "Dedicated administrator dashboard",
      "Dedicated zookeeper dashboard",
      "Zookeeper task assignment and management",
      "Animal feeding and care responsibilities",
      "Zoo operations management",
      "Visitor-facing responsive website",
    ],
    contributions: [
      {
        title: "Full-Stack Development",
        description:
          "Developed the platform across frontend and backend functionality using Next.js, React, and TypeScript.",
      },
      {
        title: "Visitor Experience",
        description:
          "Implemented visitor-facing functionality for zoo visit bookings and animal adoption and sponsorship experiences.",
      },
      {
        title: "Administration Dashboard",
        description:
          "Worked on administrative workflows for managing zoo activities, animal-related operations, and zookeeper assignments.",
      },
      {
        title: "Zookeeper Management",
        description:
          "Developed workflows supporting zookeeper responsibilities, including assigned animal-care and feeding tasks.",
      },
    ],
    images: [
      {
        src: "/images/projects/wildlifehub/dashboard.png",
        label: "Website",
        type: "web",
      },
    ],
    github: "",
    demo: "",
    color: "yellow",
  },

  {
    slug: "snap-and-go",
    number: "04",
    name: "Snap & Go",
    category: "Gamified iOS Campus Tour Application",
    subtitle:
      "Turning university campus exploration into an interactive, team-based adventure.",
    description:
      "A gamified iOS application that transforms traditional university campus tours into interactive experiences. Students explore campus landmarks, complete photo-based challenges verified by a custom-trained machine-learning model, earn reward points, and compete through team leaderboards.",
    overview: [
      "Snap & Go is an interactive campus tour application designed primarily for high school students exploring universities. It makes traditional campus tours more engaging through location-based navigation, image recognition, quizzes, and team challenges.",
      "Students receive exploration tasks that require them to visit specific campus landmarks and take photos. A custom-trained image classification model analyzes submitted photos to identify the landmark. When the image is correctly recognized and meets the required confidence threshold, the task is validated and the student receives reward points.",
      "The application also provides interactive campus maps, dynamic route calculation, team creation and joining, leaderboards, quizzes, and an in-app shop where users can purchase and equip virtual accessories.",
      "The iOS application was developed using SwiftUI, while the Next.js backend provides API functionality and integrates MongoDB, Firebase authentication, and AWS S3 storage. Realm supports local data storage and offline access to selected data.",
    ],
    role: "Full Stack Developer",
    technologies: [
      "Swift",
      "SwiftUI",
      "MapKit",
      "Core Location",
      "Create ML",
      "Core ML",
      "Next.js",
      "MongoDB",
      "Firebase Authentication",
      "AWS S3",
      "Vercel",
      "Realm Database",
      "Kingfisher",
      "AVFoundation",
      "Core Image",
      "REST API",
    ],
    features: [
      "Interactive campus maps and faculty locations",
      "GPS-based navigation and dynamic route calculation",
      "Photo-based campus exploration tasks",
      "Custom-trained machine-learning landmark recognition",
      "Automatic photo verification and task completion",
      "Reward points for successfully verified challenges",
      "Snap Quiz and standard multiple-choice quizzes",
      "Team creation and joining",
      "Team leaderboard and points tracking",
      "Points-based reward system",
      "In-app shop with purchasable and equipable accessories",
      "Google Sign-In authentication",
      "QR code generation and scanning",
      "University and faculty information",
    ],
    contributions: [
      {
        title: "iOS Application Development",
        description:
          "Developed mobile application interfaces and functionality using Swift and SwiftUI, following a structured UI, ViewModel, and Model architecture.",
      },
      {
        title: "Campus Navigation",
        description:
          "Integrated Apple MapKit and Core Location for interactive campus maps, faculty markers, user location tracking, and dynamic route calculation.",
      },
      {
        title: "Machine Learning & Image Verification",
        description:
          "Trained a custom campus landmark image-classification model using Create ML and integrated it with Core ML. The application analyzes photos submitted for campus tasks, evaluates prediction confidence, and validates successful challenges before awarding points.",
      },
      {
        title: "Gamification & Team Features",
        description:
          "Worked on task-based challenges, quizzes, team participation, leaderboards, reward points, and virtual accessories to encourage student engagement.",
      },
      {
        title: "Backend Development",
        description:
          "Developed backend API functionality using Next.js and integrated MongoDB for application data, Firebase for Google authentication, and AWS S3 for image storage.",
      },
      {
        title: "Mobile Data & Media",
        description:
          "Used Realm for local database storage, Kingfisher for remote image loading and caching, and Apple's Core Image and AVFoundation frameworks for image and QR-related functionality.",
      },
    ],
    images: [
      {
        src: "/images/projects/snap-and-go/snap-go-home.png",
        label: "Home Screen",
        type: "mobile",
      },
      {
        src: "/images/projects/snap-and-go/snap-go-map.png",
        label: "Campus Navigation",
        type: "mobile",
      },
      {
        src: "/images/projects/snap-and-go/snap-go-leader-board.png",
        label: "Team Leaderboard",
        type: "mobile",
      },
    ],
    github: "https://github.com/Rowannnk/SnapNGo.git",
    demo: "",
    color: "blue",
  },

  {
    slug: "mcg-care",
    number: "05",
    name: "MCG Care Myanmar",
    category: "Air Conditioning Service Management Platform",
    subtitle:
      "Digitizing service bookings and automating technician assignments for MCG Myanmar.",
    description:
      "A full-stack air-conditioning service management platform developed for MCG Myanmar Co., Ltd. It connects customers, technicians, and administrators through iOS applications and a web dashboard, with an intelligent system that automatically assigns technicians based on skills, availability, and workload.",
    overview: [
      "MCG Care is a service management platform developed to modernize the air-conditioning service operations of MCG Myanmar Co., Ltd. It replaces manual booking and technician scheduling processes with a centralized digital system.",
      "Customers can browse air-conditioning products, book maintenance and repair services, upload photos of their AC units, view booking details and service history, and submit feedback. Technicians use the iOS app to view assigned jobs, manage their schedules, access customer information, and update job statuses.",
      "The platform's key feature is its intelligent technician auto-assignment system. It evaluates technician skill matching, availability, daily capacity, and weekly workload distribution to automatically select an appropriate technician for each booking.",
      "Administrators use a React.js web dashboard to manage bookings, customers, technicians, products, services, and business performance. The NestJS backend provides REST APIs and business logic, with MongoDB for data storage, Cloudinary for image management, and Nodemailer for email notifications.",
      "The system was demonstrated to MCG Myanmar stakeholders and tested using real-world booking workflows, helping improve scheduling efficiency and service coordination.",
    ],
    role: "Full Stack Developer ",
    technologies: [
      "SwiftUI",
      "Kingfisher",
      "React.js",
      "JavaScript",
      "NestJS",
      "Node.js",
      "MongoDB",
      "Cloudinary",
      "Nodemailer",
      "REST API",
      "Vercel",
    ],
    features: [
      "Customer iOS application",
      "Technician iOS application",
      "Administrator web dashboard",
      "Online air-conditioning service booking",
      "Preferred date and time selection",
      "Photo uploads for service requests",
      "Intelligent technician auto-assignment",
      "Skill-based technician matching",
      "Availability and workload-based scheduling",
      "Technician daily and upcoming job schedules",
      "Real-time booking and job status updates",
      "Email notifications for technician assignments",
      "Customer service history and feedback",
      "Air-conditioning product catalog",
      "Technician performance and workload monitoring",
      "Product, service, customer, and technician management",
      "Technician reward points for completed jobs",
    ],
    contributions: [
      {
        title: "Full-Stack System Development",
        description:
          "Designed and developed the complete platform independently, including customer and technician iOS applications, the administrator dashboard, backend services, and system integration.",
      },
      {
        title: "iOS Application Development",
        description:
          "Built customer and technician mobile applications using SwiftUI, including service booking, product browsing, job management, service history, and feedback functionality.",
      },
      {
        title: "Intelligent Technician Auto-Assignment",
        description:
          "Designed and implemented an automatic assignment algorithm that evaluates technician skills, availability, daily capacity, and weekly workload distribution to assign suitable technicians to service bookings.",
      },
      {
        title: "Backend & API Development",
        description:
          "Developed RESTful backend services using NestJS, implementing authentication, booking management, technician assignment, service workflows, and business logic.",
      },
      {
        title: "Admin Dashboard",
        description:
          "Built the React.js administration dashboard for managing bookings, customers, technicians, products, services, and operational performance.",
      },
      {
        title: "Database & File Management",
        description:
          "Designed MongoDB data structures for customer accounts, technicians, bookings, products, services, and job history. Integrated Cloudinary for image and file storage.",
      },
      {
        title: "Email Notifications & Integration",
        description:
          "Integrated Nodemailer to send email notifications when technicians receive new job assignments and booking updates.",
      },
      {
        title: "Testing & Deployment",
        description:
          "Tested the system with real booking workflows and MCG Myanmar operational data, demonstrated the platform to stakeholders, and deployed backend services using Vercel.",
      },
    ],
    images: [
      {
        src: "/images/projects/mcg-care/mcg-care-home.png",
        label: "Customer App",
        type: "mobile",
      },
      {
        src: "/images/projects/mcg-care/mcg-care-products.png",
        label: "Product Catalog",
        type: "mobile",
      },
      {
        src: "/images/projects/mcg-care/mcg-care-booking.png",
        label: "Service Booking",
        type: "mobile",
      },
    ],
    github: "https://github.com/MCG-Care",
    demo: "",
    color: "yellow",
  },

  {
    slug: "foodloop",
    number: "06",
    name: "FoodLoop",
    category: "Food Donation & Reservation Platform",
    subtitle:
      "Connecting food businesses with charities to reduce food waste through surplus food sharing.",
    description:
      "A web-based surplus food donation platform that connects restaurants, cafés, bakeries, and supermarkets with charities. Businesses can publish surplus food listings, while charities can browse available food, reserve quantities, and confirm collection.",
    overview: [
      "FoodLoop is a surplus food donation and reservation platform designed to reduce food waste by connecting food businesses with charitable organizations.",
      "Food businesses, acting as donors, can publish available surplus food with details such as quantity, category, and relevant dates. Charities, acting as recipients, can browse, search, and filter available listings before reserving the quantity they need.",
      "The platform manages the complete reservation lifecycle, from publishing food listings and making reservations to tracking collection status. Pickup confirmation can be handled through a pickup code or confirmation action.",
      "FoodLoop includes three user roles: donors, recipients, and administrators. Each role has dedicated functionality and access permissions, while administrators manage users, organizations, food categories, listings, and platform activity.",
    ],
    role: "Full Stack Developer",
    technologies: [
      "Laravel",
      "PHP",
      "Blade",
      "SQLite",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    features: [
      "Donor and recipient registration",
      "Role-based access control",
      "Food business and charity organization management",
      "Surplus food listing creation and management",
      "Food categories and listing details",
      "Browse, search, and filter available food",
      "Quantity-based food reservations",
      "Reservation status tracking",
      "Pickup confirmation using pickup codes or confirmation actions",
      "Donor listing and reservation management",
      "Recipient reservation management",
      "Administrator user and organization management",
      "Food category and listing administration",
      "Platform activity management",
    ],
    contributions: [
      {
        title: "Full-Stack Development",
        description:
          "Developed the web application using Laravel, PHP, and Blade, implementing both frontend interfaces and backend functionality.",
      },
      {
        title: "Food Listing Management",
        description:
          "Implemented donor workflows for publishing, updating, and managing surplus food listings with quantities, categories, and collection information.",
      },
      {
        title: "Reservation Workflow",
        description:
          "Developed recipient functionality for browsing available food, reserving required quantities, and tracking reservation statuses.",
      },
      {
        title: "Pickup & Collection Management",
        description:
          "Worked on collection confirmation workflows using pickup codes or confirmation actions to track successful food collection.",
      },
      {
        title: "Role-Based Management",
        description:
          "Implemented separate responsibilities and access permissions for donors, recipients, and administrators.",
      },
      {
        title: "Database Design",
        description:
          "Structured the application around connected data models, including users, organizations, food categories, food listings, reservations, and pickups, using SQLite.",
      },
    ],
    images: [
      {
        src: "/images/projects/food-loop/dashboard.png",
        label: "FoodLoop Dashboard",
        type: "web",
      },
    ],
    github: "https://github.com/Rowannnk/Foodshare.git",
    demo: "",
    color: "yellow",
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getAdjacentProjects = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1) return { previous: undefined, next: undefined };

  return {
    previous: projects[index - 1],
    next: projects[index + 1],
  };
};

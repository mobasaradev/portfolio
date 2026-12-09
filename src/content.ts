export const profile = {
  name: "Mobasara Khatun",
  firstName: "Mobasara",
  role: "Software Engineer",
  email: "mobasaradev@gmail.com",
  linkedin: "https://www.linkedin.com/in/mobasaradev/",
  github: "https://github.com/mobasaradev",
  resumeUrl: "/mobasara-khatun-resume.pdf",
  summary:
    "Flutter Developer with 3+ years of experience building, maintaining and releasing production Android and iOS apps, including multi-vendor eCommerce, ride-sharing and mobile banking apps.",
  summaryMore:
    "Skilled in Dart, Flutter, Riverpod, GetX, REST APIs, real-time features (Socket.IO, FCM, Google Maps), CI/CD and release management. Works across the full SDLC and applies the AI-Driven Development Life Cycle (AI-DLC) with custom AI agent skills in Claude Code and Gemini (Google Antigravity) to speed up code review, automation and QA.",
};

export const about = {
  headline: "I build Flutter apps used by over a million people, from first commit to App Store release.",
  body: [
    "For 3+ years I've built, maintained and released production Android and iOS apps across eCommerce, ride-sharing and mobile banking — writing clean, modular code and shipping regular updates.",
    "I work across the full SDLC and use an AI-driven workflow (AI-DLC) with custom agent skills in Claude Code and Gemini to speed up code review, automation and QA.",
  ],
  facts: [
    { label: "Currently", value: "Software Engineer Grade I, 6amTech" },
    { label: "Based in", value: "Bangladesh" },
    { label: "Experience", value: "3+ years with Flutter" },
    { label: "Education", value: "BA, English Literature" },
  ],
};

export const stats = [
  { value: "3+", label: "Years shipping Flutter" },
  { value: "1M+", label: "Users served at Garibook" },
  { value: "4.7", label: "Top store rating" },
  { value: "9", label: "Production apps on Android & iOS" },
];

export const experience = [
  {
    role: "Software Engineer Grade I",
    company: "6amTech",
    period: "Jan 2026 – Present",
    points: [
      "Develop and maintain 6amMart and StackFood, multi-vendor eCommerce products, each with a User app, Store app and Delivery Man app on Android and iOS.",
      "Maintain production code structure, a branch-based GitHub workflow, CI/CD pipelines, deep linking, app versioning and client support.",
      "Implement Socket.IO, Firebase Cloud Messaging (FCM), Google Maps, video player, local database and Google and Apple Sign-In.",
      "Apply an AI-DLC agentic workflow with Claude Code and Gemini (Google Antigravity) across the SDLC, using custom skills: Skill Creator, Code Review, Custom Automation, Flutter Layout Basics and Visual QA.",
    ],
  },
  {
    role: "Mobile Application Developer",
    company: "Garibook",
    period: "Jan 2025 – Dec 2025",
    points: [
      "Developed new features and UI/UX improvements for a live app on Google Play Store and Apple App Store.",
      "Reviewed code with teammates, reduced unnecessary dependencies and simplified existing code to improve performance.",
      "Fixed bugs and shipped regular updates across Android and iOS.",
    ],
  },
  {
    role: "Flutter Developer",
    company: "Connekt Studio",
    period: "Mar 2023 – Dec 2024",
    points: [
      "First and only Flutter developer; built the mobile app front end from scratch to match the existing website's design and flow.",
      "Wrote clean, modular, reusable code and managed GitHub branches and version control independently.",
      "Built and tested APKs and improved responsiveness and UI performance in a remote setup.",
    ],
  },
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  tag: string;
  points: string[];
  stack: string[];
  overview: string[];
  techStack: { group: string; items: string[] }[];
  company?: string;
  role?: string;
  period?: string;
  apps: string[];
  built: string[];
  results?: { value: string; label: string }[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "6ammart",
    name: "6amMart",
    kind: "Multi-vendor eCommerce super app platform",
    tag: "3 connected apps",
    points: [
      "Multi-vendor marketplace covering Grocery, Food, Pharmacy, Shop, Parcel and Rental.",
      "Features across the Customer, Store and Deliveryman apps on Android and iOS.",
      "Real-time features with Socket.IO, FCM, Google Maps and deep linking.",
    ],
    stack: ["Flutter", "Socket.IO", "FCM", "Google Maps", "Deep Linking"],
    overview: [
      "A multi-vendor delivery platform by 6amTech, sold on CodeCanyon. One system runs six businesses — Grocery, Food, Pharmacy, Shop, Parcel and Rental — through a shared Customer app, Store app and Deliveryman app.",
      "As Software Engineer Grade I since January 2026, I develop and maintain features across all three Flutter apps on Android and iOS, keeping the production code structured and releases versioned.",
      "The hard part is real time across three apps: orders, store updates and rider locations have to reach everyone instantly (Socket.IO, FCM, Google Maps), and deep links open the right screen. Buyers run the product under their own brand, so every change must stay stable across many installations.",
    ],
    techStack: [
      { group: "Framework", items: ["Flutter", "Dart"] },
      { group: "State & architecture", items: ["GetX", "Repository pattern", "MVC"] },
      { group: "Backend & APIs", items: ["REST API", "Laravel backend", "Firebase"] },
      { group: "Real-time & location", items: ["Socket.IO", "FCM", "Google Maps", "Geolocator"] },
      { group: "Auth & media", items: ["Google Sign-In", "Apple Sign-In", "Video player"] },
      { group: "Storage", items: ["Local database", "Shared Preferences"] },
      { group: "Delivery", items: ["Deep linking", "Git & GitHub", "CI/CD", "App versioning"] },
    ],
    company: "6amTech",
    role: "Software Engineer Grade I",
    period: "Jan 2026 – Present",
    apps: ["Customer App", "Store App", "Deliveryman App"],
    built: [
      "Contributed to the multi-vendor marketplace solution covering 6 business modules: Grocery, Food, Pharmacy, Shop, Parcel and Rental.",
      "Developed and maintained features across the Customer App, Store App and Deliveryman App on Android and iOS.",
      "Implemented real-time features using Socket.IO, Firebase Cloud Messaging (FCM), Google Maps integration and deep linking.",
    ],
    results: [
      { value: "6", label: "Business modules" },
      { value: "3", label: "Connected apps" },
      { value: "2", label: "Platforms: Android & iOS" },
    ],
    links: [
      {
        label: "View on CodeCanyon",
        href: "https://codecanyon.net/item/6ammart-multivendor-food-grocery-ecommerce-parcel-pharmacy-delivery-app-with-admin-website/36772112",
      },
    ],
  },
  {
    slug: "stackfood",
    name: "StackFood",
    kind: "Multi-restaurant online food delivery solution",
    tag: "3 connected apps",
    points: [
      "Ordering and delivery system linking restaurants, customers and delivery personnel.",
      "Maintained and enhanced core functionality across Customer, Restaurant and Deliveryman apps.",
      "REST APIs for order management, live tracking via Google Maps and FCM push notifications.",
    ],
    stack: ["Flutter", "REST API", "Google Maps", "FCM"],
    overview: [
      "A multi-restaurant food ordering and delivery solution by 6amTech, sold on CodeCanyon, with a Laravel admin and restaurant panel behind three Flutter apps.",
      "I maintain and enhance core features across the Customer, Restaurant and Deliveryman apps, alongside 6amMart, which shares much of the same architecture.",
      "The focus is the order lifecycle: placing an order, restaurant confirmation, rider pickup and live tracking on Google Maps, with FCM notifications at every step and REST APIs keeping the three apps in sync.",
    ],
    techStack: [
      { group: "Framework", items: ["Flutter", "Dart"] },
      { group: "State & architecture", items: ["GetX", "Repository pattern"] },
      { group: "Backend & APIs", items: ["REST API", "Laravel admin & restaurant panel", "Firebase"] },
      { group: "Real-time & location", items: ["FCM", "Google Maps", "Geolocator"] },
      { group: "Storage", items: ["Local database", "Shared Preferences"] },
      { group: "Delivery", items: ["Git & GitHub", "CI/CD", "App versioning"] },
    ],
    company: "6amTech",
    role: "Software Engineer Grade I",
    period: "Jan 2026 – Present",
    apps: ["Customer App", "Restaurant App", "Deliveryman App"],
    built: [
      "Worked on the multi-restaurant food ordering and delivery system, supporting seamless interaction between restaurants, customers and delivery personnel.",
      "Maintained and enhanced core functionality across the Customer App, Restaurant App and Deliveryman App built with Flutter.",
      "Integrated REST APIs for order management, live order tracking via Google Maps, and push notifications via FCM.",
    ],
    results: [
      { value: "3", label: "Connected apps" },
      { value: "2", label: "Platforms: Android & iOS" },
    ],
    links: [
      {
        label: "View on CodeCanyon",
        href: "https://codecanyon.net/item/stackfood-multi-restaurant-food-delivery-app-with-laravel-admin-and-restaurant-panel-v10/33571750",
      },
    ],
  },
  {
    slug: "garibook",
    name: "Garibook",
    kind: "Ride-booking & ride-sharing apps",
    tag: "1M+ users",
    points: [
      "Ride-booking and driver apps serving 1M+ users and 50,000+ drivers, rated up to 4.7+.",
      "Google Sign-In, latest Flutter upgrade and legacy restructure: dependencies cut from 78 to 54.",
      "Real-time live support with Supabase and a top-driver leaderboard by trips and earnings.",
    ],
    stack: ["Flutter", "Riverpod", "HTTP", "REST API", "Supabase", "Google Sign-In"],
    overview: [
      "A Bangladeshi ride-booking platform for in-city rides and intercity trips, with separate rider and driver apps on Google Play and the App Store, serving 1M+ users and 50,000+ drivers.",
      "As Mobile Application Developer through 2025, I shipped new features and UI improvements, reviewed code with the team and released regular updates for both platforms.",
      "Much of the work was modernising a legacy codebase: upgrading to the latest Flutter, restructuring code and cutting packages from 78 to 54. I also added Google Sign-In, a Supabase-powered live support system and a driver leaderboard.",
    ],
    techStack: [
      { group: "Framework", items: ["Flutter", "Dart"] },
      { group: "State & architecture", items: ["Riverpod", "Clean Architecture"] },
      { group: "Backend & APIs", items: ["REST API", "HTTP", "Supabase (Realtime)"] },
      { group: "Maps & notifications", items: ["Google Maps", "FCM"] },
      { group: "Auth", items: ["Google Sign-In"] },
      { group: "UI", items: ["Splash animations (Lottie)", "Custom typography"] },
      { group: "Delivery", items: ["Google Play", "App Store", "Git & GitHub", "Shorebird"] },
    ],
    company: "Garibook",
    role: "Mobile Application Developer",
    period: "Jan 2025 – Dec 2025",
    apps: ["Rider App", "Driver App"],
    built: [
      "Maintained and improved ride-booking and driver apps serving 1M+ users and 50,000+ drivers, with top Play Store and App Store ratings (up to 4.7+).",
      "Integrated Google Sign-In, upgraded to the latest Flutter version, and restructured legacy code, reducing package dependencies from 78 to 54.",
      "Built new UI components connected to REST APIs with HTTP and Riverpod, added splash animations, and redesigned typography.",
      "Developed a real-time live support system with Supabase and a leaderboard of top drivers sorted by completed trips and earnings.",
    ],
    results: [
      { value: "1M+", label: "Users" },
      { value: "50K+", label: "Drivers" },
      { value: "4.7", label: "Top store rating" },
      { value: "9", label: "Production apps on Android & iOS" },
    ],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.garibook.user" },
      { label: "App Store", href: "https://apps.apple.com/app/id6444159035" },
    ],
  },
  {
    slug: "zura-pay",
    name: "Zura Pay",
    kind: "Mobile banking app (Nigeria)",
    tag: "Built from scratch",
    points: [
      "Full UI from scratch with responsive layouts across devices.",
      "Firebase Authentication and FCM for secure login and push notifications.",
      "Money transfers, transaction history, virtual cards and mobile top-up using MVVM with GetX.",
    ],
    stack: ["Flutter", "GetX", "MVVM", "Firebase Auth", "FCM", "REST API"],
    overview: [
      "A mobile banking app for Nigeria covering money transfers, transaction history, virtual cards and mobile top-up.",
      "I built the full UI from scratch, with responsive layouts that work across phone sizes, and implemented the core money features.",
      "Banking apps need trust: secure login with Firebase Authentication, push notifications for every transaction, and a clean MVVM structure with GetX so business logic stays separate from the UI.",
    ],
    techStack: [
      { group: "Framework", items: ["Flutter", "Dart"] },
      { group: "State & architecture", items: ["GetX", "MVVM"] },
      { group: "Backend & APIs", items: ["REST API", "Firebase Authentication", "FCM"] },
      { group: "Security & storage", items: ["Flutter Secure Storage", "Shared Preferences"] },
      { group: "UI", items: ["Responsive layouts", "Custom design system"] },
    ],
    apps: ["Mobile Banking App"],
    built: [
      "Built the full UI from scratch with responsive layouts across devices.",
      "Integrated Firebase Authentication and Firebase Cloud Messaging (FCM) for secure login and push notifications.",
      "Implemented money transfers, transaction history, virtual cards and mobile top-up using MVVM with GetX and REST APIs.",
    ],
    links: [],
  },
];

export const workflow = [
  {
    title: "Plan",
    detail: "Break features down across the SDLC and turn repeated tasks into reusable agent skills.",
    tools: ["Claude Code", "Gemini (Antigravity)", "Skill Creator"],
  },
  {
    title: "Build",
    detail: "Write Flutter screens and features with agent help, following layout rules the agent knows.",
    tools: ["Claude Code", "Flutter Layout Basics"],
  },
  {
    title: "Review",
    detail: "Run AI-assisted code review on every branch before it is merged.",
    tools: ["Code Review", "GitHub"],
  },
  {
    title: "QA",
    detail: "Check screens visually and catch layout and behaviour issues early.",
    tools: ["Visual QA"],
  },
  {
    title: "Release",
    detail: "Automate builds, versioning and store releases, with over-the-air fixes when needed.",
    tools: ["Custom Automation", "CI/CD", "Shorebird"],
  },
];

export type Skill = { name: string; detail: string; usedAt: string[] };
export type SkillGroup = { id: string; title: string; intro: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    title: "Mobile",
    intro: "Cross-platform apps for Android and iOS from a single Flutter codebase, shipped to real users since 2023.",
    items: [
      {
        name: "Dart",
        detail: "The language behind every app I've built and maintained, from a first front end to multi-app commerce platforms.",
        usedAt: ["6amTech", "Garibook", "Connekt Studio"],
      },
      {
        name: "Flutter",
        detail: "Production apps on Google Play and the App Store: a from-scratch front end matching an existing website, a ride-booking platform, and User, Store and Delivery Man apps for 6amMart and StackFood.",
        usedAt: ["6amTech", "Garibook", "Connekt Studio"],
      },
      {
        name: "Riverpod",
        detail: "State management for new UI components wired to REST APIs over HTTP in the Garibook rider and driver apps.",
        usedAt: ["Garibook"],
      },
      {
        name: "GetX",
        detail: "State management, routing and dependency injection for Zura Pay's money transfers, virtual cards and top-up flows.",
        usedAt: ["Zura Pay"],
      },
      {
        name: "MVVM",
        detail: "Architecture for Zura Pay, keeping banking logic separate from a fully custom, responsive UI.",
        usedAt: ["Zura Pay"],
      },
      {
        name: "MVC",
        detail: "Model-View-Controller structure that keeps data, UI and app logic in separate, easy-to-follow layers.",
        usedAt: [],
      },
      {
        name: "Clean Architecture",
        detail: "Presentation, domain and data layers with dependencies pointing inward, so features stay testable and easy to change.",
        usedAt: [],
      },
      {
        name: "DDD",
        detail: "Domain-Driven Design: modelling code around real business concepts like orders, stores and deliveries, with clear boundaries between them.",
        usedAt: [],
      },
      {
        name: "Android & iOS",
        detail: "Shipping the same features and fixes to both platforms, including native-feeling Google and Apple Sign-In.",
        usedAt: ["6amTech", "Garibook"],
      },
    ],
  },
  {
    id: "ai",
    title: "AI-Assisted Development",
    intro: "An AI-Driven Development Life Cycle with custom agent skills, used to speed up code review, automation and QA.",
    items: [
      {
        name: "AI-DLC",
        detail: "The AI-Driven Development Life Cycle applied across planning, building, reviewing and testing at 6amTech.",
        usedAt: ["6amTech"],
      },
      {
        name: "SDLC",
        detail: "Work across the full software lifecycle: requirements, implementation, code review, testing, release and client support.",
        usedAt: ["6amTech", "Garibook", "Connekt Studio"],
      },
      {
        name: "Claude Code",
        detail: "Agentic coding in the terminal and IDE, driven by custom skills for review, automation and layout checks.",
        usedAt: ["6amTech"],
      },
      {
        name: "Gemini (Google Antigravity)",
        detail: "A second agentic environment in the same workflow, used alongside Claude Code across the SDLC.",
        usedAt: ["6amTech"],
      },
      {
        name: "Custom Agent Skills",
        detail: "Built and used Skill Creator, Code Review, Custom Automation, Flutter Layout Basics and Visual QA skills.",
        usedAt: ["6amTech"],
      },
      {
        name: "Agentic Workflows",
        detail: "Multi-step agent workflows that take on repetitive review and QA work so releases move faster.",
        usedAt: ["6amTech"],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Integration",
    intro: "Connecting apps to APIs, auth and real-time data services.",
    items: [
      {
        name: "REST API",
        detail: "Order management for StackFood, banking features for Zura Pay and new Garibook screens, all backed by REST endpoints.",
        usedAt: ["StackFood", "Zura Pay", "Garibook"],
      },
      {
        name: "HTTP",
        detail: "Networking layer paired with Riverpod for Garibook's new UI components.",
        usedAt: ["Garibook"],
      },
      {
        name: "Firebase Authentication",
        detail: "Secure login for the Zura Pay mobile banking app.",
        usedAt: ["Zura Pay"],
      },
      {
        name: "Firebase Cloud Messaging",
        detail: "Push notifications for order updates, delivery status and banking alerts.",
        usedAt: ["6amMart", "StackFood", "Zura Pay"],
      },
      {
        name: "Supabase",
        detail: "Real-time live support system for Garibook riders and drivers.",
        usedAt: ["Garibook"],
      },
    ],
  },
  {
    id: "release",
    title: "DevOps & Release",
    intro: "Getting builds out the door reliably and keeping live apps healthy.",
    items: [
      {
        name: "CI/CD Pipelines",
        detail: "Automated build and release pipelines for multi-app eCommerce products.",
        usedAt: ["6amTech"],
      },
      {
        name: "Git & GitHub",
        detail: "Daily version control; managed branches independently as the only Flutter developer at Connekt Studio.",
        usedAt: ["6amTech", "Garibook", "Connekt Studio"],
      },
      {
        name: "Branching Strategy",
        detail: "Branch-based GitHub workflow that keeps production code stable while features are in progress.",
        usedAt: ["6amTech", "Connekt Studio"],
      },
      {
        name: "Shorebird",
        detail: "Over-the-air code push for Flutter, so fixes reach users without waiting on a full store release.",
        usedAt: [],
      },
      {
        name: "Google Play Store & Apple App Store",
        detail: "Regular releases and updates for live apps, including Garibook's highly rated rider and driver apps.",
        usedAt: ["6amTech", "Garibook"],
      },
      {
        name: "App Versioning",
        detail: "Version and build-number management across several apps released in parallel.",
        usedAt: ["6amTech"],
      },
    ],
  },
  {
    id: "realtime",
    title: "Real-time & Platform",
    intro: "The features that make an app feel live: tracking, messaging, links and offline data.",
    items: [
      {
        name: "Socket.IO",
        detail: "Real-time updates across the 6amMart Customer, Store and Deliveryman apps.",
        usedAt: ["6amMart", "6amTech"],
      },
      {
        name: "Google Maps",
        detail: "Live order tracking for StackFood and location features for 6amMart deliveries.",
        usedAt: ["6amMart", "StackFood"],
      },
      {
        name: "Push Notifications",
        detail: "Timely alerts for orders, deliveries and transactions via FCM.",
        usedAt: ["6amMart", "StackFood", "Zura Pay"],
      },
      {
        name: "Deep Linking",
        detail: "Links that open the right screen inside the app, from marketing pages to order details.",
        usedAt: ["6amMart", "6amTech"],
      },
      {
        name: "Local Database",
        detail: "On-device storage for faster loads and data that survives restarts.",
        usedAt: ["6amTech"],
      },
      {
        name: "Social Sign-In",
        detail: "Google and Apple Sign-In for 6amTech products and Google Sign-In for Garibook.",
        usedAt: ["6amTech", "Garibook"],
      },
      {
        name: "OOP",
        detail: "Clean, modular, reusable code that teammates can extend without rewriting.",
        usedAt: ["Connekt Studio", "Garibook"],
      },
    ],
  },
  {
    id: "soft",
    title: "Soft Skills",
    intro: "How I work with people, not just code.",
    items: [
      {
        name: "Communication",
        detail: "Client support for 6amTech products, turning customer issues into clear fixes.",
        usedAt: ["6amTech"],
      },
      {
        name: "Team Collaboration",
        detail: "Code reviews with teammates at Garibook to simplify code and cut unnecessary dependencies.",
        usedAt: ["Garibook"],
      },
      {
        name: "Problem-Solving",
        detail: "Restructured Garibook's legacy code and reduced package dependencies from 78 to 54.",
        usedAt: ["Garibook"],
      },
      {
        name: "Time Management",
        detail: "Delivered a full app front end as the only Flutter developer in a remote setup.",
        usedAt: ["Connekt Studio"],
      },
      {
        name: "Adaptability",
        detail: "Moved between eCommerce, ride-sharing and mobile banking, each with very different requirements.",
        usedAt: ["6amTech", "Garibook", "Zura Pay"],
      },
    ],
  },
];

/** Compact list for the homepage, derived from the detailed data. */
export const skills = skillGroups.map((g) => ({
  id: g.id,
  title: g.title,
  items: g.items.map((s) => s.name),
}));

export const education = {
  degree: "Bachelor of Arts, English Literature",
  school: "National University, Bangladesh",
};

export const certifications = [
  { issuer: "Udemy", title: "Flutter & Dart: The Complete Guide" },
  { issuer: "SkillUp", title: "Simplilearn" },
];

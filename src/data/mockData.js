// 1. User Model (students, instructors, admins)
export const INITIAL_USERS = [
    {
        id: "u1",
        name: "Aarav Patel",
        email: "student@nuvora.dev",
        password: "password123",
        role: "student",
        phone: "+91 98765 43210",
        bio: "Frontend learner exploring Next.js and modern JavaScript.",
        status: "active",
        createdAt: "2026-02-10",
    },
    {
        id: "u2",
        name: "Maya Lin",
        email: "maya@nuvora.dev",
        password: "password123",
        role: "instructor",
        phone: "+1 415 555 0198",
        bio: "Staff frontend engineer with 10+ years building React & Next.js apps.",
        status: "active",
        createdAt: "2025-11-04",
    },
    {
        id: "u3",
        name: "Claire Bennett",
        email: "admin@nuvora.dev",
        password: "password123",
        role: "admin",
        phone: "+1 212 555 0144",
        bio: "Platform administrator managing courses, users, and quality.",
        status: "active",
        createdAt: "2025-09-01",
    },
];

// 2. Category Model
export const INITIAL_CATEGORIES = [
    {
        id: "cat-1",
        slug: "web-development",
        name: "Web Development",
        description: "HTML, CSS, JavaScript, React, Next.js & full-stack apps",
        status: "active",
    },
    {
        id: "cat-2",
        slug: "data-science",
        name: "Data Science & AI",
        description: "Python, machine learning, analytics & AI workflows",
        status: "active",
    },
    {
        id: "cat-3",
        slug: "ui-ux-design",
        name: "UI/UX Design",
        description: "Figma, design systems, wireframing & user research",
        status: "active",
    },
    {
        id: "cat-4",
        slug: "mobile-development",
        name: "Mobile Development",
        description: "React Native, Expo, iOS & Android engineering",
        status: "active",
    },
    {
        id: "cat-5",
        slug: "business-marketing",
        name: "Business & Marketing",
        description: "SEO, product growth, strategy & branding",
        status: "active",
    },
    {
        id: "cat-6",
        slug: "cloud-devops",
        name: "Cloud & DevOps",
        description: "Docker, Kubernetes, AWS & CI/CD automation",
        status: "active",
    },
];

// 3. Instructor Model
export const INITIAL_INSTRUCTORS = [
    {
        id: "inst-1",
        image: "/images/instructors/maya.jpg",
        userId: "u2",
        name: "Maya Lin",
        title: "Staff Frontend Engineer",
        email: "maya@nuvora.dev",
        bio: "10+ years shipping production React and Next.js platforms. Passionate about clean JavaScript architecture.",
        rating: 4.9,
        studentsCount: 18400,
        expertise: ["Next.js", "JavaScript", "React", "Tailwind CSS"],
        avatarColor: "bg-indigo-600",
    },
    {
        id: "inst-2",
        image: "/images/instructors/daniel.jpg",
        userId: null,
        name: "Daniel Okafor",
        title: "Lead ML Engineer",
        email: "daniel@nuvora.dev",
        bio: "Helps developers understand practical Python, machine learning pipelines, and applied AI tools.",
        rating: 4.8,
        studentsCount: 12300,
        expertise: ["Python", "Machine Learning", "SQL", "LLMs"],
        avatarColor: "bg-emerald-600",
    },
    {
        id: "inst-3",
        image: "/images/instructors/sofia.jpg",
        userId: null,
        name: "Sofia Reyes",
        title: "Principal Product Designer",
        email: "sofia@nuvora.dev",
        bio: "Teaches design systems, visual hierarchy, and developer-friendly Figma handoffs.",
        rating: 4.8,
        studentsCount: 8900,
        expertise: ["Figma", "UI Design", "Design Systems", "UX Research"],
        avatarColor: "bg-rose-600",
    },
    {
        id: "inst-4",
        image: "/images/instructors/rohan.jpg",
        userId: null,
        name: "Rohan Verma",
        title: "Cloud & DevOps Architect",
        email: "rohan@nuvora.dev",
        bio: "Automating containers, cloud deployments, and CI/CD workflows for modern teams.",
        rating: 4.7,
        studentsCount: 5400,
        expertise: ["Docker", "Kubernetes", "CI/CD", "Linux"],
        avatarColor: "bg-slate-700",
    },
];

// 4. Course Model
export const INITIAL_COURSES = [
    {
        id: "c1",
        slug: "modern-nextjs-javascript-bootcamp",
        title: "Modern Next.js & JavaScript Bootcamp",
        subtitle: "Build multi-page web apps with App Router, Redux Toolkit, and Tailwind CSS.",
        description:
            "Learn Next.js from scratch using clean JavaScript. Build dynamic routes, state management with Redux Toolkit, responsive layouts, and an admin dashboard.",
        categoryId: "cat-1",
        instructorId: "inst-1",
        level: "Beginner",
        price: 49,
        originalPrice: 119,
        rating: 4.9,
        reviewCount: 418,
        studentsCount: 6840,
        durationHours: 18.5,
        language: "English",
        status: "published",
        featured: true,
        badge: "Bestseller",
        gradient: "from-indigo-600 via-violet-600 to-purple-700",
        syllabus: [
            "Next.js App Router & Layouts",
            "Reusable Components & Tailwind CSS",
            "Redux Toolkit State Management",
            "Forms, Validation & Deployment",
        ],
        updatedAt: "2026-11-20",
    },
    {
        id: "c2",
        slug: "javascript-deep-dive-async-architecture",
        title: "JavaScript Deep Dive: Async & Architecture",
        subtitle: "Master closures, promises, async/await, and modular frontend code.",
        description:
            "Go beyond syntax and understand how JavaScript works under the hood so you can build reliable web applications with confidence.",
        categoryId: "cat-1",
        instructorId: "inst-1",
        level: "Intermediate",
        price: 0,
        originalPrice: 0,
        rating: 4.8,
        reviewCount: 289,
        studentsCount: 11250,
        durationHours: 9.5,
        language: "English",
        status: "published",
        featured: true,
        badge: "Free",
        gradient: "from-sky-500 via-blue-600 to-indigo-700",
        syllabus: [
            "Scope, Closures & Hoisting",
            "Event Loop & Call Stack",
            "Promises & async/await Patterns",
        ],
        updatedAt: "2026-10-12",
    },
    {
        id: "c3",
        slug: "practical-machine-learning-python",
        title: "Practical Machine Learning & AI with Python",
        subtitle: "Clean datasets, train ML models, and build practical AI workflows.",
        description:
            "A hands-on course covering pandas, feature engineering, model evaluation, and integrating AI APIs into web products.",
        categoryId: "cat-2",
        instructorId: "inst-2",
        level: "Intermediate",
        price: 59,
        originalPrice: 149,
        rating: 4.9,
        reviewCount: 512,
        studentsCount: 7930,
        durationHours: 24,
        language: "English",
        status: "published",
        featured: true,
        badge: "Bestseller",
        gradient: "from-emerald-500 via-teal-600 to-cyan-700",
        syllabus: [
            "NumPy & pandas Essentials",
            "Supervised & Unsupervised Learning",
            "Model Evaluation & Deployment",
        ],
        updatedAt: "2026-12-02",
    },
    {
        id: "c4",
        slug: "ui-ux-design-systems-figma",
        title: "UI/UX Design Systems & Figma Mastery",
        subtitle: "Design accessible interfaces, component libraries, and dev-ready specs.",
        description:
            "Create consistent spacing, typography, and color token systems that translate smoothly into Tailwind CSS and React components.",
        categoryId: "cat-3",
        instructorId: "inst-3",
        level: "Beginner",
        price: 39,
        originalPrice: 89,
        rating: 4.8,
        reviewCount: 246,
        studentsCount: 4120,
        durationHours: 14,
        language: "English",
        status: "published",
        featured: true,
        badge: "Top Rated",
        gradient: "from-rose-500 via-pink-600 to-fuchsia-700",
        syllabus: [
            "Visual Hierarchy & Typography",
            "Color Tokens & Accessibility",
            "Auto Layout & Component Variants",
        ],
        updatedAt: "2026-11-08",
    },
    {
        id: "c5",
        slug: "react-native-expo-mobile-apps",
        title: "React Native & Expo: Ship Mobile Apps",
        subtitle: "Turn your JavaScript skills into polished iOS and Android apps.",
        description:
            "Learn mobile navigation, offline storage, animations, and preparing builds for the App Store and Google Play.",
        categoryId: "cat-4",
        instructorId: "inst-1",
        level: "Intermediate",
        price: 44,
        originalPrice: 99,
        rating: 4.7,
        reviewCount: 164,
        studentsCount: 2890,
        durationHours: 16,
        language: "English",
        status: "published",
        featured: false,
        badge: "New",
        gradient: "from-cyan-500 via-sky-600 to-blue-700",
        syllabus: [
            "Expo Setup & Core UI",
            "Navigation & State",
            "App Store Deployment",
        ],
        updatedAt: "2026-09-27",
    },
    {
        id: "c6",
        slug: "docker-kubernetes-ci-cd",
        title: "Docker, Kubernetes & CI/CD in Practice",
        subtitle: "Containerize apps and automate zero-downtime cloud deployments.",
        description:
            "Build minimal Docker images, orchestrate multi-service apps, and ship safely using automated CI/CD pipelines.",
        categoryId: "cat-6",
        instructorId: "inst-4",
        level: "Advanced",
        price: 54,
        originalPrice: 129,
        rating: 4.8,
        reviewCount: 215,
        studentsCount: 3180,
        durationHours: 19,
        language: "English",
        status: "published",
        featured: false,
        badge: "Popular",
        gradient: "from-slate-700 via-slate-800 to-zinc-900",
        syllabus: [
            "Dockerfiles & Layer Caching",
            "Docker Compose Networking",
            "CI/CD Pipelines & Monitoring",
        ],
        updatedAt: "2026-11-14",
    },
];

// 5. CourseContent Model (lessons belonging to courses)
export const INITIAL_COURSE_CONTENT = [
    { id: "cnt-1", courseId: "c1", section: "Getting Started", title: "How the App Router works", type: "video", duration: "12:30", order: 1, isPreview: true },
    { id: "cnt-2", courseId: "c1", section: "Getting Started", title: "Project folders & layouts", type: "video", duration: "16:45", order: 2, isPreview: true },
    { id: "cnt-3", courseId: "c1", section: "State Management", title: "Setting up Redux Toolkit", type: "video", duration: "21:10", order: 3, isPreview: false },
    { id: "cnt-4", courseId: "c1", section: "State Management", title: "Practice Quiz: Slices & Actions", type: "quiz", duration: "10:00", order: 4, isPreview: false },
    { id: "cnt-5", courseId: "c2", section: "Core JS", title: "Scope chains & closures", type: "video", duration: "15:20", order: 1, isPreview: true },
    { id: "cnt-6", courseId: "c2", section: "Async JS", title: "Event loop visualized", type: "video", duration: "14:10", order: 2, isPreview: false },
    { id: "cnt-7", courseId: "c3", section: "Data Prep", title: "NumPy & pandas fast track", type: "video", duration: "23:10", order: 1, isPreview: true },
    { id: "cnt-8", courseId: "c4", section: "Foundations", title: "Hierarchy, rhythm & whitespace", type: "video", duration: "14:50", order: 1, isPreview: true },
];

// 6. Enrollment Model
export const INITIAL_ENROLLMENTS = [
    {
        id: "enr-1",
        userId: "u1",
        courseId: "c2",
        status: "active", // active | completed | cancelled
        progress: 50,
        completedContentIds: ["cnt-5"],
        enrolledAt: "2026-11-15",
    },
    {
        id: "enr-2",
        userId: "u1",
        courseId: "c4",
        status: "active",
        progress: 100,
        completedContentIds: ["cnt-8"],
        enrolledAt: "2026-12-01",
    },
];

// 7. Payment Model
export const INITIAL_PAYMENTS = [
    {
        id: "pay-1001",
        userId: "u1",
        courseId: "c4",
        amount: 39,
        method: "card", // card | upi | netbanking
        status: "paid", // paid | pending | refunded | failed
        transactionRef: "TXN-894210",
        paidAt: "2026-12-01",
    },
];

// Helpers
export function formatPrice(price) {
    if (!price || Number(price) === 0) return "Free";
    return `$${Number(price)}`;
}

export function getInitials(name = "?") {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join("");
}
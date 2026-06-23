export const config = {
    developer: {
        name: "Kishan",
        fullName: "Kishan Rana",
        title: "B.Tech @CS Student",
        description: "3D web learner and vibe coder building interactive websites with Three.js and React Three Fiber."
    },
    social: {
        github: "kishan0609rana",
        email: "kishan0609rana@gmail.com",
        location: "Surat, India",
        whatsapp: "917861071815"
    },
    about: {
        title: "About Me",
        description: "I am currently pursuing a B.Tech in Computer Engineering at SCET, Surat. I'm learning 3D web development, with a growing focus on Cloud Computing. In my free time, I enjoy reading philosophy and learning Spanish."
    },
    // Career & education timeline. Adjust freely as new milestones happen.
    experiences: [
        {
            position: "B.Tech, Computer Engineering (AI Specialization)",
            company: "Sarvajanik College of Engineering & Technology",
            period: "2025 - Present",
            location: "Surat, India",
            description: "First-year student specializing in AI, while self-teaching 3D web development on the side and exploring an interest in Cloud Computing.",
            responsibilities: [
                "Coursework in Computer Engineering with an AI specialization",
                "Self-teaching Three.js, React Three Fiber, and modern web architecture",
                "Exploring Cloud Computing fundamentals",
                "Building and shipping personal + freelance projects"
            ],
            technologies: ["Three.js", "React Three Fiber", "JavaScript", "Python"]
        },
        {
            position: "Trying to Learn 3D Web Development",
            company: "For curiosity and more dopamine",
            period: "2025 - Present",
            location: "Remote",
            description: "Building interactive, scroll-driven 3D websites and small AI-vision tools as personal projects, currently SheharBuddy and YOLO-Memoria.",
            responsibilities: [
                "Designing and building interactive 3D portfolio sites",
                "Integrating AI APIs (Gemini, YOLO) into real-time tools",
                "Handling everything end to end: design, build, and deployment"
            ],
            technologies: ["Three.js", "Node.js", "Next.js", "Python"]
        },
        {
            position: "H.S.C (Physics, Chemistry & Mathematics)",
            company: "Jeevan Bharti School",
            period: "2024 - 2025",
            location: "Surat, India",
            description: "Core science foundation before college, with an early pull toward computing and problem-solving.",
            responsibilities: [
                "Built a foundation in Physics, Chemistry & Mathematics",
                "First exposure to programming fundamentals"
            ],
            technologies: ["Mathematics", "Physics", "Problem Solving"]
        }
    ],
    // 3 real projects, all with screenshots now.
    // NOTE FOR FUTURE EDITS (human or LLM): for a new project without one yet, set
    // `image: null` and add a `// TODO-SCREENSHOT` comment. WorkImage.tsx and
    // MyWorks.tsx will automatically show a placeholder card until it's set.
    projects: [
        {
            id: 1,
            title: "SheharBuddy",
            category: "Web App",
            technologies: "HTML, CSS, JavaScript",
            image: "/images/sheharbuddy.png",
            description: "A localized tracking engine to map, rank, and budget the reality of living in any Indian city."
        },
        {
            id: 2,
            title: "YOLO-Memoria",
            category: "AI / Computer Vision",
            technologies: "Python, YOLO, Gemini API",
            image: "/images/yolo-memoria.png",
            description: "Real-time object detection using YOLO and the Gemini API, streaming live video into a vision model."
        },
        {
            id: 3,
            title: "3D Interactive Portfolio",
            category: "3D Web / Three.js",
            technologies: "Three.js, JavaScript, HTML, CSS",
            image: "/images/3d-portfolio.jpg",
            description: "A scroll-driven, golden-hour 3D portfolio built from scratch with Three.js, featuring paper-grain lighting, a day/night toggle, floating fireflies, and an interactive cat sticker."
        }
    ],
    contact: {
        email: "kishan0609rana@gmail.com",
        github: "https://github.com/kishan0609rana",
        linkedin: "https://www.linkedin.com/in/kishan-rana-74b305402",
        instagram: "https://www.instagram.com/keeysun",
        whatsapp: "https://wa.me/917861071815"
    },
    skills: {
        develop: {
            title: "3D WEB LEARNER",
            description: "Interactive, story-driven 3D websites",
            details: "Building scroll-driven, interactive 3D websites and web apps, with animations, smooth scrolling, and clean front-end architecture.",
            tools: ["JavaScript", "Next.js", "HTML", "CSS", "Node.js"]
        },
        design: {
            title: "OTHER THINGS",
            description: "Exploring AI tooling and Cloud fundamentals",
            details: "Learning Python for AI/vision projects (like YOLO-Memoria), and slowly building toward Cloud Computing, with Linux and Git/GitHub as daily tools.",
            tools: ["Python", "NumPy", "C", "Linux", "GitHub", "VS Code"]
        }
    }
};

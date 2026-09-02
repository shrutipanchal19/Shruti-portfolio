export const personalInfo = {
  name: "Shruti Panchal",
  role: "A Frontend Developer",
  tagline: "IT Engineering Student",
  location: "Ahmedabad, Gujarat",
  email: "shrutipanchal2219@gmail.com",
  phone: "+91 7777919304",
  github: "https://github.com/shrutipanchal19",
  linkedin: "https://linkedin.com/in/shrutipanchal01",
  resume: "/shruti-resume.pdf",
  summary: "Passionate about building responsive, user-friendly web applications using React.js, JavaScript, and modern UI design.",
  aboutme:
    "I am a detail-oriented Frontend Developer with a genuine passion for modern web technologies. Specializing in React.js, JavaScript, HTML, and CSS, I thrive on building responsive, performant, and accessible web applications from the ground up. For me, frontend development is about more than just making things look good—it is about creating seamless, user-centric experiences through clean architecture and thoughtful UI design. I am a continuous learner who embraces new challenges and industry best practices. I am ready to bring my technical skills, adaptability, and enthusiasm for innovation to a forward-thinking team to build solutions that make a real-world impact",
};

// Skills list for the Icon Grid view (matching reference image layout)
export const skillsList = [
  { name: "React.js", label: "ReactJS" },
  { name: "JavaScript", label: "JavaScript" },
  { name: "HTML5", label: "HTML 5" },
  { name: "CSS3", label: "CSS 3" },
  { name: "Tailwind CSS", label: "Tailwind CSS" },
  { name: "Bootstrap", label: "Bootstrap" },
  { name: "Git", label: "Git" },
  { name: "GitHub", label: "GitHub" },
  { name: "Visual Studio Code", label: "VS Code" },
];

// Skills grouped by category
export const skillGroups = [
  {
    category: "Frontend Development",
    items: ["React.js", "HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Bootstrap", "Responsive Web Design"],
  },
  {
    category: "Programming Languages",
    items: ["JavaScript (ES6+)"],
  },
  {
    category: "API Integration",
    items: ["REST APIs", "Fetch API", "Axios"],
  },
  {
    category: "Development Tools",
    items: ["npm", "Vite"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "Visual Studio Code"],
  },
];


export const projects = [
  {
    title: "Currency Converter",
    description:
      "A real-time currency converter that consumes the ExchangeRate API to fetch live rates and perform accurate conversions between multiple currencies.",
    highlights: [
      "Built with React.js, JavaScript, Axios, HTML & CSS",
      "Used useState & useEffect hooks for state management and API calls",
      "Responsive UI supporting multiple currency selections",
    ],
    tech: ["React.js", "Axios", "REST API"],
    hashtags: ["#react", "#axios", "#restapi", "#javascript"],
    image: "/currency-converter.png",
    demoUrl: "https://currency-converter-react-psi-ecru.vercel.app",
    githubUrl: "https://github.com/shrutipanchal19",
  },
  {
    title: "Headphone Landing Page",
    description:
      "A modern, responsive product landing page built with a component-based architecture for better reusability and maintainability.",
    highlights: [
      "Hero section, product showcase, feature highlights, pricing & CTA sections",
      "Optimized for smooth navigation and fast loading",
      "Built entirely from reusable React components",
    ],
    tech: ["React.js", "CSS3", "Component Design"],
    hashtags: ["#react", "#css3", "#responsive", "#ui-ux"],
    image: "/headphone-landing.png",
    demoUrl: "https://headphone-landing-page-six.vercel.app",
    githubUrl: "https://github.com/shrutipanchal19",
  },
  {
    title: "Text-to-Voice Converter",
    description:
      "A responsive text-to-speech web app that converts typed text into spoken audio using the browser's built-in Web Speech API.",
    highlights: [
      "Interactive controls for text input and audio playback",
      "Clean, responsive layout across devices",
      "Application state handled with React hooks",
    ],
    tech: ["React.js", "Web Speech API", "Gemini API Key"],
    hashtags: ["#react", "#webspeech", "#javascript", "#frontend"],
    image: "/text-to-voice.png",
    demoUrl: "https://text-to-voice-converter-beta.vercel.app",
    githubUrl: "https://github.com/shrutipanchal19",
  },
  {
    title: "Grocery E-Commerce Website",
    description:
      "A responsive e-commerce web application designed for browsing and purchasing groceries and vegetables.",
    highlights: [
      "Built responsive UI for online grocery shopping",
      "Implemented product showcase and shopping cart",
      "Optimized for fast loading and smooth navigation"
    ],
    tech: ["React.js", "JavaScript", "HTML", "CSS"],
    hashtags: ["#react", "#ecommerce", "#javascript", "#frontend"],
    image: "/ecom-website.png",
    demoUrl: "https://e-com-website-lac.vercel.app",
    githubUrl: "https://github.com/shrutipanchal19",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology in Information Technology Engineering",
    school: "JG University",
    score: "7.5 CGPA",
    period: "2026 – Present",
  },
  {
    degree: "Diploma in Computer Engineering",
    school: "Apollo Institute of Engineering and Technology",
    score: "8.00 CGPA",
    period: "Completed 06/2025",
  },
];

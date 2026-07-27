import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaNpm,
  FaServer,
  FaCloudArrowDown,
  FaCubes,
  FaMicrophone,
  FaCode,
} from "react-icons/fa6";
import { SiVite, SiAxios, SiTailwindcss, SiGooglegemini } from "react-icons/si";
import { TbApi, TbDevices, TbBrandVscode } from "react-icons/tb";

const iconMap = {
  "HTML5": { icon: FaHtml5, color: "#E34F26" },
  "HTML": { icon: FaHtml5, color: "#E34F26" },
  "CSS3": { icon: FaCss3Alt, color: "#1572B6" },
  "CSS": { icon: FaCss3Alt, color: "#1572B6" },
  "JavaScript": { icon: FaJs, color: "#F7DF1E" },
  "JavaScript (ES6+)": { icon: FaJs, color: "#F7DF1E" },
  "JS": { icon: FaJs, color: "#F7DF1E" },
  "React.js": { icon: FaReact, color: "#61DAFB" },
  "React": { icon: FaReact, color: "#61DAFB" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "TailwindCSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Tailwind": { icon: SiTailwindcss, color: "#06B6D4" },
  "Bootstrap": { icon: FaBootstrap, color: "#7952B3" },
  "Responsive Web Design": { icon: TbDevices, color: "#38BDF8" },
  "REST APIs": { icon: TbApi, color: "#10B981" },
  "REST API": { icon: TbApi, color: "#10B981" },
  "Fetch API": { icon: FaCloudArrowDown, color: "#06B6D4" },
  "Axios": { icon: SiAxios, color: "#5A29E4" },
  "npm": { icon: FaNpm, color: "#CB3837" },
  "Vite": { icon: SiVite, color: "#646CFF" },
  "Git": { icon: FaGitAlt, color: "#F05032" },
  "GitHub": { icon: FaGithub, color: "#A855F7" },
  "Visual Studio Code": { icon: TbBrandVscode, color: "#007ACC" },
  "VS Code": { icon: TbBrandVscode, color: "#007ACC" },
  "Component Design": { icon: FaCubes, color: "#EC4899" },
  "Web Speech API": { icon: FaMicrophone, color: "#F43F5E" },
  "Gemini API Key": { icon: SiGooglegemini, color: "#8E75FF" },
};

function SkillIcon({ name, className = "" }) {
  const item = iconMap[name];
  if (!item) {
    return <FaCode className={className} style={{ color: "var(--accent-indigo)" }} />;
  }
  const IconComponent = item.icon;
  return <IconComponent className={className} style={{ color: item.color }} />;
}

export default SkillIcon;

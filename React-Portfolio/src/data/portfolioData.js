// Place it src/data/portfolioData.js
import { FaLinkedin, FaTwitter } from 'react-icons/fa';
import { LuMail } from "react-icons/lu";
import { FaUpwork } from "react-icons/fa6";
import { LuAward, LuDatabase } from 'react-icons/lu';
import {
    FaReact, FaNodeJs, FaPython, FaDocker,
    FaAws, FaGitAlt, FaFigma, FaHtml5
} from 'react-icons/fa';
import { FaJava, FaGithub, FaCss3Alt, FaBootstrap } from "react-icons/fa6";
import { GrMysql } from "react-icons/gr";
import { VscVscode } from "react-icons/vsc";
import { TbBrandJavascript, TbBrandFramerMotion, TbBrandSupabase, TbBrandNextjs, TbBrandThreejs } from "react-icons/tb";
import { SiCplusplus, SiC, SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiFirebase, SiGsap, SiRedux, SiClaude, SiGooglegemini } from 'react-icons/si';
import { LuTerminal, LuCode } from 'react-icons/lu';
import { FiLayout } from 'react-icons/fi';

// Skills Array of Objects with Icons, Names, and Colors
export const skills = [
    { icon: FaReact, name: 'React', color: '#61dafb' },
    { icon: TbBrandNextjs, name: 'Nextjs', color: '#0070F3' },
    { icon: SiTypescript, name: 'TypeScript', color: '#3178c6' },
    { icon: FaNodeJs, name: 'Node.js', color: '#68a063' },
    { icon: SiTailwindcss, name: 'Tailwind', color: '#38b2ac' },
    { icon: FaBootstrap, name: 'Bootstrap', color: ' #7952b3' },
    { icon: FaPython, name: 'Python', color: '#3776ab' },
    { icon: SiMongodb, name: 'MongoDB', color: '#4ea94b' },
    { icon: SiPostgresql, name: 'PostgreSQL', color: '#336791' },
    { icon: GrMysql, name: 'MySQL', color: '#336791' },
    { icon: FaDocker, name: 'Docker', color: '#2496ed' },
    { icon: FaAws, name: 'AWS', color: '#ff9900' },
    { icon: FaGitAlt, name: 'Git', color: '#f05032' },
    { icon: FaGithub, name: 'Github', color: '#e6e6e6' },
    { icon: FaFigma, name: 'Figma', color: '#a259ff' },
    { icon: TbBrandFramerMotion, name: 'FramerMotion', color: '#0099FF' },
    { icon: SiGsap, name: 'Gsap', color: '#88ce02' },
    { icon: TbBrandThreejs, name: 'Threejs', color: '#F7DF1E' },
    { icon: SiRedux, name: 'Redux', color: '#764abc' },
    { icon: SiFirebase, name: 'Firebase', color: '  #F57C00' },
    { icon: TbBrandSupabase, name: 'Supabase', color: '  #3FCF8E' },
    { icon: FaHtml5, name: 'HTML5', color: '#e34f26' },
    { icon: FaCss3Alt, name: 'CSS3', color: '#264de4' },
    { icon: TbBrandJavascript, name: 'Javascript', color: '#f7df1e' },
    { icon: FaJava, name: 'Java', color: '#5382a1' },
    { icon: SiCplusplus, name: 'C++', color: '#00589C' },
    { icon: SiC, name: 'C', color: '#A8B9CC' },
    { icon: VscVscode, name: 'VS Code', color: '#0078d4' },
    { icon: SiClaude, name: 'Claude', color: '#F57C00' },
    { icon: SiGooglegemini, name: 'Google Gemini', color: '#4285F4' },
];




// Social Media Links Array of Objects with Icons, Names, and URLs
export const socialLinks = [
    {
        linkName: FaGithub,
        link: "https://github.com/HafizEngineerMuhammadAbdullah",
        color: "#6e5494"
    },
    {
        linkName: FaLinkedin,
        link: "https://www.linkedin.com/in/muhammad-abdullah-360a87384",
        color: "#0077b5"
    },
    {
        linkName: FaTwitter,
        link: "#",
        color: "#1da1f2"
    },
    {
        linkName: FaUpwork,
        link: "https://www.upwork.com/freelancers/~01e3f5c7b0d8f1a2b4",
        color: "#6fda44",
    },
    {
        linkName: LuMail,
        link: "mailto:muhammadabdullah123@gmail.com",
        color: "#416597"
    }
];




// Projects Array of Objects with Title, Description, Tech Stack, GitHub Link, Live Link, and Gradient Background
// export const projects = [
//     {
//         title: 'EcoTrack',
//         description: 'Real-time carbon footprint tracker with interactive dashboards and AI insights.',
//         tech: ['React', 'Node.js', 'MongoDB', 'AI'],
//         github: '#',
//         live: '#',
//         gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)'
//     },
//     {
//         title: 'HealthBridge',
//         description: 'Telemedicine platform connecting patients with doctors through secure video calls.',
//         tech: ['Next.js', 'TypeScript', 'WebRTC', 'Tailwind'],
//         github: '#',
//         live: '#',
//         gradient: 'linear-gradient(135deg, #f093fb, #f5576c)'
//     },
//     {
//         title: 'FinFlow',
//         description: 'Personal finance manager with real-time stock tracking and portfolio optimization.',
//         tech: ['Python', 'Flask', 'React', 'D3.js'],
//         github: '#',
//         live: '#',
//         gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)'
//     },
// ];


// Projects Array of Objects with Title, Description, Tech Stack, GitHub Link, Live Link, and Gradient Background
export const projects = [
    {
        title: 'InstaClone',
        description: 'Instagram clone with real-time messaging and social features.',
        tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/React-SMIT-Tasks/tree/main/Instagram_App',
        live: 'https://my-instagram-app-tan.vercel.app/',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/instaclone.jpg'
    },
    {
        title: 'SMIT Student Portal',
        description: 'Student portal for managing academic records, assignments, and communications.',
        tech: ['Next.js', 'TypeScript', 'WebRTC', 'Tailwind'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/React-SMIT-Tasks/tree/main/SMIT-Student-Portal',
        live: 'https://smit-student-portal-rho.vercel.app/',
        gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
        image_url: '/projects_imgs/smit_student_portal.jpg'
    },
    {
        title: 'Tree Planting Map App',
        description: 'Interactive map for tracking and managing tree planting initiatives.',
        tech: ['Python', 'Flask', 'React', 'D3.js'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/NextJS-SMIT-Tasks/tree/main/tree-planting-map-app-using-reactleaflet',
        live: 'https://next-js-smit-tasks.vercel.app/',
        gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
        image_url: '/projects_imgs/tree-planting-map-app.jpg'
    },
    {
        title: 'Instagram HomeClone',
        description: 'Instagram home page clone with real-time updates and social features.',
        tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/NextJS-SMIT-Tasks/tree/main/MyInstagramApp',
        live: 'https://instagram-app-chi.vercel.app/',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/instagram_homeclone.jpg'
    },
    {
        title: 'AI Lab Assistant',
        description: 'AI-powered assistant for managing and interacting with laboratory data and experiments.',
        tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/NextJS-SMIT-Tasks/tree/main/firebase-authentication-project',
        live: 'https://react-redux-firebase-project-green.vercel.app/',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/ai-lab-assistant.jpg'
    },
    {
        title: 'Macbook Pro 2023(3D Model)',
        description: '3D model of the latest MacBook Pro with interactive features.',
        tech: ['React', 'Three.js', 'GSAP'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/GSAP-with-React/tree/main/Apple-Macbook-Pro',
        live: 'https://apple-mac-book-pro-sable.vercel.app/',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/macbook_pro.jpg'
    },
    {
        title: 'Circular World(3D Model)',
        description: '3D model of a circular world with interactive features.',
        tech: ['React', 'Three.js', 'GSAP'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/GSAP-with-React/tree/main/Circular-World',
        live: 'https://circular-world.vercel.app/',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/circular_world.jpg'
    },
    {
        title: 'My Nescafe Project)',
        description: 'Nescafe project with interactive features and animations.',
        tech: ['HTML', 'CSS', 'JS'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/MyNescafeProject',
        live: 'https://hafizengineermuhammadabdullah.github.io/MyNescafeProject/',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/nescafe.jpg'
    },
    {
        title: 'Pixel Grid Project',
        description: 'Pixel grid project with interactive features and animations.',
        tech: ['HTML', 'CSS', 'JS', 'GSAP'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/Pixel-Grid-Web',
        live: 'https://hafizengineermuhammadabdullah.github.io/Pixel-Grid-Web/index.html',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/pixel_grid.jpg'
    },
    {
        title: 'My Weather App',
        description: 'Weather application with interactive features and animations.',
        tech: ['HTML', 'CSS', 'JS'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/MyWeatherApp',
        live: 'https://hafizengineermuhammadabdullah.github.io/MyWeatherApp/',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/weather_app.jpg'
    },
    {
        title: 'My Amazon Project Clone',
        description: 'Amazon project clone with interactive features and animations.',
        tech: ['HTML', 'CSS'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/MyAmazonProjectClone',
        live: 'https://hafizengineermuhammadabdullah.github.io/MyAmazonProjectClone/',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/amazon_clone.jpg'
    },
    {
        title: 'My Tic Tac Toe Game',
        description: 'Tic Tac Toe game with interactive features and animations.',
        tech: ['HTML', 'CSS', 'JS'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/My-Tic-Tac-Toe-Game',
        live: 'https://hafizengineermuhammadabdullah.github.io/My-Tic-Tac-Toe-Game/',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/tic_tac_toe.jpg'
    },
    {
        title: 'Fanta Project',
        description: 'Fanta project with interactive features and animations.',
        tech: ['HTML', 'CSS', 'JS', 'GSAP'],
        github: 'https://github.com/HafizEngineerMuhammadAbdullah/GSAP-Series/tree/main/Fanta_Project_With_GSAP',
        live: 'https://github.com/HafizEngineerMuhammadAbdullah/GSAP-Series/tree/main/Fanta_Project_With_GSAP',
        gradient: 'linear-gradient(135deg, #6c63ff, #a855f7)',
        image_url: '/projects_imgs/fanta_project.jpg'
    },
];




export const certifications = [
    {
        title: "Web and App Development",
        issuer: "Saylani Mass IT Training",
        date: "2026",
        description: "Comprehensive training covering modern web development, frontend frameworks, and full-stack concepts.",
        Icon: LuAward
    },
    {
        title: "Frontend Fundamentals",
        issuer: "Coursera / Meta",
        date: "2026",
        description: "Foundational concepts in HTML, CSS, JavaScript, and responsive web design.",
        Icon: LuAward
    },
    {
        title: "Data Science",
        issuer: "NED Academy",
        date: "2026",
        description: "Advanced training focusing on data analytics, machine learning algorithms, and data-driven problem solving.",
        Icon: LuDatabase
    },
    {
        title: "AWS Cloud Practitioner(Certificate of Participation)",
        issuer: "AWS Student Builder Group | UOK",
        date: "2026",
        description: "Introduction to cloud computing concepts and AWS services.",
        Icon: LuAward
    },
    {
        title: "Ensuring Academic Integrity in the Age of AI with Compilatio Magister+",
        issuer: "Compilatio Magister+(A&J)",
        date: "2026",
        description: "How to use AI responsibly in academic work and maintain integrity,avoid misuse of AI.",
        Icon: LuAward
    }
];



export const links = ['Home', 'About', 'Skills', 'Projects', 'Experience'];

export const details = [
    { link: "About Me", section: "about" },
    { link: "Skills", section: "skills" },
    { link: "Projects", section: "projects" },
    { link: "Contact", section: "contact" },
];


export const features = [
    {
        icon: LuCode,
        className: "text-[#15d1e9] text-2xl",
        title: "Modern Technologies",
        desc: "React.js, Next.js, and TypeScript for scalable applications."
    },
    {
        icon: FiLayout,
        className: "text-[#fb9718] text-2xl",
        title: "Responsive UI",
        desc: "Pixel-perfect interfaces that look great on any device."
    },
    {
        icon: LuTerminal,
        className: "text-[#15d1e9] text-2xl",
        title: "Clean Code",
        desc: "Maintainable, component-driven and optimized structure."
    },
    {
        icon: FaFigma,
        className: "text-[#fb9718] text-2xl",
        title: "Design Skills",
        desc: "Figma and Adobe XD for intuitive and user-friendly designs."
    }
];

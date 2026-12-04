import React, { useState, useEffect, useRef } from 'react';

// Achievements Data Setup
const GALLERY_ITEMS = [
  {
    category: 'certificates',
    src: 'WhatsApp Image 2026-06-01 at 12.29.06 PM.jpeg',
    title: 'Technovation Finalist',
    desc: 'Official Certificate of Merit as a national finalist in the Technovation technical fest hosted by Anna University.'
  },
  {
    category: 'certificates',
    src: 'WhatsApp Image 2026-06-01 at 12.29.05 PM.jpeg',
    title: 'Hackverse Competitor',
    desc: 'Official participation and recognition credential at the Hackverse National Hackathon.'
  },
  {
    category: 'awards',
    src: 'WhatsApp Image 2026-06-01 at 12.29.05 PM (2).jpeg',
    title: 'National Innovation Award',
    desc: 'Recognized with an Innovation Award at Hackverse for developing elite full-stack applications.'
  },
  {
    category: 'events',
    src: 'WhatsApp Image 2026-06-01 at 12.29.05 PM (1).jpeg',
    title: 'National Hackverse Showcase',
    desc: "Saaiprasath S presenting his team's full-stack AI project to the distinguished judges."
  },
  {
    category: 'awards',
    src: 'WhatsApp Image 2026-06-01 at 12.28.53 PM.jpeg',
    title: 'Technovation Merit Award',
    desc: 'Meritorious award presented during the closing ceremony of Technovation at Anna University.'
  },
  {
    category: 'awards',
    src: 'WhatsApp Image 2026-06-01 at 12.28.49 PM.jpeg',
    title: 'Technical Presentation Winner',
    desc: 'Secured a top position for outstanding presentation slides and architecture diagrams.'
  },
  {
    category: 'awards',
    src: 'WhatsApp Image 2026-06-01 at 12.25.06 PM.jpeg',
    title: 'Mini Project Expo 2026 Winner',
    desc: 'Secured 1st Prize at the Department level exhibition for outstanding engineering execution.'
  },
  {
    category: 'events',
    src: 'WhatsApp Image 2026-06-01 at 12.25.05 PM.jpeg',
    title: 'Exhibition Project Demo',
    desc: 'Live application showcase showing active interface widgets to tech enthusiasts and guests.'
  },
  {
    category: 'awards',
    src: 'agentverse-crown-award.jpeg',
    title: 'AgentVerse 2026 Crown Award',
    desc: 'First Prize (Crown Award) winner at AgentVerse 2026 — Agentic AI Hackathon held at Sri Eshwar College of Engineering. Received ₹15,000 prize money and trophy.'
  }
];

const PROJECTS = [
  {
    category: 'ai web',
    src: 'Screenshot 2026-05-13 185403.png',
    title: 'ACCESS360',
    subtitle: 'AI Inclusive Crisis Response Platform',
    desc: 'A comprehensive platform featuring geo-spatial SOS reporting, adaptive AI assistance, real-time crisis mapping, and advanced safety analytics for community resilience.',
    tech: ['Next.js', 'Tailwind', 'AI SDK', 'Maps API'],
    github: 'https://github.com/SAAIPRASATHS/Access360',
    demo: 'https://access360.onrender.com',
    featured: true
  },
  {
    category: 'ai',
    src: 'Screenshot 2026-05-13 185619.png',
    title: 'DisasterPrep AI',
    subtitle: 'Health Intelligence Platform',
    desc: 'Disaster preparedness system with intelligent risk prediction, outbreak detection algorithms, and multilingual AI assistant for community health management.',
    tech: ['Python', 'ML Models', 'NLP', 'React'],
    github: 'https://github.com/SAAIPRASATHS/Disaster-Preparedness-Community-Health-Dashboard',
    demo: 'https://disaster-preparedness-community-health.onrender.com/',
    featured: false
  },
  {
    category: 'system',
    src: 'Screenshot 2026-05-13 185636.png',
    title: 'KPI Laptop Monitor',
    subtitle: 'Performance Monitoring System',
    desc: 'Comprehensive laptop monitoring system with real-time CPU tracking, disk health analysis, compliance reporting, and performance analytics dashboard.',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Streamlit'],
    github: 'https://github.com/SAAIPRASATHS/KPI-LAPTOP-MONTORING-SYSTEM',
    demo: 'https://kpi-laptop-montoring-system-upnzrmdut8wsdcruv8gpae.streamlit.app',
    featured: false
  },
  {
    category: 'ai web',
    src: 'Screenshot 2026-06-16 091152.png',
    title: 'Multilingual Loan Advisor',
    subtitle: 'AI-Powered Financial Guidance Platform',
    desc: 'An intelligent loan advisory platform with multilingual voice & text support, real-time eligibility checking, AI-driven financial education, and dual-role access for borrowers and agents.',
    tech: ['React.js', 'Node.js', 'Groq AI', 'PostgreSQL', 'Multilingual NLP'],
    github: 'https://github.com/VRaghav1806/loan_agent',
    demo: 'https://loan-agent-omega.vercel.app/',
    featured: true
  },
  {
    category: 'ai',
    src: 'Screenshot 2026-10-27 084642.png',
    title: 'HelioSync — Industrial Fire Classification',
    subtitle: 'Satellite Geospatial Intelligence · Sep 2026',
    desc: 'Near-real-time pipeline over NASA FIRMS (NOAA-21, NOAA-20, Suomi-NPP) fusing ESA WorldCover, WRI/OSM facility data and multi-day persistence into 65 engineered features, classifying 43,346 hotspots with a Random Forest. Results published to a MapLibre 2D / CesiumJS 3D dashboard with priority ranking.',
    tech: ['Python', 'Random Forest', 'NASA FIRMS', 'MapLibre', 'CesiumJS', 'PostGIS'],
    github: 'https://github.com/SAAIPRASATHS/sih2026',
    demo: 'https://helio-sync-alpha.vercel.app/',
    featured: true,
    badge: 'SIH 2026'
  }
];

const SKILL_LOGOS = {
  python: <i className="fab fa-python" style={{ color: '#3776AB' }}></i>,
  c: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
      <text x="12" y="16" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">C</text>
    </svg>
  ),
  cpp: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#004482" />
      <text x="12" y="15" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700" fontFamily="Inter, sans-serif">C++</text>
    </svg>
  ),
  java: <i className="fab fa-java" style={{ color: '#EA2D2E' }}></i>,
  oop: <i className="fas fa-cubes" style={{ color: '#6366f1' }}></i>,
  dsa: <i className="fas fa-diagram-project" style={{ color: '#0ea5e9' }}></i>,
  ml: <i className="fas fa-brain" style={{ color: '#8b5cf6' }}></i>,
  rf: <i className="fas fa-tree" style={{ color: '#16a34a' }}></i>,
  geo: <i className="fas fa-earth-americas" style={{ color: '#0284c7' }}></i>,
  analytics: <i className="fas fa-chart-line" style={{ color: '#2563eb' }}></i>,
  cleaning: <i className="fas fa-broom" style={{ color: '#f59e0b' }}></i>,
  eda: <i className="fas fa-magnifying-glass-chart" style={{ color: '#06b6d4' }}></i>,
  viz: <i className="fas fa-chart-pie" style={{ color: '#ec4899' }}></i>,
  llm: <i className="fas fa-robot" style={{ color: '#7c3aed' }}></i>,
  langchain: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#1C3C3C" />
      <path d="M8.5 14.5a3 3 0 0 1 0-4.24l1.76-1.76a3 3 0 0 1 4.24 4.24l-.88.88" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
      <path d="M15.5 9.5a3 3 0 0 1 0 4.24l-1.76 1.76a3 3 0 0 1-4.24-4.24l.88-.88" fill="none" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  mern: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="#0ea5e9" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" fill="none" stroke="#0ea5e9" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" fill="none" stroke="#22c55e" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" fill="none" stroke="#0284c7" strokeWidth="1.5" />
    </svg>
  ),
  fastapi: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#009688" />
      <path d="M13.2 5.5L7.5 13h4.2l-.9 5.5L16.5 11h-4.2l.9-5.5z" fill="#ffffff" />
    </svg>
  ),
  aws: <i className="fab fa-aws" style={{ color: '#FF9900' }}></i>,
  cloud: <i className="fas fa-cloud" style={{ color: '#0ea5e9' }}></i>,
  pandas: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="3" width="3" height="10" rx="1" fill="#150458" />
      <rect x="5" y="15" width="3" height="6" rx="1" fill="#E70488" />
      <rect x="10.5" y="7" width="3" height="14" rx="1" fill="#150458" />
      <rect x="16" y="3" width="3" height="6" rx="1" fill="#FFCA00" />
      <rect x="16" y="11" width="3" height="10" rx="1" fill="#150458" />
    </svg>
  ),
  numpy: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#4D77CF" />
      <path d="M8 16V8l8 8V8" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  matplotlib: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#ffffff" stroke="#11557C" strokeWidth="1.8" />
      <path d="M12 12L12 3.5A8.5 8.5 0 0 1 19.5 16Z" fill="#2563eb" opacity="0.8" />
      <path d="M12 12L19.5 16A8.5 8.5 0 0 1 6 18.5Z" fill="#f59e0b" opacity="0.85" />
      <path d="M12 12L6 18.5A8.5 8.5 0 0 1 12 3.5Z" fill="#10b981" opacity="0.75" />
    </svg>
  ),
  seaborn: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#4C72B0" />
      <path d="M4 14c3-5 5-5 8 0s5 5 8 0" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 10c3-4 5-4 8 0s5 4 8 0" fill="none" stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  sklearn: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9.5" cy="13.5" r="6.5" fill="#F89939" />
      <circle cx="15.5" cy="9.5" r="5" fill="#3499CD" opacity="0.92" />
    </svg>
  ),
  opencv: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="6.5" r="3.5" fill="none" stroke="#FF0000" strokeWidth="2.4" />
      <circle cx="6.8" cy="15.5" r="3.5" fill="none" stroke="#00C853" strokeWidth="2.4" />
      <circle cx="17.2" cy="15.5" r="3.5" fill="none" stroke="#2962FF" strokeWidth="2.4" />
    </svg>
  ),
  plotly: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#111827" />
      <rect x="6" y="13" width="2.5" height="5" rx="1" fill="#6366f1" />
      <rect x="10.75" y="9" width="2.5" height="9" rx="1" fill="#38bdf8" />
      <rect x="15.5" y="6" width="2.5" height="12" rx="1" fill="#818cf8" />
    </svg>
  ),
  jupyter: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-25 12 12)" fill="none" stroke="#F37626" strokeWidth="2" />
      <circle cx="18" cy="5.5" r="2" fill="#767677" />
      <circle cx="6" cy="18.5" r="1.8" fill="#767677" />
      <circle cx="19" cy="16.5" r="1.4" fill="#9E9E9E" />
    </svg>
  ),
  colab: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.5 8a4 4 0 1 0 0 8h.8" fill="none" stroke="#F9AB00" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M15.5 16a4 4 0 1 0 0-8h-.8" fill="none" stroke="#E37400" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  ),
  git: <i className="fab fa-git-alt" style={{ color: '#F05032' }}></i>,
  github: <i className="fab fa-github" style={{ color: '#0f172a' }}></i>,
  vscode: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.5 2.5L21 4.2v15.6l-3.5 1.7L8.8 14l-4.3 3.3L3 16.1V7.9l1.5-1.2L8.8 10l8.7-7.5z" fill="#007ACC" />
      <polygon points="17.5,6.6 11.4,12 17.5,17.4" fill="#ffffff" opacity="0.22" />
    </svg>
  ),
  excel: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#217346" />
      <path d="M8 8l8 8M16 8l-8 8" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  ),
  powerbi: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="13" width="4" height="8" rx="1" fill="#F2C811" />
      <rect x="10" y="9" width="4" height="12" rx="1" fill="#E6AD10" />
      <rect x="16" y="4" width="4" height="17" rx="1" fill="#C98A09" />
    </svg>
  ),
  tableau: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v6M9 6h6" stroke="#E97627" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 15v6M9 18h6" stroke="#1F77B4" strokeWidth="2" strokeLinecap="round" />
      <path d="M5 9v6M2 12h6" stroke="#59A14F" strokeWidth="2" strokeLinecap="round" />
      <path d="M19 9v6M16 12h6" stroke="#E15759" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  canva: (
    <svg className="skill-logo-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#00C4CC" />
      <text x="12" y="16" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="Georgia, serif">C</text>
    </svg>
  ),
  figma: <i className="fab fa-figma" style={{ color: '#F24E1E' }}></i>
};

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    icon: 'fas fa-terminal',
    skills: [
      { name: 'Python', logo: 'python' },
      { name: 'C', logo: 'c' },
      { name: 'C++', logo: 'cpp' },
      { name: 'Java', logo: 'java' }
    ]
  },
  {
    title: 'Core Concepts',
    icon: 'fas fa-sitemap',
    skills: [
      { name: 'Object-Oriented Programming (OOP)', logo: 'oop' },
      { name: 'Data Structures & Algorithms (DSA)', logo: 'dsa' }
    ]
  },
  {
    title: 'AI & Data',
    icon: 'fas fa-brain',
    skills: [
      { name: 'Machine Learning', logo: 'ml' },
      { name: 'Random Forest', logo: 'rf' },
      { name: 'Geospatial Analysis', logo: 'geo' },
      { name: 'Data Analytics', logo: 'analytics' },
      { name: 'Data Cleaning', logo: 'cleaning' },
      { name: 'Exploratory Data Analysis', logo: 'eda' },
      { name: 'Data Visualization', logo: 'viz' }
    ]
  },
  {
    title: 'GenAI & ML Tools',
    icon: 'fas fa-wand-magic-sparkles',
    skills: [
      { name: 'LLMs', logo: 'llm' },
      { name: 'LangChain', logo: 'langchain' }
    ]
  },
  {
    title: 'Web Development',
    icon: 'fas fa-globe',
    skills: [
      { name: 'MERN Stack (MongoDB, Express.js, React, Node.js)', logo: 'mern' },
      { name: 'FastAPI', logo: 'fastapi' }
    ]
  },
  {
    title: 'Cloud',
    icon: 'fas fa-cloud',
    skills: [
      { name: 'AWS (Cloud Practitioner)', logo: 'aws' },
      { name: 'Cloud Computing', logo: 'cloud' }
    ]
  },
  {
    title: 'Python Libraries',
    icon: 'fab fa-python',
    skills: [
      { name: 'Pandas', logo: 'pandas' },
      { name: 'NumPy', logo: 'numpy' },
      { name: 'Matplotlib', logo: 'matplotlib' },
      { name: 'Seaborn', logo: 'seaborn' },
      { name: 'Scikit-learn', logo: 'sklearn' },
      { name: 'OpenCV', logo: 'opencv' },
      { name: 'Plotly', logo: 'plotly' }
    ]
  },
  {
    title: 'Tools',
    icon: 'fas fa-tools',
    skills: [
      { name: 'Jupyter Notebook', logo: 'jupyter' },
      { name: 'Google Colab', logo: 'colab' },
      { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github' },
      { name: 'VS Code', logo: 'vscode' },
      { name: 'Excel', logo: 'excel' },
      { name: 'Power BI', logo: 'powerbi' },
      { name: 'Tableau', logo: 'tableau' },
      { name: 'Canva', logo: 'canva' },
      { name: 'Figma', logo: 'figma' }
    ]
  }
];

const CERTIFICATIONS = [
  {
    title: 'AWS Cloud Practitioner',
    issuer: 'AWS · DEC 2026',
    badge: 'Certified',
    variant: 'aws',
    icon: 'fab fa-aws'
  },
  {
    title: 'Social Networks',
    issuer: 'NPTEL · NOV 2026',
    badge: 'Certified',
    variant: 'nptel',
    icon: 'fas fa-share-nodes'
  },
  {
    title: 'Responsible & Safe AI Systems',
    issuer: 'NPTEL · NOV 2026',
    badge: 'Certified',
    variant: 'nptel',
    icon: 'fas fa-shield-halved'
  },
  {
    title: 'Data Fundamentals',
    issuer: 'IBM SkillsBuild · OCT 2026',
    badge: 'Certified',
    variant: 'ibm',
    icon: 'fas fa-database'
  },
  {
    title: 'Design Thinking - A Primer',
    issuer: 'NPTEL (80% Elite + Silver Badge) · APR 2026',
    badge: 'Elite + Silver',
    variant: 'nptel',
    icon: 'fas fa-lightbulb'
  },
  {
    title: 'Java Programming',
    issuer: 'Oracle · OCT 2025',
    badge: 'Certified',
    variant: 'oracle',
    icon: 'fab fa-java'
  },
  {
    title: 'Mastering DSA using C and C++',
    issuer: 'Udemy · APR 2025',
    badge: 'Completed',
    icon: 'fas fa-project-diagram'
  },
  {
    title: 'MATLAB OnRamp',
    issuer: 'MathWorks',
    badge: 'Certified',
    icon: 'fas fa-wave-square'
  },
  {
    title: 'C Programming Training',
    issuer: 'Professional Course',
    badge: 'Completed',
    icon: 'fas fa-c'
  },
  {
    title: 'C++ Training',
    issuer: 'Professional Course',
    badge: 'Completed',
    icon: 'fas fa-code-branch'
  }
];

export default function App() {
  // --- SCROLL & NAVBAR STATES ---
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // --- TYPING ANIMATION STATES ---
  const [typedText, setTypedText] = useState('');
  const typingWords = [
    'AI Engineer in Progress',
    'Hackathon Finalist',
    'Full Stack MERN Developer',
    'Data Analytics Enthusiast',
  ];
  const wordIdx = useRef(0);
  const charIdx = useRef(0);
  const isDeleting = useRef(false);

  // --- FILTER STATES ---
  const [projFilter, setProjFilter] = useState('all');
  const [galleryCategory, setGalleryCategory] = useState('all');
  const [lightbox, setLightbox] = useState({ open: false, src: '', title: '', desc: '' });

  // --- CERTIFICATIONS CAROUSEL ---
  const [certPos, setCertPos] = useState(0);
  const certCardWidth = 264; // width + gap
  const totalCerts = CERTIFICATIONS.length;

  // --- STATS COUNTERS STATE ---
  const [stats, setStats] = useState({
    skillrack: 0,
    leetcode: 0,
    rating: 0,
    hackerrank: 0
  });

  // --- FORM SUBMISSION STATE ---
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState({ text: '', type: '' });
  const [sending, setSending] = useState(false);

  // --- CANVAS & DOM REFS ---
  const canvasRef = useRef(null);

  // ==========================================
  // EFFECT: MOUSE GLOW TRAIL
  // ==========================================
  useEffect(() => {
    const glow = document.getElementById('mouse-glow');
    const handleMouseMove = (e) => {
      if (glow) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
      }
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // ==========================================
  // EFFECT: INTRO VIDEO MODAL HANDLERS
  // ==========================================
  useEffect(() => {
    if (isVideoOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isVideoOpen) {
        setIsVideoOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isVideoOpen]);

  // ==========================================
  // EFFECT: SCROLL PROGRESS, SCROLLED NAV & PARALLAX
  // ==========================================
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(Math.min(progress, 100));

      setNavbarScrolled(scrollTop > 60);
      setShowBackToTop(scrollTop > 400);

      // Subtle parallax for hero orbs
      const orbs = document.querySelectorAll('.hero-orb');
      orbs.forEach((orb, i) => {
        orb.style.transform = `translateY(${scrollTop * (0.15 + i * 0.05)}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ==========================================
  // EFFECT: INTERSECTION OBSERVER FOR REVEALS & STATS
  // ==========================================
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .skill-bar-fill');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed', 'animated');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));

    // Stats counter trigger observer
    const statsSection = document.getElementById('stats');
    const statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          triggerStatsCounter();
          statsObserver.unobserve(statsSection);
        }
      },
      { threshold: 0.3 }
    );
    if (statsSection) statsObserver.observe(statsSection);

    return () => {
      observer.disconnect();
      statsObserver.disconnect();
    };
  }, []);

  // Animate stats values
  const triggerStatsCounter = () => {
    const duration = 1800;
    const start = performance.now();
    const targets = { skillrack: 720, leetcode: 240, rating: 1850, hackerrank: 1 };

    const frame = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic

      setStats({
        skillrack: Math.round(targets.skillrack * eased),
        leetcode: Math.round(targets.leetcode * eased),
        rating: Math.round(targets.rating * eased),
        hackerrank: Math.round(targets.hackerrank * eased)
      });

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };
    requestAnimationFrame(frame);
  };

  // ==========================================
  // EFFECT: TYPING EFFECT
  // ==========================================
  useEffect(() => {
    let timer;
    const speed = 90;
    const deleteSpeed = 50;
    const pause = 2000;

    const tick = () => {
      const currentWord = typingWords[wordIdx.current];
      if (!isDeleting.current) {
        setTypedText(currentWord.slice(0, charIdx.current + 1));
        charIdx.current++;
        if (charIdx.current === currentWord.length) {
          isDeleting.current = true;
          timer = setTimeout(tick, pause);
          return;
        }
      } else {
        setTypedText(currentWord.slice(0, charIdx.current - 1));
        charIdx.current--;
        if (charIdx.current === 0) {
          isDeleting.current = false;
          wordIdx.current = (wordIdx.current + 1) % typingWords.length;
        }
      }
      timer = setTimeout(tick, isDeleting.current ? deleteSpeed : speed);
    };

    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);

  // ==========================================
  // EFFECT: PARTICLE BACKGROUND CANVAS
  // ==========================================
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, animId;
    let particles = [];
    const COLORS = ['#22c55e', '#16a34a', '#4ade80', '#15803d', '#86efac'];
    const NUM = window.innerWidth < 768 ? 40 : 80;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    const createParticle = () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.1,
    });

    const init = () => {
      particles = [];
      for (let i = 0; i < NUM; i++) particles.push(createParticle());
    };

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(37,99,235,${0.15 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      drawConnections();
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.round(p.alpha * 255).toString(16).padStart(2, '0');
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', () => {
      resize();
      init();
    });

    resize();
    init();
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // ==========================================
  // EFFECT: AUTOMATIC CERTIFICATIONS SLIDER
  // ==========================================
  useEffect(() => {
    const interval = setInterval(() => {
      setCertPos((prev) => {
        const sliderWidth = document.getElementById('cert-slider')?.clientWidth || 600;
        const maxPos = Math.max(0, totalCerts - Math.floor(sliderWidth / certCardWidth));
        return prev >= maxPos ? 0 : prev + 1;
      });
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const slideCerts = (dir) => {
    const sliderWidth = document.getElementById('cert-slider')?.clientWidth || 600;
    const maxPos = Math.max(0, totalCerts - Math.floor(sliderWidth / certCardWidth));
    setCertPos((prev) => {
      const next = prev + dir;
      if (next < 0) return 0;
      if (next > maxPos) return maxPos;
      return next;
    });
  };

  // ==========================================
  // FORM HANDLER: SENDING EMAIL (Node Server + Mailto Fallback)
  // ==========================================
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setFeedback({ text: '', type: '' });

    try {
      // Connect directly to backend microservice (supports VITE_API_BASE_URL environment variable)
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, message })
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setFeedback({ text: '✓ Message sent successfully via secure Node API!', type: 'success' });
        setName('');
        setEmail('');
        setMessage('');
      } else {
        // Display backend error directly on the UI
        setFeedback({ text: `❌ Server Error: ${resData.error || 'Failed to dispatch email.'}`, type: 'error' });
      }
    } catch (err) {
      console.warn('Backend server connection failed, launching local pre-filled mailto backup...', err);
      // Perfect secondary mailto fallback
      setFeedback({ text: '✓ Opening default mail client pre-filled with details...', type: 'success' });
      const mailtoUrl = `mailto:saaiprasath.s2024aids@sece.ac.in?subject=New Message from ${encodeURIComponent(name)} (Portfolio)&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
      window.location.href = mailtoUrl;
      setName('');
      setEmail('');
      setMessage('');
    } finally {
      setSending(false);
      setTimeout(() => {
        setFeedback((prev) => prev.type === 'success' ? { text: '', type: '' } : prev);
      }, 8000);
    }
  };

  return (
    <>
      {/* Mouse Glow Trail */}
      <div id="mouse-glow"></div>

      {/* Scroll Progress Bar */}
      <div id="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>

      {/* Particle Canvas */}
      <canvas ref={canvasRef} id="particles-canvas"></canvas>

      {/* ====== NAVBAR ====== */}
      <nav id="navbar" className={`navbar ${navbarScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#hero" className="nav-logo" onClick={() => setMenuOpen(false)}>
            <span className="logo-text">S<span className="accent"> </span>Saaiprasath</span>
          </a>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`} id="nav-links">
            <li><a href="#about" className="nav-link" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#skills" className="nav-link" onClick={() => setMenuOpen(false)}>Skills</a></li>
            <li><a href="#projects" className="nav-link" onClick={() => setMenuOpen(false)}>Projects</a></li>
            <li><a href="#achievements" className="nav-link" onClick={() => setMenuOpen(false)}>Achievements</a></li>
            <li><a href="#stats" className="nav-link" onClick={() => setMenuOpen(false)}>Stats</a></li>
            <li><a href="#internship" className="nav-link" onClick={() => setMenuOpen(false)}>Experience</a></li>
            <li><a href="#certifications" className="nav-link" onClick={() => setMenuOpen(false)}>Certs</a></li>
            <li><a href="#contact" className="nav-link" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
          <button className={`hamburger ${menuOpen ? 'open' : ''}`} id="hamburger" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* ====== HERO SECTION ====== */}
      <section id="hero" className="hero-section">
        <div className="hero-photo-bg">
          <img src="ChatGPT Image Jul 21, 2026, 03_21_19 PM.png" alt="Saaiprasath S" className="hero-photo-img" />
          <div className="hero-photo-overlay"></div>
        </div>

        <div className="hero-content">
          <div className="hero-badge reveal-up">
            <span className="badge-dot"></span>
            <span>Open to Opportunities</span>
          </div>
          <h1 className="hero-name reveal-up">
            <span className="name-first">Saaiprasath S</span>
          </h1>
          <div className="hero-typing reveal-up">
            <span className="typing-prefix">I am a </span>
            <span id="typed-text" className="typed-text">{typedText}</span>
            <span className="cursor">|</span>
          </div>
          <p className="hero-tagline reveal-up">
            Building intelligent AI platforms that solve real-world problems<br/>and improve community resilience.
          </p>
          <div className="hero-buttons reveal-up">
            <a href="#projects" className="btn btn-primary">
              <i className="fas fa-rocket"></i> View Projects
            </a>
            <a href="Saaiprasath_S_Resume (2).pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" id="download-resume">
              <i className="fas fa-file-pdf"></i> Resume
            </a>
            <button className="btn btn-video-intro" onClick={() => setIsVideoOpen(true)} aria-label="Watch My Self Introduction Video">
              <span className="video-play-ring"><i className="fas fa-play"></i></span>
              Watch My Intro
            </button>
            <a href="#contact" className="btn btn-outline">
              <i className="fas fa-paper-plane"></i> Contact Me
            </a>
          </div>
          <div className="hero-socials reveal-up">
            <a href="https://github.com/saaiprasaths" target="_blank" rel="noopener" className="social-icon" aria-label="GitHub">
              <i className="fab fa-github"></i>
              <span className="social-tooltip">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/saaiprasath-s-9082902ba/" target="_blank" rel="noopener" className="social-icon" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
              <span className="social-tooltip">LinkedIn</span>
            </a>
            <a href="https://leetcode.com/u/SaaiprasathS/" target="_blank" rel="noopener" className="social-icon" aria-label="LeetCode">
              <svg className="lc-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 .125.513c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.274 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
              </svg>
              <span className="social-tooltip">LeetCode</span>
            </a>
            <a href="https://www.skillrack.com/faces/resume.xhtml?id=475985&key=1e9d4765be5a0d82d3ff2d34e4e1afb23ecf26bf" target="_blank" rel="noopener" className="social-icon" aria-label="Skillrack">
              <i className="fas fa-code"></i>
              <span className="social-tooltip">Skillrack</span>
            </a>
          </div>
        </div>
        
        <div className="hero-badges-float">
          <div className="floating-card card-1 reveal-right">
            <i className="fas fa-brain"></i>
            <span>AI Engineer</span>
          </div>
          <div className="floating-card card-2 reveal-right">
            <i className="fas fa-trophy"></i>
            <span>Hackathon Finalist</span>
          </div>
          <div className="floating-card card-3 reveal-right">
            <i className="fas fa-chart-line"></i>
            <span>Data Analytics</span>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
          <span>Scroll Down</span>
        </div>
      </section>

      {/* ====== ABOUT SECTION ====== */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Who I Am</span>
            <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
            <p className="section-subtitle">Passionate about building technology that matters</p>
          </div>
          <div className="about-grid">
            <div className="about-bio glass-card reveal-left">
              <div className="bio-avatar">
                <div className="avatar-ring">
                  <img src="profile.jpg" alt="Saaiprasath S" className="avatar-photo" />
                </div>
                <div className="avatar-glow"></div>
              </div>
              <p className="bio-text">
                Saaiprasath is an <strong>AI & Data Science undergraduate</strong> passionate about building scalable intelligent platforms, crisis response systems, and data-driven applications. He actively participates in national hackathons and focuses on solving impactful real-world problems using <strong>Artificial Intelligence</strong>, <strong>Full Stack Development</strong> and <strong>Data Analytics</strong>.
              </p>
              <div className="bio-stats">
                <div className="bio-stat">
                  <span className="stat-num">4+</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="bio-stat">
                  <span className="stat-num">6+</span>
                  <span className="stat-label">Hackathons</span>
                </div>
                <div className="bio-stat">
                  <span className="stat-num">720+</span>
                  <span className="stat-label">Problems</span>
                </div>
              </div>
            </div>
            <div className="about-timeline reveal-right">
              <h3 className="timeline-title"><i className="fas fa-graduation-cap"></i> Education</h3>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content glass-card">
                    <span className="tl-year">2023 – Present</span>
                    <h4>B.Tech — Artificial Intelligence & Data Science</h4>
                    <p>Sri Eshwar College of Engineering</p>
                    <div className="tl-badge">CGPA: 7.97</div>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content glass-card">
                    <span className="tl-year">2022 – 2023</span>
                    <h4>Higher Secondary Certificate (HSC)</h4>
                    <p>State Board</p>
                    <div className="tl-badge">82.6%</div>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content glass-card">
                    <span className="tl-year">2019 – 2020</span>
                    <h4>Secondary School Leaving Certificate (SSLC)</h4>
                    <p>State Board</p>
                    <div className="tl-badge tl-badge--gold">100%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== SKILLS SECTION ====== */}
      <section id="skills" className="section skills-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What I Know</span>
            <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
            <p className="section-subtitle">A curated set of tools and technologies I work with</p>
          </div>
          <div className="skills-grid">
            {SKILL_CATEGORIES.map((category, idx) => (
              <div
                key={category.title}
                className="skill-category glass-card reveal-up"
                style={idx > 0 ? { '--delay': `${(idx % 2) * 0.1}s` } : undefined}
              >
                <div className="skill-cat-header">
                  <div className="skill-icon"><i className={category.icon}></i></div>
                  <h3>{category.title}</h3>
                </div>
                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className="skill-tag">
                      {SKILL_LOGOS[skill.logo]}
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== PROJECTS SECTION ====== */}
      <section id="projects" className="section projects-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What I've Built</span>
            <h2 className="section-title">Project <span className="gradient-text">Showcase</span></h2>
            <p className="section-subtitle">Hand-crafted solutions for real-world challenges</p>
          </div>
          <div className="project-filters">
            <button className={`filter-btn ${projFilter === 'all' ? 'active' : ''}`} onClick={() => setProjFilter('all')}>All Projects</button>
            <button className={`filter-btn ${projFilter === 'ai' ? 'active' : ''}`} onClick={() => setProjFilter('ai')}>AI Projects</button>
            <button className={`filter-btn ${projFilter === 'web' ? 'active' : ''}`} onClick={() => setProjFilter('web')}>Web Projects</button>
            <button className={`filter-btn ${projFilter === 'system' ? 'active' : ''}`} onClick={() => setProjFilter('system')}>System Projects</button>
          </div>
          <div className="projects-grid reveal-up">
            {PROJECTS.filter(p => projFilter === 'all' || p.category.split(' ').includes(projFilter)).map((p) => (
              <div key={p.title} className="project-card glass-card tilt-card">
                <div className="project-img-wrap">
                  <img src={p.src} alt={p.title} className="project-screenshot" />
                  <div className="project-overlay">
                    <span className={`project-status ${p.featured ? 'live' : ''}`}>{p.badge || (p.featured ? 'Featured' : 'System')}</span>
                  </div>
                </div>
                <div className="project-content">
                  <div className="project-tags">
                    {p.category.split(' ').map(tag => (
                      <span key={tag} className={`tag tag-${tag}`}>{tag.toUpperCase()}</span>
                    ))}
                  </div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-subtitle">{p.subtitle}</p>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-tech">
                    {p.tech.map(t => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={p.github} target="_blank" rel="noopener" className="proj-btn proj-btn--github">
                      <i className="fab fa-github"></i> GitHub
                    </a>
                    <a href={p.demo} target="_blank" rel="noopener" className="proj-btn proj-btn--demo">
                      <i className="fas fa-external-link-alt"></i> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== ACHIEVEMENTS SECTION ====== */}
      <section id="achievements" className="section achievements-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Recognition</span>
            <h2 className="section-title">Achievements &amp; <span className="gradient-text">Awards</span></h2>
            <p className="section-subtitle">Recognized across national platforms and competitions</p>
          </div>
          <div className="achievements-grid">
            <div className="achievement-card glass-card reveal-up">
              <div className="ach-icon"><i className="fas fa-medal"></i></div>
              <div className="ach-content">
                <span className="ach-badge finalist">Finalist</span>
                <h4>Technovation</h4>
                <p>Anna University Technical Fest</p>
              </div>
              <div className="ach-glow"></div>
            </div>
            <div className="achievement-card glass-card reveal-up" style={{ '--delay': '0.1s' }}>
              <div className="ach-icon"><i className="fas fa-trophy"></i></div>
              <div className="ach-content">
                <span className="ach-badge top10">Top 10</span>
                <h4>Hackverse</h4>
                <p>National Hackathon</p>
              </div>
              <div className="ach-glow"></div>
            </div>
            <div className="achievement-card glass-card reveal-up" style={{ '--delay': '0.2s' }}>
              <div className="ach-icon"><i className="fas fa-star"></i></div>
              <div className="ach-content">
                <span className="ach-badge top10">Top 10</span>
                <h4>Incepto</h4>
                <p>National Hackathon</p>
              </div>
              <div className="ach-glow"></div>
            </div>
            <div className="achievement-card glass-card reveal-up" style={{ '--delay': '0.3s' }}>
              <div className="ach-icon"><i className="fas fa-chart-bar"></i></div>
              <div className="ach-content">
                <span className="ach-badge top10">Top 10</span>
                <h4>Statistella</h4>
                <p>Data Analytics Competition</p>
              </div>
              <div className="ach-glow"></div>
            </div>
            <div className="achievement-card glass-card reveal-up" style={{ '--delay': '0.4s' }}>
              <div className="ach-icon"><i className="fas fa-award"></i></div>
              <div className="ach-content">
                <span className="ach-badge third">3rd Prize</span>
                <h4>Freshathon</h4>
                <p>Hackathon Competition</p>
              </div>
              <div className="ach-glow"></div>
            </div>
            <div className="achievement-card glass-card reveal-up" style={{ '--delay': '0.5s' }}>
              <div className="ach-icon"><i className="fas fa-rocket"></i></div>
              <div className="ach-content">
                <span className="ach-badge finalist">Finalist</span>
                <h4>SelfE Hackathon</h4>
                <p>Innovation Challenge</p>
              </div>
              <div className="ach-glow"></div>
            </div>
            <div className="achievement-card glass-card reveal-up" style={{ '--delay': '0.6s' }}>
              <div className="ach-icon" style={{ background: 'rgba(251,191,36,0.15)', borderColor: 'rgba(251,191,36,0.35)', color: '#fde68a' }}>
                <i className="fas fa-trophy"></i>
              </div>
              <div className="ach-content">
                <span className="ach-badge first">1st Prize</span>
                <h4>Mini Project Expo 2026</h4>
                <p>Department Level Exhibition</p>
              </div>
              <div className="ach-glow" style={{ background: 'linear-gradient(135deg,rgba(251,191,36,0.08),rgba(234,179,8,0.05))' }}></div>
            </div>
            <div className="achievement-card glass-card reveal-up" style={{ '--delay': '0.7s' }}>
              <div className="ach-icon" style={{ background: 'rgba(168,85,247,0.15)', borderColor: 'rgba(168,85,247,0.35)', color: '#e9d5ff' }}>
                <i className="fas fa-crown"></i>
              </div>
              <div className="ach-content">
                <span className="ach-badge first">1st Prize</span>
                <h4>AgentVerse 2026</h4>
                <p>Agentic AI Hackathon — Crown Award</p>
              </div>
              <div className="ach-glow" style={{ background: 'linear-gradient(135deg,rgba(168,85,247,0.08),rgba(139,92,246,0.05))' }}></div>
            </div>
          </div>

          {/* Gallery Subheading */}
          <div className="gallery-header reveal-up" style={{ marginTop: '60px', marginBottom: '24px', textAlign: 'center' }}>
            <h3 className="gallery-title" style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '8px' }}>
              Achievement <span className="gradient-text">Gallery</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Interact with my journey, certifications, and awards first-hand</p>
          </div>

          {/* Gallery Filter Tabs */}
          <div className="gallery-tabs reveal-up" style={{ marginBottom: '32px' }}>
            <button className={`tab-btn ${galleryCategory === 'all' ? 'active' : ''}`} onClick={() => setGalleryCategory('all')}>All Items</button>
            <button className={`tab-btn ${galleryCategory === 'certificates' ? 'active' : ''}`} onClick={() => setGalleryCategory('certificates')}>Certificates</button>
            <button className={`tab-btn ${galleryCategory === 'awards' ? 'active' : ''}`} onClick={() => setGalleryCategory('awards')}>Awards &amp; Expos</button>
            <button className={`tab-btn ${galleryCategory === 'events' ? 'active' : ''}`} onClick={() => setGalleryCategory('events')}>Event Moments</button>
          </div>

          {/* Gallery Grid */}
          <div className="gallery-grid reveal-up">
            {GALLERY_ITEMS.filter(item => galleryCategory === 'all' || item.category === galleryCategory).map((item, idx) => (
              <div key={item.title} className="gallery-item glass-card" onClick={() => setLightbox({ open: true, src: item.src, title: item.title, desc: item.desc })}>
                <img src={item.src} alt={item.title} loading="lazy" />
                <div className="gallery-overlay">
                  <i className="fas fa-search-plus"></i>
                  <div className="overlay-text">
                    <h5>{item.title.split(' ')[0]}</h5>
                    <p>{item.title.split(' ').slice(1).join(' ')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* ====== CODING STATS SECTION ====== */}
      <section id="stats" className="section stats-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">By The Numbers</span>
            <h2 className="section-title">Coding <span className="gradient-text">Stats</span></h2>
            <p className="section-subtitle">Consistent practice across competitive programming platforms</p>
          </div>
          <div className="stats-grid">
            <div className="stat-card glass-card reveal-up">
              <div className="ring-wrap">
                <svg className="ring-svg" viewBox="0 0 120 120">
                  <circle className="ring-bg" cx="60" cy="60" r="50"/>
                  <circle className="ring-fill ring--skillrack animate-stroke" cx="60" cy="60" r="50" style={{ strokeDashoffset: `${2 * Math.PI * 50 * (1 - 92/100)}` }}/>
                </svg>
                <div className="ring-inner">
                  <i className="fas fa-code stat-icon"></i>
                </div>
              </div>
              <div className="stat-counter">{stats.skillrack}+</div>
              <div className="stat-label">Skillrack Problems</div>
              <div className="stat-platform"><i className="fas fa-circle-dot"></i> Skillrack</div>
            </div>

            <div className="stat-card glass-card reveal-up" style={{ '--delay': '0.1s' }}>
              <div className="ring-wrap">
                <svg className="ring-svg" viewBox="0 0 120 120">
                  <circle className="ring-bg" cx="60" cy="60" r="50"/>
                  <circle className="ring-fill ring--leetcode animate-stroke" cx="60" cy="60" r="50" style={{ strokeDashoffset: `${2 * Math.PI * 50 * (1 - 80/100)}` }}/>
                </svg>
                <div className="ring-inner">
                  <i className="fas fa-bolt stat-icon"></i>
                </div>
              </div>
              <div className="stat-counter">{stats.leetcode}+</div>
              <div className="stat-label">LeetCode Problems</div>
              <div className="stat-platform"><i className="fas fa-circle-dot"></i> LeetCode</div>
            </div>

            <div className="stat-card glass-card reveal-up" style={{ '--delay': '0.2s' }}>
              <div className="ring-wrap">
                <svg className="ring-svg" viewBox="0 0 120 120">
                  <circle className="ring-bg" cx="60" cy="60" r="50"/>
                  <circle className="ring-fill ring--contest animate-stroke" cx="60" cy="60" r="50" style={{ strokeDashoffset: `${2 * Math.PI * 50 * (1 - 82/100)}` }}/>
                </svg>
                <div className="ring-inner">
                  <i className="fas fa-trophy stat-icon"></i>
                </div>
              </div>
              <div className="stat-counter">{stats.rating}</div>
              <div className="stat-label">Contest Rating</div>
              <div className="stat-platform"><i className="fas fa-circle-dot"></i> LeetCode</div>
            </div>

            <div className="stat-card glass-card reveal-up" style={{ '--delay': '0.3s' }}>
              <div className="ring-wrap">
                <svg className="ring-svg" viewBox="0 0 120 120">
                  <circle className="ring-bg" cx="60" cy="60" r="50"/>
                  <circle className="ring-fill ring--hackerrank animate-stroke" cx="60" cy="60" r="50" style={{ strokeDashoffset: `${2 * Math.PI * 50 * (1 - 40/100)}` }}/>
                </svg>
                <div className="ring-inner">
                  <i className="fab fa-hackerrank stat-icon"></i>
                </div>
              </div>
              <div className="stat-counter">{stats.hackerrank} Star</div>
              <div className="stat-label">HackerRank Badge</div>
              <div className="stat-platform"><i className="fas fa-circle-dot"></i> HackerRank</div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== INTERNSHIP SECTION ====== */}
      <section id="internship" className="section internship-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Professional Experience</span>
            <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>
            <p className="section-subtitle">Real-world application of skills in a professional environment</p>
          </div>
          <div className="experience-card glass-card reveal-up">
            <div className="exp-header">
              <div className="exp-logo">
                <i className="fas fa-building"></i>
              </div>
              <div className="exp-title-block">
                <h3>MERN Stack Developer Intern</h3>
                <p className="exp-company">Better Tomorrow Institute</p>
                <div className="exp-meta">
                  <span><i className="fas fa-calendar"></i> 2024</span>
                  <span><i className="fas fa-map-marker-alt"></i> Remote / Hybrid</span>
                  <span className="exp-badge">Internship</span>
                </div>
              </div>
            </div>
            <div className="exp-body">
              <p>Contributed to the development of full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js). Built responsive UI components, integrated RESTful APIs, and collaborated in an agile development environment to deliver production-grade features on schedule.</p>
              <div className="exp-skills">
                <span className="tech-pill">MongoDB</span>
                <span className="tech-pill">Express.js</span>
                <span className="tech-pill">React.js</span>
                <span className="tech-pill">Node.js</span>
                <span className="tech-pill">REST APIs</span>
                <span className="tech-pill">Git</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== CERTIFICATIONS SECTION ====== */}
      <section id="certifications" className="section certifications-section" style={{ padding: '40px 0 20px 0' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Credentials</span>
            <h2 className="section-title">Certifi<span className="gradient-text">cations</span></h2>
            <p className="section-subtitle">Validated expertise from global tech leaders</p>
          </div>
          <div className="cert-slider-wrap">
            <div className="cert-slider" id="cert-slider" style={{ transform: `translateX(-${certPos * certCardWidth}px)`, transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)' }}>
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="cert-card glass-card">
                  <div className="cert-icon"><i className={cert.icon}></i></div>
                  <h4>{cert.title}</h4>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <div className={`cert-badge ${cert.variant ? `cert-badge--${cert.variant}` : ''}`}>{cert.badge}</div>
                </div>
              ))}
            </div>
            <div className="slider-controls">
              <button className="slider-btn" aria-label="Previous" onClick={() => slideCerts(-1)}><i className="fas fa-chevron-left"></i></button>
              <button className="slider-btn" aria-label="Next" onClick={() => slideCerts(1)}><i className="fas fa-chevron-right"></i></button>
            </div>
          </div>
        </div>
      </section>

      {/* ====== CONTACT SECTION ====== */}
      <section id="contact" className="section contact-section" style={{ padding: '40px 0 100px 0' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Let's Connect</span>
            <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
            <p className="section-subtitle">Have an idea? Let's build something amazing together.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info reveal-left">
              <div className="contact-card glass-card">
                <a href="tel:+918610098664">
                  <i className="fas fa-phone"></i>
                  <div>
                    <h4>Phone</h4>
                    <p>+91 8610098664</p>
                  </div>
                </a>
              </div>
              <div className="contact-card glass-card">
                <a href="mailto:saaiprasath.s2024aids@sece.ac.in">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <h4>Email</h4>
                    <p>saaiprasath.s2024aids@sece.ac.in</p>
                  </div>
                </a>
              </div>
              <div className="contact-card glass-card">
                <a href="https://github.com/saaiprasaths" target="_blank" rel="noopener">
                  <i className="fab fa-github"></i>
                  <div>
                    <h4>GitHub</h4>
                    <p>github.com/saaiprasaths</p>
                  </div>
                </a>
              </div>
              <div className="contact-card glass-card">
                <a href="https://www.linkedin.com/in/saaiprasath-s-9082902ba/" target="_blank" rel="noopener">
                  <i className="fab fa-linkedin"></i>
                  <div>
                    <h4>LinkedIn</h4>
                    <p>linkedin.com/in/saaiprasath-s-9082902ba</p>
                  </div>
                </a>
              </div>
              <div className="map-placeholder glass-card">
                <i className="fas fa-map-pin"></i>
                <p>Tamil Nadu, India</p>
                <span>Sri Eshwar College of Engineering, Coimbatore</span>
              </div>
            </div>
            <div className="contact-form-wrap reveal-right">
              <form className="contact-form glass-card" onSubmit={handleFormSubmit}>
                <h3>Send a Message</h3>
                <div className="form-group">
                  <label htmlFor="c-name">Your Name</label>
                  <input type="text" id="c-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required autoComplete="off" />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email">Email Address</label>
                  <input type="email" id="c-email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@email.com" required autoComplete="off" />
                </div>
                <div className="form-group">
                  <label htmlFor="c-message">Message</label>
                  <textarea id="c-message" value={message} onChange={(e) => setMessage(e.target.value)} rows="5" placeholder="Tell me about your project or idea..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-full" disabled={sending}>
                  {sending ? (
                    <span><i className="fas fa-spinner fa-spin"></i> Sending...</span>
                  ) : (
                    <span><i className="fas fa-paper-plane"></i> Send Message</span>
                  )}
                </button>
                {feedback.text && (
                  <div className={`form-feedback ${feedback.type === 'success' ? 'success' : 'error'}`}>
                    {feedback.text}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ====== FOOTER ====== */}
      <footer className="footer">
        <div className="footer-glow"></div>
        <div className="container">
          <div className="footer-top">
            <div className="footer-logo">S<span className="accent"> </span>Saaiprasath</div>
            <p className="footer-quote">"Engineering AI solutions for impactful futures."</p>
            <div className="footer-socials">
              <a href="https://github.com/saaiprasaths" target="_blank" rel="noopener" aria-label="GitHub"><i className="fab fa-github"></i></a>
              <a href="https://www.linkedin.com/in/saaiprasath-s-9082902ba/" target="_blank" rel="noopener" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
              <a href="https://leetcode.com/u/SaaiprasathS/" target="_blank" rel="noopener" aria-label="LeetCode"><i className="fas fa-code"></i></a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 Saaiprasath S · Built with passion &amp; code</p>
            <a href="#hero" className="footer-top-link">Back to Top ↑</a>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightbox.open && (
        <div id="gallery-lightbox" className="lightbox-modal" style={{ display: 'block' }} onClick={(e) => {
          if (e.target.id === 'gallery-lightbox' || e.target.className === 'lightbox-close') {
            setLightbox({ open: false, src: '', title: '', desc: '' });
          }
        }}>
          <span className="lightbox-close" onClick={() => setLightbox({ open: false, src: '', title: '', desc: '' })}>&times;</span>
          <img className="lightbox-content" id="lightbox-img" src={lightbox.src} alt="Enlarged Achievement" />
          <div id="lightbox-caption">
            <h4 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '6px', fontWeight: '700' }}>{lightbox.title}</h4>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: 0 }}>{lightbox.desc}</p>
          </div>
        </div>
      )}

      {/* Back to Top Button */}
      <button id="back-to-top" className={`back-to-top ${showBackToTop ? 'visible' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <i className="fas fa-chevron-up"></i>
      </button>
      {/* ====== INTRO VIDEO MODAL ====== */}
      {isVideoOpen && (
        <div className="intro-modal active">
          <div className="intro-modal-backdrop" onClick={() => setIsVideoOpen(false)}></div>
          <div className="intro-modal-content">
            <button className="intro-modal-close" onClick={() => setIsVideoOpen(false)} aria-label="Close video">
              <i className="fas fa-times"></i>
            </button>
            <div className="intro-video-wrapper">
              <div className="intro-video-label">
                <span className="intro-badge-dot"></span>
                <span>Self Introduction</span>
              </div>
              <video
                id="intro-video"
                className="intro-video"
                src="saai-tech.mp4"
                controls
                playsInline
                preload="auto"
                poster="profile.jpg"
                autoPlay
                aria-label="Saaiprasath S Self Introduction Video"
              >
                Your browser does not support the video tag.
              </video>
              <div className="intro-video-footer">
                <div className="intro-author">
                  <img src="profile.jpg" alt="Saaiprasath S" className="intro-author-img" />
                  <div>
                    <strong>Saaiprasath S</strong>
                    <span>AI & Data Science Engineer</span>
                  </div>
                </div>
                <a href="Saaiprasath_S_Resume (2).pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                  <i className="fas fa-download"></i> Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

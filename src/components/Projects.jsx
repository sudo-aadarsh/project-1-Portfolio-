import { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';

const PROJECT_CONFIG = {
  'droneshowstudio': {
    title: 'Drone Show Studio',
    category: '3D & Simulation',
    description: '3D drone swarm choreography studio with 8,100+ drones, photo/face morphing, music sync, and .skyc/.csv flight safety export.',
    images: ['/drone-show-studio-1.jpg', '/drone-show-studio-2.jpg']
  },
  'safetrailversion2': { 
    id: '1508739773434-c26b3d09e071', 
    title: 'SafeTrail v2', 
    category: 'Safety & IoT',
    priority: 1,
    description: 'Smart Tourist Safety Monitoring System with real-time geofencing and automated distress alerts.' 
  },
  'safetrail': { 
    id: '1465146344425-f00d5f5c8f07', 
    title: 'SafeTrail', 
    category: 'Safety & IoT',
    priority: 1.5,
    description: 'Smart Tourist Safety Monitoring System with GPS tracking and alert mechanisms.' 
  },
  'netwatch': { 
    id: '1451187580459-43490279c0fa', 
    title: 'NetWatch', 
    category: 'Networking & 3D',
    priority: 2,
    description: 'Real-time BGP internet traffic visualizer on a Three.js 3D globe with latency anomaly detection.' 
  },
  'recall': { 
    id: '1620712943543-bcc4688e7485', 
    title: 'Recall AI', 
    category: 'AI & Knowledge',
    priority: 3,
    description: 'AI-first note-taking and knowledge engine that connects thoughts using neural embeddings.' 
  },
  'dropsh': { 
    id: '1558494949-ef010cbdcc31', 
    title: 'Drop Sh', 
    category: 'Cloud & Sharing',
    priority: 4,
    description: 'Instant, encrypted peer-to-peer file sharing web application with zero friction.' 
  },
  'moviehub': { 
    id: '1574375927938-d5a98e8ffe85', 
    title: 'MovieHub', 
    category: 'Full Stack & Media',
    priority: 5,
    description: 'Cinematic Netflix-style movie streaming platform with TMDB metadata sync and multi-source streaming.' 
  },
  'websecure': { 
    id: '1550751827-4bd374c3f58b', 
    title: 'WebSecure Scanner', 
    category: 'Cybersecurity',
    priority: 6,
    description: 'Cloud-native DAST SaaS platform automating vulnerability discovery and AI false-positive filtering.' 
  },
  'project1portfolio': { 
    id: '1555066931-4365d14bab8c', 
    title: 'Developer Portfolio', 
    category: 'Frontend & UI/UX',
    priority: 7,
    description: 'Sleek, reactive developer portfolio built with React 19, Vite, Tailwind CSS, and Framer Motion.' 
  },
  'agrichain': { 
    id: '1625246333195-78d9c38ad449', 
    title: 'AgriChain', 
    category: 'Web3 & Blockchain',
    priority: 8,
    description: 'Track agricultural produce from farm to consumer on Polygon blockchain with anti-fraud verification.' 
  },
  'codedna': { 
    id: '1530497610245-94d3c16cda28', 
    title: 'Code DNA', 
    category: 'Algorithms & AI',
    priority: 9,
    description: 'Genetic programming evolutionary engine producing symbolic regression programs through natural selection.' 
  },
  'slacksimulatoragent': { 
    id: '1635070041078-e363dbe005cb', 
    title: 'Slack Simulink Agent', 
    category: 'Simulation & Bots',
    priority: 10,
    description: 'Interactive Slack bot rendering real-time physics simulations and differential equation visualizations.' 
  },
  'researchcollabhub': { 
    id: '1532094349884-543bc11b234d', 
    title: 'Research Collab Hub', 
    category: 'AI & Research',
    priority: 11,
    description: 'Collaborative research paper and resource workspace powered by Groq-accelerated AI models.' 
  },
  'dineview': { 
    id: '1517248135467-4c7edcad34c4', 
    title: 'DineView AR', 
    category: 'Augmented Reality',
    priority: 12,
    description: 'Contactless QR restaurant ordering web application featuring interactive 3D AR menu previews.' 
  },
  'examseat': { 
    id: '1434030216411-0b793f4b4173', 
    title: 'ExamSeat', 
    category: 'Systems & EdTech',
    priority: 13,
    description: 'Automated algorithm allocating conflict-free exam hall seating arrangements for academic institutions.' 
  },
  'ytautomation': { 
    id: '1611162617213-7d7a39e9b1d7', 
    title: 'YouTube Automation', 
    category: 'Automation & Media',
    priority: 14,
    description: 'High-throughput automated video publishing and scheduling pipeline for YouTube channels.' 
  },
  'ytautomation2': { 
    id: '1611162617213-7d7a39e9b1d7', 
    title: 'YouTube Automation v2', 
    category: 'Automation & Media',
    priority: 15,
    description: 'Enhanced video pipeline featuring automated thumbnail generation and telemetry analytics.' 
  },
  'linkedinautomation': { 
    id: '1611944212129-29977ae1398c', 
    title: 'LinkedIn Automation', 
    category: 'Automation & Python',
    priority: 16,
    description: 'Automated posting assistant and document publisher using Playwright headless browser control.' 
  },
  'somethingforyou': { 
    id: '1549465220-1a8b9238cd48', 
    title: 'Something For You', 
    category: 'Interactive Web',
    priority: 17,
    description: 'Personalized interactive celebration and surprise experience crafted with animations.' 
  },
  'studentsafety': { 
    id: '1523240795612-9a054b0db644', 
    title: 'Campus Safety', 
    category: 'Safety Systems',
    priority: 18,
    description: 'Campus emergency broadcast and real-time student incident reporting system.' 
  },
  'superdash': {
    id: '1618005182384-a83a8bd57fbe',
    title: 'SuperDash',
    category: 'AI & Automation',
    priority: 18.5,
    description: 'Personal AI assistant designed to streamline workflows and everyday tasks.'
  },
  'threatdetection': {
    id: '1550751827-4bd374c3f58b',
    title: 'Threat Detection',
    category: 'Cybersecurity',
    priority: 18.8,
    description: 'Security intelligence and automated threat detection system in Python.'
  },
  'pullshark': { 
    id: '1522071820081-009f0129c71c', 
    title: 'Pull Shark', 
    category: 'Open Source',
    priority: 21,
    description: 'GitHub achievements, pull request workflows, and automation tooling.' 
  },
  'demo': { 
    id: '1526374965328-7f61d4dc18c5', 
    title: 'Tech Sandbox', 
    category: 'Experimentation',
    priority: 99,
    description: 'Rapid prototyping sandbox for experimenting with cutting-edge frontend patterns and libraries.' 
  }
};

const getContextualImageId = (name, description = '', language = '') => {
  const text = `${name} ${description} ${language}`.toLowerCase();
  if (text.includes('ai') || text.includes('bot') || text.includes('intel') || text.includes('agent')) return '1620712943543-bcc4688e7485';
  if (text.includes('security') || text.includes('safe') || text.includes('vuln') || text.includes('shield') || text.includes('threat')) return '1550751827-4bd374c3f58b';
  if (text.includes('trail') || text.includes('tourist') || text.includes('outdoor')) return '1508739773434-c26b3d09e071';
  if (text.includes('traffic') || text.includes('network') || text.includes('globe') || text.includes('routing')) return '1451187580459-43490279c0fa';
  if (text.includes('video') || text.includes('movie') || text.includes('stream') || text.includes('youtube')) return '1574375927938-d5a98e8ffe85';
  if (text.includes('chain') || text.includes('crypto') || text.includes('polygon') || text.includes('block')) return '1625246333195-78d9c38ad449';
  if (text.includes('share') || text.includes('drop') || text.includes('file')) return '1558494949-ef010cbdcc31';
  if (text.includes('portfolio') || text.includes('resume') || text.includes('personal')) return '1555066931-4365d14bab8c';
  if (text.includes('restaurant') || text.includes('food') || text.includes('dine')) return '1517248135467-4c7edcad34c4';
  if (text.includes('exam') || text.includes('seat') || text.includes('school') || text.includes('student')) return '1434030216411-0b793f4b4173';
  return '1526374965328-7f61d4dc18c5';
};

/* Curated offline & instant-display fallback projects guaranteeing the portfolio always renders */
const FALLBACK_PROJECTS = [
  {
    title: 'Drone Show Studio',
    originalName: 'drone-show-studio',
    category: '3D & Simulation',
    description: '3D drone swarm choreography studio with 8,100+ drones, photo/face morphing, music sync, and .skyc/.csv flight safety export.',
    tags: ['JavaScript', '3D', 'Simulation'],
    github: 'https://github.com/sudo-aadarsh/drone-show-studio',
    demo: 'https://github.com/sudo-aadarsh/drone-show-studio',
    image: '/drone-show-studio-1.jpg',
    images: ['/drone-show-studio-1.jpg', '/drone-show-studio-2.jpg']
  },
  {
    title: 'Threat Detection',
    originalName: 'Threat-Detection',
    category: 'Cybersecurity',
    priority: 18.8,
    description: 'Security intelligence and automated threat detection system in Python.',
    tags: ['Python', 'Cybersecurity', 'Threat Intel'],
    github: 'https://github.com/sudo-aadarsh/Threat-Detection',
    demo: 'https://github.com/sudo-aadarsh/Threat-Detection',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Tech Sandbox',
    originalName: 'demo',
    category: 'Experimentation',
    priority: 99,
    description: 'Rapid prototyping sandbox for experimenting with cutting-edge frontend patterns and libraries.',
    tags: ['JavaScript', 'Prototyping', 'UI'],
    github: 'https://github.com/sudo-aadarsh/demo',
    demo: 'https://github.com/sudo-aadarsh/demo',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'SafeTrail v2',
    originalName: 'safetrail-version-2',
    category: 'Safety & IoT',
    priority: 1,
    description: 'Smart Tourist Safety Monitoring System with real-time geofencing and automated distress alerts.',
    tags: ['Python', 'IoT', 'Safety'],
    github: 'https://github.com/sudo-aadarsh/safetrail-version-2',
    demo: 'https://github.com/sudo-aadarsh/safetrail-version-2',
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Recall AI',
    originalName: 'Recall',
    category: 'AI & Knowledge',
    priority: 3,
    description: 'AI-first note-taking and knowledge engine that connects thoughts using neural embeddings.',
    tags: ['TypeScript', 'AI', 'Next.js'],
    github: 'https://github.com/sudo-aadarsh/Recall',
    demo: 'https://recall-gamma-woad.vercel.app/',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Slack Simulink Agent',
    originalName: 'slack_simulator_agent',
    category: 'Simulation & Bots',
    priority: 10,
    description: 'Interactive Slack bot rendering real-time physics simulations and differential equation visualizations.',
    tags: ['Python', 'Slack Bot', 'Simulation'],
    github: 'https://github.com/sudo-aadarsh/slack_simulator_agent',
    demo: 'https://github.com/sudo-aadarsh/slack_simulator_agent',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Pull Shark',
    originalName: 'pull-shark',
    category: 'Open Source',
    priority: 21,
    description: 'GitHub achievements, pull request workflows, and automation tooling.',
    tags: ['JavaScript', 'Git', 'Open Source'],
    github: 'https://github.com/sudo-aadarsh/pull-shark',
    demo: 'https://github.com/sudo-aadarsh/pull-shark',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'YouTube Automation v2',
    originalName: 'Yt-automation2',
    category: 'Automation & Media',
    priority: 15,
    description: 'Enhanced video pipeline featuring automated thumbnail generation and telemetry analytics.',
    tags: ['Python', 'Automation', 'Analytics'],
    github: 'https://github.com/sudo-aadarsh/Yt-automation2',
    demo: 'https://github.com/sudo-aadarsh/Yt-automation2',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'YouTube Automation',
    originalName: 'Yt-automation',
    category: 'Automation & Media',
    priority: 14,
    description: 'High-throughput automated video publishing and scheduling pipeline for YouTube channels.',
    tags: ['Python', 'Automation', 'YouTube'],
    github: 'https://github.com/sudo-aadarsh/Yt-automation',
    demo: 'https://github.com/sudo-aadarsh/Yt-automation',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'LinkedIn Automation',
    originalName: 'linkedin_Automation',
    category: 'Automation & Python',
    priority: 16,
    description: 'Automated posting assistant and document publisher using Playwright headless browser control.',
    tags: ['Python', 'Playwright', 'Automation'],
    github: 'https://github.com/sudo-aadarsh/linkedin_Automation',
    demo: 'https://github.com/sudo-aadarsh/linkedin_Automation',
    image: 'https://images.unsplash.com/photo-1611944212129-29977ae1398c?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'MovieHub',
    originalName: 'movieHub',
    category: 'Full Stack & Media',
    priority: 5,
    description: 'Cinematic Netflix-style movie streaming platform with TMDB metadata sync and multi-source streaming.',
    tags: ['TypeScript', 'React', 'Tailwind'],
    github: 'https://github.com/sudo-aadarsh/movieHub',
    demo: 'https://github.com/sudo-aadarsh/movieHub',
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Research Collab Hub',
    originalName: 'Research-Collab-Hub',
    category: 'AI & Research',
    priority: 11,
    description: 'Collaborative research paper and resource workspace powered by Groq-accelerated AI models.',
    tags: ['JavaScript', 'AI', 'Groq'],
    github: 'https://github.com/sudo-aadarsh/Research-Collab-Hub',
    demo: 'https://github.com/sudo-aadarsh/Research-Collab-Hub',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'WebSecure Scanner',
    originalName: 'WebSecure',
    category: 'Cybersecurity',
    priority: 6,
    description: 'Cloud-native DAST SaaS platform automating vulnerability discovery and AI false-positive filtering.',
    tags: ['JavaScript', 'Security', 'DAST'],
    github: 'https://github.com/sudo-aadarsh/WebSecure',
    demo: 'https://github.com/sudo-aadarsh/WebSecure',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'SafeTrail',
    originalName: 'safeTrail',
    category: 'Safety & IoT',
    priority: 1.5,
    description: 'Smart Tourist Safety Monitoring System with GPS tracking and alert mechanisms.',
    tags: ['Python', 'GPS', 'Safety'],
    github: 'https://github.com/sudo-aadarsh/safeTrail',
    demo: 'https://github.com/sudo-aadarsh/safeTrail',
    image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'ExamSeat',
    originalName: 'ExamSeat',
    category: 'Systems & EdTech',
    priority: 13,
    description: 'Automated algorithm allocating conflict-free exam hall seating arrangements for academic institutions.',
    tags: ['JavaScript', 'Algorithms', 'EdTech'],
    github: 'https://github.com/sudo-aadarsh/ExamSeat',
    demo: 'https://github.com/sudo-aadarsh/ExamSeat',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'AgriChain',
    originalName: 'AgriChain',
    category: 'Web3 & Blockchain',
    priority: 8,
    description: 'Track agricultural produce from farm to consumer on Polygon blockchain with anti-fraud verification.',
    tags: ['JavaScript', 'Blockchain', 'Polygon'],
    github: 'https://github.com/sudo-aadarsh/AgriChain',
    demo: 'https://github.com/sudo-aadarsh/AgriChain',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Drop Sh',
    originalName: 'Drop-sh',
    category: 'Cloud & Sharing',
    priority: 4,
    description: 'Instant, encrypted peer-to-peer file sharing web application with zero friction.',
    tags: ['HTML', 'WebRTC', 'P2P'],
    github: 'https://github.com/sudo-aadarsh/Drop-sh',
    demo: 'https://sh-drop.pages.dev/',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Something For You',
    originalName: 'SomethingForYou',
    category: 'Interactive Web',
    priority: 17,
    description: 'Personalized interactive celebration and surprise experience crafted with animations.',
    tags: ['HTML', 'Animation', 'CSS'],
    github: 'https://github.com/sudo-aadarsh/SomethingForYou',
    demo: 'https://sudo-aadarsh.github.io/SomethingForYou/',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Code DNA',
    originalName: 'code_DNA',
    category: 'Algorithms & AI',
    priority: 9,
    description: 'Genetic programming evolutionary engine producing symbolic regression programs through natural selection.',
    tags: ['Python', 'AI', 'Genetics'],
    github: 'https://github.com/sudo-aadarsh/code_DNA',
    demo: 'https://github.com/sudo-aadarsh/code_DNA',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'NetWatch',
    originalName: 'netwatch',
    category: 'Networking & 3D',
    priority: 2,
    description: 'Real-time BGP internet traffic visualizer on a Three.js 3D globe with latency anomaly detection.',
    tags: ['JavaScript', 'Three.js', 'BGP'],
    github: 'https://github.com/sudo-aadarsh/netwatch',
    demo: 'https://netwatch-live.vercel.app/',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'DineView AR',
    originalName: 'DineView',
    category: 'Augmented Reality',
    priority: 12,
    description: 'Contactless QR restaurant ordering web application featuring interactive 3D AR menu previews.',
    tags: ['TypeScript', 'AR', 'WebXR'],
    github: 'https://github.com/sudo-aadarsh/DineView',
    demo: 'https://github.com/sudo-aadarsh/DineView',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Campus Safety',
    originalName: 'Student-safety-',
    category: 'Safety Systems',
    priority: 18,
    description: 'Campus emergency broadcast and real-time student incident reporting system.',
    tags: ['JavaScript', 'Safety', 'Web'],
    github: 'https://github.com/sudo-aadarsh/Student-safety-',
    demo: 'https://github.com/sudo-aadarsh/Student-safety-',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'Developer Portfolio',
    originalName: 'project-1-Portfolio-',
    category: 'Frontend & UI/UX',
    priority: 7,
    description: 'Sleek, reactive developer portfolio built with React 19, Vite, Tailwind CSS, and Framer Motion.',
    tags: ['JavaScript', 'React', 'Tailwind'],
    github: 'https://github.com/sudo-aadarsh/project-1-Portfolio-',
    demo: 'https://sudo-aadarsh.netlify.app/',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=85&w=1200'
  },
  {
    title: 'SuperDash',
    originalName: 'superdash',
    category: 'AI & Automation',
    priority: 18.5,
    description: 'Personal AI assistant designed to streamline workflows and everyday tasks.',
    tags: ['Python', 'AI', 'Assistant'],
    github: 'https://github.com/sudo-aadarsh/superdash',
    demo: 'https://github.com/sudo-aadarsh/superdash',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=85&w=1200'
  }
];

const CACHE_KEY = 'sudo_aadarsh_repos_cache_v5';

const ProjectCard = ({ project, index }) => {
  const [imageError, setImageError] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const gallery = project.images && project.images.length > 0 ? project.images : (project.image ? [project.image] : []);
  const currentImage = gallery[activeImageIndex] || project.image;

  return (
    <article className="bg-paper-2 rounded-card overflow-hidden flex flex-col h-full min-w-0">
      <div className="h-48 overflow-hidden relative bg-paper-3">
        {currentImage && !imageError ? (
          <img
            src={currentImage}
            alt={project.title}
            className="w-full h-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : undefined}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-start justify-end p-5 bg-paper-3">
            <FaCode size={20} className="text-muted mb-2" aria-hidden="true" />
            <h4 className="text-sm font-display font-bold text-ink line-clamp-1">{project.title}</h4>
          </div>
        )}
        {gallery.length > 1 && !imageError && (
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-ink/70 backdrop-blur-xs px-2 py-1 rounded-full">
            {gallery.map((_, imgIdx) => (
              <button
                key={imgIdx}
                type="button"
                aria-label={`View ${project.title} screenshot ${imgIdx + 1}`}
                onClick={() => setActiveImageIndex(imgIdx)}
                className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                  imgIdx === activeImageIndex ? 'bg-paper' : 'bg-paper/40 hover:bg-paper/70'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-baseline justify-between gap-2 mb-2">
          <h3 className="text-xl font-display font-bold text-ink line-clamp-1">
            {project.title}
          </h3>
          {project.category && (
            <span className="text-xs text-muted shrink-0">
              {project.category}
            </span>
          )}
        </div>
        <p className="text-sm text-ink-2 mb-5 line-clamp-2 leading-relaxed min-h-[42px]">
          {project.description}
        </p>

        <div className="mt-auto">
          <div className="flex flex-wrap gap-3 mb-5 text-xs text-muted">
            {(project.tags || []).slice(0, 3).map((tag, i) => (
              <span key={i}>{tag}</span>
            ))}
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-rule">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-ink hover:text-mark transition-colors inline-flex items-center gap-2 no-underline"
            >
              <FaGithub size={14} aria-hidden="true" /> Source
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-ink hover:text-mark transition-colors inline-flex items-center gap-2 no-underline"
            >
              <FaExternalLinkAlt size={12} aria-hidden="true" /> Live
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  /* Initialize with cached or fallback projects immediately so mobile/offline users never see a blank screen */
  const [projects, setProjects] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // Fall back to default projects if storage access is restricted
      }
    }
    return FALLBACK_PROJECTS;
  });

  const [visibleCount, setVisibleCount] = useState(6);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/sudo-aadarsh/repos?sort=created&direction=desc&per_page=100', {
          signal: controller.signal,
          headers: {
            'Accept': 'application/vnd.github.v3+json',
          },
        });

        if (!response.ok) {
          throw new Error(`GitHub API HTTP ${response.status}`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('API response is not an array (likely rate limited)');
        }

        const filteredRepos = data.filter(repo => !repo.fork && repo.name !== 'sudo-aadarsh');
        if (filteredRepos.length === 0) return;

        const formattedProjects = filteredRepos.map(repo => {
          const normalizedKey = repo.name.toLowerCase().replace(/[^a-z0-9]/g, '');
          const config = PROJECT_CONFIG[normalizedKey] || PROJECT_CONFIG[repo.name.toLowerCase()] || {};
          const imageId = config.id || getContextualImageId(repo.name, repo.description, repo.language);
          const imageUrl = (config.images && config.images[0]) || `https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&q=85&w=1200`;

          return {
            title: config.title || repo.name.replace(/[-_]+/g, ' ').trim(),
            originalName: repo.name,
            category: config.category || repo.language || 'Software',
            createdAt: repo.created_at ? new Date(repo.created_at).getTime() : 0,
            description: config.description || repo.description || 'A passionate project built with modern technologies.',
            tags: [repo.language].filter(Boolean),
            github: repo.html_url,
            demo: repo.homepage || repo.html_url,
            image: imageUrl,
            images: config.images || [imageUrl],
          };
        });

        formattedProjects.sort((a, b) => b.createdAt - a.createdAt);

        if (isMounted && formattedProjects.length > 0) {
          setProjects(formattedProjects);
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(formattedProjects));
          } catch {
            // Ignore storage quota/permission write errors
          }
        }
      } catch (error) {
        console.warn('GitHub API fetch unavailable (rate limit or offline), showing curated projects:', error.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchRepos();

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const showMore = () => setVisibleCount(prev => prev + 6);
  const showLess = () => {
    setVisibleCount(6);
    document.getElementById('project')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="project" className="py-20 md:py-28">
      <div className="mb-12">
        <h2 className="font-display font-bold text-ink">Selected projects</h2>
      </div>

      {loading && projects.length === 0 ? (
        <div className="py-16 text-sm text-muted">Loading projects…</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, visibleCount).map((project, index) => (
              <ProjectCard key={project.originalName} project={project} index={index} />
            ))}
          </div>

          {projects.length > 6 && (
            <div className="mt-12 flex items-center gap-4">
              {visibleCount < projects.length && (
                <button
                  type="button"
                  onClick={showMore}
                  className="btn btn--secondary"
                >
                  Explore more
                </button>
              )}
              {visibleCount > 6 && (
                <button
                  type="button"
                  onClick={showLess}
                  className="btn btn--secondary"
                >
                  Show less
                </button>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Projects;

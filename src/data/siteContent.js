export const identity = {
  name: 'Iqbal Hossain Safy',
  shortName: 'I. H. Safy',
  line: 'Software Engineer · Dhaka, Bangladesh',
  degree: 'BSc in Computer Science & Engineering',
  institution: 'East West University',
  location: 'Dhaka, Bangladesh',
  graduation: '2026',
  photo: {
    src: '/assets/images/profile/safy-portrait-600.webp',
    alt: 'Portrait of Iqbal Hossain Safy',
    width: 600,
    height: 745,
  },
}

export const navigation = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  roles: ['Software Engineer', 'Machine Learning', 'Computer Vision'],
  intro:
    'Software Engineer at Logic Software Limited and Computer Science graduate of East West University. I build web applications and work with machine learning and computer vision, with a research focus on medical image analysis and explainable AI.',
}

export const about = {
  paragraphs: [
    'I am a Computer Science graduate from East West University in Dhaka, Bangladesh. I work as a Software Engineer at Logic Software Limited, building web applications while continuing to study machine learning and computer vision.',
    'My research interests include medical image analysis, explainable AI, and large language models. I want to pursue graduate study and research in computer vision and medical AI.',
  ],
  notes: [
    { label: 'Based in', value: 'Dhaka, Bangladesh' },
    { label: 'Languages', value: 'Bangla, English' },
    { label: 'Interests', value: 'Computer Vision, Medical Image Analysis, Explainable AI' },
  ],
}

export const projects = [
  {
    id: 'factory-traffic',
    title: 'Factory Traffic Management System',
    description:
      'A web application for managing factory vehicle traffic, including entry and exit activity, gates, drivers, and traffic records.',
    category: 'Web',
    categories: ['Web Development'],
    tech: ['Web Application', 'Traffic Records', 'Deployed on Vercel'],
    github: 'https://github.com/ihsafy/factory-traffic-management-system',
    live: 'https://factory-traffic-management-system-delta.vercel.app/',
    screenshot: '/assets/projects/ftms-live.jpg',
    screenshotAlt:
      'Factory Traffic Management System login page captured from the live application',
    screenshotWidth: 1280,
    screenshotHeight: 720,
  },
  {
    id: 'vybe',
    title: 'VYBE — Find Your Next Somewhere.',
    description:
      'A local-first travel discovery and planning interface with curated destinations, mood-based collections, search, saved places, and browser-based trip planning.',
    category: 'Frontend Development',
    categories: ['Frontend Development'],
    tech: ['Frontend Development', 'Travel Discovery', 'Local-first Planning'],
    live: 'https://vybe-travel.vercel.app/',
    screenshot: '/assets/projects/vybe-live.jpg',
    screenshotAlt: 'VYBE travel discovery homepage showing its navigation, hero search, and destination imagery',
    screenshotWidth: 1280,
    screenshotHeight: 720,
    featured: true,
    focus: 'Curated destinations, saved shortlists, and browser-based trip planning.',
  },
  {
    id: 'dental-thesis',
    title: 'Machine Learning Driven Detection of Dental Irregularities in Panoramic Radiographs',
    description: 'Undergraduate thesis in machine learning, computer vision, and medical imaging.',
    category: 'AI & ML',
    categories: ['Machine Learning', 'Computer Vision', 'Research'],
    tech: ['Machine Learning', 'Computer Vision', 'Medical Imaging'],
    identity: {
      initials: 'DT',
      label: 'Dental Thesis',
      detail: 'Panoramic Radiographs',
    },
    featured: true,
    focus: 'Panoramic radiograph analysis using machine learning and computer vision.',
  },
  {
    id: 'rora-luxe',
    title: 'RORA Luxe Marketplace',
    description:
      'An e-commerce marketplace platform built with PHP and SQL to manage products, users, and transactions.',
    category: 'Web',
    categories: ['Web Development', 'Backend Development'],
    tech: ['PHP', 'SQL', 'Web App'],
    logo: '/assets/projects/rora-luxe-logo.jpg',
    logoAlt: 'RORA Luxe logo from the project repository',
    logoWidth: 2048,
    logoHeight: 2048,
    github: 'https://github.com/ihsafy/bespoke-e-commerce',
  },
  {
    id: 'book-seekers',
    title: 'Book Seekers',
    description:
      'A PHP-based online book discovery and management system built for browsing and cataloguing.',
    category: 'Web',
    categories: ['Web Development', 'Backend Development'],
    tech: ['PHP', 'Web App'],
    identity: {
      initials: 'BS',
      label: 'Book Seekers',
      detail: 'Book Discovery',
    },
    github: 'https://github.com/ihsafy/book_seekers',
  },
  {
    id: 'ewu-food-hub',
    title: 'EWU Food Hub',
    description:
      'A campus food ordering and management application built to streamline university food service.',
    category: 'Web',
    categories: ['Web Development', 'Backend Development'],
    tech: ['HTML/CSS', 'PHP', 'SQL'],
    identity: {
      initials: 'EFH',
      label: 'EWU Food Hub',
      detail: 'Campus Food Ordering',
    },
    github: 'https://github.com/ihsafy/EWU-Food-Hub',
  },
]

export const thesis = {
  title: 'Machine Learning Driven Detection of Dental Irregularities in Panoramic Radiographs',
  institution: 'East West University',
  period: '2022 — 2026',
  details: [
    { label: 'Problem', value: 'Detecting dental irregularities in panoramic dental X-rays.' },
    { label: 'Data', value: 'Panoramic radiographs.' },
    {
      label: 'Method',
      value: 'Machine learning and computer vision techniques for detection in dental X-rays.',
    },
    { label: 'Tools', value: 'Machine Learning, Computer Vision, Medical Imaging.' },
  ],
  figure: null,
}

export const publications = [
  {
    title:
      'Grad-CAM Assisted Weakly Supervised Pipeline for Potato Crop–Weed Detection in Precision Agriculture',
    venue: 'Conference paper',
    status: 'Published',
    topics: ['Computer Vision', 'Precision Agriculture', 'XAI'],
  },
  {
    title:
      'SA-MLP: Accurate and Interpretable Breast Cancer Detection with Feature Selection and Explainable AI',
    venue: 'Conference paper',
    status: 'Published',
    topics: ['Medical Imaging', 'Feature Selection', 'XAI'],
  },
  {
    title:
      'Explainable Hybrid Convolutional Networks for Accurate Malaria Diagnosis in Blood Smear Images',
    venue: 'Conference paper',
    status: 'Published',
    topics: ['Medical Imaging', 'Deep Learning', 'XAI'],
  },
  {
    title:
      'RiceLeafDiseaseBD: A Field-Based Annotated Smartphone Image Dataset of Healthy and Diseased Rice Leaves from Bangladesh',
    venue: 'Dataset / journal',
    status: 'Under review',
    note: 'Submitted to BMC Research Notes',
    topics: ['Dataset', 'Agricultural Vision'],
  },
  {
    title: 'FloraBD: A Field-Collected Dataset',
    venue: 'Dataset',
    status: 'Manuscript under review',
    topics: ['Dataset', 'Field Collection'],
  },
]

export const researchInterests = [
  'Computer Vision',
  'Image Processing',
  'Machine Learning',
  'Explainable AI',
  'Large Language Models',
]

export const researchProfiles = [
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=QoSXWP4AAAAJ&hl=en',
  },
  {
    label: 'ResearchGate',
    href: 'https://www.researchgate.net/profile/Iqbal-Safy',
  },
]

export const certification = {
  label: 'Certificate of Presentation',
  title: '4th International Conference on Innovations in Data Analytics (ICIDA 2025)',
  date: '5–6 December 2025',
  paper:
    'Grad-CAM Assisted Weakly Supervised Pipeline for Potato Crop–Weed Detection in Precision Agriculture',
  contribution: 'Paper presentation with the research team.',
  image: '/assets/research/icida-2025-certificate.jpg',
  imageAlt:
    'Certificate of Presentation for the paper presented at the 4th International Conference on Innovations in Data Analytics (ICIDA 2025)',
  width: 1080,
  height: 883,
}

export const experience = [
  {
    dates: 'May 2026 – Present',
    role: 'Software Engineer',
    organization: 'Logic Software Limited',
    status: 'Currently working',
    description: 'I am currently working as a Software Engineer at Logic Software Limited.',
  },
  {
    dates: '2025 – 2026',
    role: 'Volunteer Coordinator',
    organization: 'East West University Science Club',
    description:
      'Coordinating volunteers and events to keep a student-led science community active and organised.',
  },
]

export const education = {
  degree: 'Bachelor of Science in Computer Science and Engineering (B.Sc. in CSE)',
  discipline: 'Computer Science and Engineering',
  institution: 'East West University',
  location: 'Dhaka, Bangladesh',
  years: '2022 – 2026',
  focus: ['Artificial Intelligence', 'Machine Learning', 'Computer Vision', 'Medical Image Processing', 'Software Engineering'],
  thesis:
    'Machine Learning Driven Detection of Dental Irregularities in Panoramic Radiographs',
}

export const skillCategories = [
  {
    id: 'all',
    label: 'All Skills',
    shortLabel: 'All Skills',
    description: 'Every verified skill, listed once and organized by technical area.',
  },
  {
    id: 'programming',
    label: 'Programming Languages',
    shortLabel: 'Programming',
    description: 'Languages used across software, web, and research work.',
  },
  {
    id: 'ai-ml',
    label: 'Artificial Intelligence & Machine Learning',
    shortLabel: 'AI & ML',
    description: 'Model training, fine-tuning, and language-model workflows.',
  },
  {
    id: 'computer-vision',
    label: 'Computer Vision & Image Processing',
    shortLabel: 'Computer Vision',
    description: 'Image analysis, object detection, medical imaging, and image enhancement workflows.',
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    description: 'Interface fundamentals and React-based frontend work.',
  },
  {
    id: 'backend',
    label: 'Backend Development',
    shortLabel: 'Backend',
    description: 'Server-side development and API work.',
  },
  {
    id: 'databases',
    label: 'Database Technologies',
    shortLabel: 'Databases',
    description: 'Relational and document data stores used in web applications.',
  },
  {
    id: 'tools',
    label: 'Tools & Development Environment',
    shortLabel: 'Tools',
    description: 'Development, verification, notebook, platform, and deployment workflows used across projects.',
  },
]

export const skills = [
  { name: 'C', icon: 'c', categories: ['programming'] },
  { name: 'C++', icon: 'cplusplus', categories: ['programming'] },
  { name: 'Java', icon: 'java', categories: ['programming'] },
  { name: 'Python', icon: 'python', categories: ['programming', 'ai-ml'] },
  { name: 'PHP', icon: 'php', categories: ['programming', 'backend'] },
  { name: 'JavaScript', icon: 'javascript', categories: ['programming', 'frontend'] },
  { name: 'Machine Learning', icon: 'cpu', categories: ['ai-ml'] },
  { name: 'Deep Learning', icon: 'layers', categories: ['ai-ml'] },
  { name: 'Model Training', icon: 'target', categories: ['ai-ml'] },
  { name: 'Model Fine-Tuning', icon: 'settings', categories: ['ai-ml'] },
  { name: 'Large Language Models (LLMs)', icon: 'message', categories: ['ai-ml'] },
  { name: 'Data Handling & Preprocessing', icon: 'filter', categories: ['ai-ml'] },
  { name: 'Computer Vision', icon: 'eye', categories: ['computer-vision'] },
  { name: 'Image Processing', icon: 'image', categories: ['computer-vision'] },
  { name: 'Medical Image Analysis', icon: 'heart', categories: ['computer-vision'] },
  { name: 'Image Enhancement', icon: 'aperture', categories: ['computer-vision'] },
  { name: 'Object Detection', icon: 'crosshair', categories: ['computer-vision'] },
  { name: 'Dataset Preparation', icon: 'package', categories: ['computer-vision'] },
  { name: 'Data Annotation', icon: 'edit', categories: ['computer-vision'] },
  { name: 'Data Augmentation', icon: 'repeat', categories: ['computer-vision'] },
  { name: 'HTML', icon: 'html5', categories: ['frontend'] },
  { name: 'CSS', icon: 'css', categories: ['frontend'] },
  { name: 'React.js', icon: 'react', categories: ['frontend'] },
  { name: 'Node.js', icon: 'nodedotjs', categories: ['backend'] },
  { name: 'REST APIs', icon: 'link', categories: ['backend'] },
  { name: 'SQL', icon: 'database', categories: ['databases'] },
  { name: 'MySQL', icon: 'mysql', categories: ['databases'] },
  { name: 'PostgreSQL', icon: 'postgresql', categories: ['databases'] },
  { name: 'MongoDB', icon: 'mongodb', categories: ['databases'] },
  { name: 'Software Testing', icon: 'check', categories: ['tools'] },
  { name: 'Application Testing', icon: 'monitor', categories: ['tools'] },
  { name: 'Functional Testing', icon: 'target', categories: ['tools'] },
  { name: 'Quality Assurance', icon: 'award', categories: ['tools'] },
  { name: 'Bug Identification', icon: 'alert', categories: ['tools'] },
  { name: 'Application Behaviour Verification', icon: 'activity', categories: ['tools'] },
  { name: 'User Experience Evaluation', icon: 'layout', categories: ['tools'] },
  { name: 'Git', icon: 'git', categories: ['tools'] },
  { name: 'GitHub', icon: 'github', categories: ['tools'] },
  { name: 'Visual Studio Code', icon: 'vscode', categories: ['tools'] },
  { name: 'Jupyter Notebook', icon: 'jupyter', categories: ['tools'] },
  { name: 'Google Colab', icon: 'googlecolab', categories: ['tools'] },
  { name: 'Kaggle', icon: 'kaggle', categories: ['tools'] },
  { name: 'XAMPP', icon: 'xampp', categories: ['tools'] },
  { name: 'Linux', icon: 'linux', categories: ['tools'] },
  { name: 'VPS & Server Hosting', icon: 'server', categories: ['tools'] },
  { name: 'Domain & SSL Configuration', icon: 'globe', categories: ['tools'] },
  { name: 'Deployment', icon: 'cloud', categories: ['tools'] },
  { name: 'Microsoft Word', icon: 'file', categories: ['tools'] },
  { name: 'Microsoft Excel', icon: 'grid', categories: ['tools'] },
  { name: 'Microsoft PowerPoint', icon: 'barchart', categories: ['tools'] },
  { name: 'Google Docs', icon: 'googledocs', categories: ['tools'] },
  { name: 'Google Sheets', icon: 'googlesheets', categories: ['tools'] },
  { name: 'Google Slides', icon: 'googleslides', categories: ['tools'] },
]

export const featuredAreas = [
  {
    id: 'software',
    category: 'programming',
    icon: 'code',
    title: 'Programming & Software Development',
    description: 'C, C++, Java, Python, PHP and JavaScript across applications and research prototypes.',
  },
  {
    id: 'ai-ml',
    category: 'ai-ml',
    icon: 'cpu',
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Model training, fine-tuning, and language-model workflows used in research and applied work.',
  },
  {
    id: 'vision',
    category: 'computer-vision',
    icon: 'eye',
    title: 'Computer Vision & Medical Image Analysis',
    description: 'Image processing, object detection, dataset preparation, and radiograph analysis.',
  },
  {
    id: 'web',
    category: 'backend',
    icon: 'server',
    title: 'Web & Backend Development',
    description: 'React interfaces, PHP and Node.js work, REST APIs, and SQL-backed data systems.',
  },
]

export const contact = {
  invitation: 'Open to graduate study, research collaboration and engineering opportunities.',
  email: 'ihsafy2k21@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ihsafy' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ihsafy' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=QoSXWP4AAAAJ&hl=en' },
    { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Iqbal-Safy' },
    { label: 'Phone', href: 'tel:+8801724612320' },
    { label: 'WhatsApp', href: 'https://wa.me/8801724612320' },
  ],
  cv: null,
}

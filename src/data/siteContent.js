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
    'I am a Computer Science graduate from East West University and currently work as a Software Engineer at Logic Software Limited. I build web applications and work with machine learning and computer vision. My research focus is medical image analysis, explainable AI, and large language models.',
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
    tech: ['Web Application', 'Traffic Records', 'Deployed on Vercel'],
    github: 'https://github.com/ihsafy/factory-traffic-management-system',
    live: 'https://factory-traffic-management-system-delta.vercel.app/',
    screenshot: '/assets/projects/ftms-live.jpg',
    screenshotAlt:
      'Factory Traffic Management System running in a browser — the live application interface',
    screenshotWidth: 1117,
    screenshotHeight: 838,
    featured: true,
  },
  {
    id: 'dental-thesis',
    title: 'Machine Learning Driven Detection of Dental Irregularities in Panoramic Radiographs',
    description: 'Undergraduate thesis in machine learning, computer vision, and medical imaging.',
    category: 'AI & ML',
    tech: ['Machine Learning', 'Computer Vision', 'Medical Imaging'],
  },
  {
    id: 'rora-luxe',
    title: 'RORA Luxe Marketplace',
    description:
      'An e-commerce marketplace platform built with PHP and SQL to manage products, users, and transactions.',
    category: 'Web',
    tech: ['PHP', 'SQL', 'Web App'],
    github: 'https://github.com/ihsafy/bespoke-e-commerce',
  },
  {
    id: 'book-seekers',
    title: 'Book Seekers',
    description:
      'A PHP-based online book discovery and management system built for browsing and cataloguing.',
    category: 'Web',
    tech: ['PHP', 'Web App'],
    github: 'https://github.com/ihsafy/book_seekers',
  },
  {
    id: 'ewu-food-hub',
    title: 'EWU Food Hub',
    description:
      'A campus food ordering and management application built to streamline university food service.',
    category: 'Web',
    tech: ['HTML/CSS', 'PHP', 'SQL'],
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
  degree: 'BSc in Computer Science & Engineering',
  institution: 'East West University',
  location: 'Dhaka, Bangladesh',
  years: '2022 – 2026',
  thesis:
    'Machine Learning Driven Detection of Dental Irregularities in Panoramic Radiographs',
}

export const skills = [
  {
    label: 'Languages',
    items: ['C', 'C++', 'Java', 'Python', 'PHP', 'JavaScript'],
  },
  {
    label: 'Machine Learning and Computer Vision',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Model Training',
      'Model Fine-Tuning',
      'Large Language Models (LLMs)',
      'Computer Vision',
      'Image Processing',
      'Medical Image Analysis',
      'Image Enhancement',
      'Object Detection',
      'Dataset Preparation',
      'Data Annotation',
      'Data Augmentation',
      'Data Handling & Preprocessing',
    ],
  },
  {
    label: 'Web and Backend',
    items: [
      'HTML',
      'CSS',
      'React.js',
      'Node.js',
      'REST APIs',
      'SQL',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
    ],
  },
  {
    label: 'Testing and Quality',
    items: [
      'Software Testing',
      'Application Testing',
      'Functional Testing',
      'Quality Assurance',
      'Bug Identification',
      'Application Behaviour Verification',
      'User Experience Evaluation',
    ],
  },
  {
    label: 'Tools and Platforms',
    items: [
      'GitHub',
      'Git',
      'Visual Studio Code',
      'Jupyter Notebook',
      'Google Colab',
      'Kaggle',
      'XAMPP',
      'Linux',
      'VPS & Server Hosting',
      'Domain & SSL Configuration',
      'Deployment',
      'Microsoft Word',
      'Microsoft Excel',
      'Microsoft PowerPoint',
      'Google Docs',
      'Google Sheets',
      'Google Slides',
    ],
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

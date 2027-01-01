export interface SkillGroup {
  category: string
  description: string
  items: string[]
}

export interface ProjectScreenshot {
  src: string
  alt: string
  caption: string
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  badge: string
  featured?: boolean
  attributionNote?: string
  problemSolved: string
  description: string
  keyFeatures: string[]
  techStack: string[]
  repoUrl: string
  demoUrl: string
  demoNote: string
  screenshots: ProjectScreenshot[]
}

export interface CertificateItem {
  id: string
  type: 'Certificate of Participation' | 'Certificate of Completion'
  title: string
  fullLabel: string
  category: 'Hackathon' | 'Workshop'
  organizer: string
  summary: string
}

export function withBase(path: string): string {
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path
  }
  const base = import.meta.env.BASE_URL || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  const cleanPath = path.startsWith('/') ? path.slice(1) : path
  return `${cleanBase}${cleanPath}`
}

export const portfolio = {
  monogram: 'KSA',
  name: 'Karthikeya S Arun',
  headline: 'B.Tech CSE Student | Web Developer',
  institution: 'Amrita Vishwa Vidyapeetham, Amritapuri',
  year: 'Second-year B.Tech Computer Science and Engineering',
  // To add a photo later, place it in /public (e.g. /public/profile.jpg)
  // and set photoUrl: '/profile.jpg'. Leave null to display the KSA monogram.
  photoUrl: null as string | null,
  photoAlt: 'Portrait of Karthikeya S Arun',
  heroSummary:
    'Second-year B.Tech Computer Science and Engineering student building full-stack web applications, REST APIs, relational database systems, and AI API integrations.',
  aboutParagraphs: [
    'Second-year B.Tech Computer Science and Engineering student at Amrita Vishwa Vidyapeetham, Amritapuri, with hands-on experience in web application development, REST APIs, database design and AI API integration through academic and hackathon projects.',
    'Interested in software development and continuously improving technical and problem-solving skills.',
  ],
  quickFacts: [
    { label: 'Program', value: 'B.Tech in Computer Science & Engineering' },
    { label: 'Institution', value: 'Amrita Vishwa Vidyapeetham, Amritapuri' },
    { label: 'Year', value: 'Second-year Undergraduate' },
    { label: 'Focus', value: 'Web Apps, REST APIs, DBMS & AI Integration' },
  ],
  resume: {
    // Drop your PDF at public/resume.pdf.
    // The "Download Resume" button stays hidden automatically until that file exists.
    path: withBase('resume.pdf'),
    downloadName: 'Karthikeya-S-Arun-Resume.pdf',
    label: 'Download Resume',
  },
  contact: {
    email: 'karthikeyasarun@gmail.com',
    githubUrl: 'https://github.com/karthikeyasa',
    githubHandle: 'github.com/karthikeyasa',
    linkedinUrl: 'https://www.linkedin.com/in/karthikeyasarun/',
    linkedinHandle: 'linkedin.com/in/karthikeyasarun',
  },
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact', href: '#contact' },
  ],
  skills: [
    {
      category: 'Languages',
      description: 'Core programming and query languages used in coursework and projects.',
      items: ['C', 'Java', 'Python', 'JavaScript', 'SQL'],
    },
    {
      category: 'Web',
      description: 'Semantic markup and responsive interface styling.',
      items: ['HTML5', 'CSS3'],
    },
    {
      category: 'Frameworks and APIs',
      description: 'Frontend UI development, backend REST services, and AI integration.',
      items: ['React', 'Node.js', 'Express', 'Gemini API'],
    },
    {
      category: 'Database',
      description: 'Relational schema design, constraints, views, and SQL migrations.',
      items: ['PostgreSQL'],
    },
    {
      category: 'Tools',
      description: 'Version control, development environment, and command-line workflow.',
      items: ['Git', 'GitHub', 'VS Code', 'Linux'],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: 'sahayak',
      title: 'Sahayak',
      subtitle: 'AI-Powered Government Benefit Finder',
      badge: 'Featured Project',
      featured: true,
      problemSolved:
        'Finding relevant government welfare schemes is difficult because eligibility rules, required documents, and portals are scattered across sources. Sahayak lets users describe their situation in plain language and guides them to potential matches, supporting documents, and official links. Results are informational potential matches, not final eligibility decisions.',
      description:
        'A multilingual, voice-friendly guided workflow (Assessment → Profile Summary → Potential Matches → Scheme Details → Document Checklist & PDF Summary) powered by an Express API, Gemini structured extraction, and a deterministic local fallback.',
      keyFeatures: [
        'English and Hindi UI switcher across the full discovery flow',
        'Natural-language intake with browser voice input (Web Speech API) and read-aloud results (SpeechSynthesis)',
        'Gemini API structured profile extraction with transient-error retries and a local rule-based fallback extractor',
        'Rule-based matcher against a curated JSON dataset of 5 All-India schemes with match levels, scores, reasons, and official source URLs',
        'Document readiness checklist and client-side application summary PDF download via jsPDF',
      ],
      techStack: ['React', 'Vite', 'Node.js', 'Express', 'Gemini API', 'Web Speech API', 'jsPDF'],
      repoUrl: 'https://github.com/karthikeyasa/sahayak',
      demoUrl: 'https://sahayak-vjgk.onrender.com',
      demoNote: 'Demo may take a minute to wake up.',
      screenshots: [
        {
          src: withBase('projects/sahayak/landing.png'),
          alt: 'Sahayak landing page showing the guided civic benefit discovery journey and English/Hindi language toggle',
          caption: 'Landing page & language switcher',
        },
        {
          src: withBase('projects/sahayak/assessment.png'),
          alt: 'Sahayak assessment screen with natural-language input and voice input button using sample data',
          caption: 'Natural-language & voice intake (sample data)',
        },
        {
          src: withBase('projects/sahayak/profile.png'),
          alt: 'Sahayak profile summary displaying structured details extracted from sample text',
          caption: 'Extracted profile summary (sample data)',
        },
        {
          src: withBase('projects/sahayak/results.png'),
          alt: 'Sahayak potential benefit matches screen with document checklist sidebar',
          caption: 'Potential scheme matches & document checklist',
        },
      ],
    },
    {
      id: 'school-management-system',
      title: 'School Management System',
      subtitle: 'Full-Stack Academic Administration App',
      badge: 'Team DBMS project',
      attributionNote:
        'Built as a team DBMS project (S3 B.Tech CSE, Amrita School of Computing, Amritapuri) with Ganga J and Harshita Sanka.',
      problemSolved:
        'Replaces fragmented academic record-keeping with one browser-based portal offering separate administrator and teacher workflows for students, classes, subjects, timetables, marks, attendance, announcements, and reports backed by PostgreSQL.',
      description:
        'A multi-page web portal backed by a Node.js/Express REST API and PostgreSQL database, emphasizing relational integrity, secure role-based access control, and safe schema migrations.',
      keyFeatures: [
        'Separate administrator and teacher dashboards with scoped API access and server-side role middleware',
        'bcryptjs password verification and 8-hour JWT sessions (server fails fast if JWT_SECRET is unset)',
        'Application-layer timetable clash detection rejecting overlapping class or teacher slots with HTTP 409',
        'Normalized PostgreSQL schema with primary/foreign keys, CHECK and composite UNIQUE constraints, and partial unique attendance indexes',
        'SQL views (student_details, student_reports over 5 core subjects), migration/rollback scripts, parameterized queries, and offline verification tests',
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL'],
      repoUrl: 'https://github.com/karthikeyasa/School-Managment-System',
      demoUrl: 'https://school-management-system-fc7v.onrender.com/',
      demoNote: 'Demo may take a minute to wake up.',
      screenshots: [
        {
          src: withBase('projects/school-mgmt/dashboard.png'),
          alt: 'School Management System administrator dashboard showing database statistics and core module links',
          caption: 'Administrator dashboard',
        },
        {
          src: withBase('projects/school-mgmt/reports.png'),
          alt: 'School Management System comprehensive academic reports view with individual student report tab',
          caption: 'Academic reports & grade cards',
        },
        {
          src: withBase('projects/school-mgmt/marks.png'),
          alt: 'School Management System marks entry interface for five core subjects',
          caption: 'Marks entry workflow',
        },
        {
          src: withBase('projects/school-mgmt/student_search.png'),
          alt: 'School Management System student directory search interface',
          caption: 'Student search & filtering',
        },
      ],
    },
  ] satisfies ProjectItem[],
  certificates: [
    {
      id: 'adobe-hackathon',
      type: 'Certificate of Participation',
      title: 'Adobe Hackathon',
      fullLabel: 'Certificate of Participation: Adobe Hackathon',
      category: 'Hackathon',
      organizer: 'Adobe',
      summary: 'Participated in the Adobe Hackathon, collaborating on problem solving and building under hackathon constraints.',
    },
    {
      id: 'nitrostack-hackathon',
      type: 'Certificate of Participation',
      title: 'NitroStack Hackathon',
      fullLabel: 'Certificate of Participation: NitroStack Hackathon',
      category: 'Hackathon',
      organizer: 'NitroStack',
      summary: 'Participated in the NitroStack Hackathon, applying full-stack web development and rapid prototyping skills.',
    },
    {
      id: 'decodep-hackday',
      type: 'Certificate of Participation',
      title: 'Decodep HackDay 1.0',
      fullLabel: 'Certificate of Participation: Decodep HackDay 1.0',
      category: 'Hackathon',
      organizer: 'Decodep',
      summary: 'Participated in Decodep HackDay 1.0, developing and presenting solutions in a time-boxed team environment.',
    },
    {
      id: 'bios-hardware-workshop',
      type: 'Certificate of Completion',
      title: 'BI0S Hardware Workshop',
      fullLabel: 'Certificate of Completion: BI0S Hardware Workshop',
      category: 'Workshop',
      organizer: 'bi0s',
      summary: 'Completed the hands-on BI0S Hardware Workshop exploring foundational hardware concepts and guided lab exercises.',
    },
    {
      id: 'bishop-jerome-iot-workshop',
      type: 'Certificate of Participation',
      title: 'Bishop Jerome Institute IoT Workshop',
      fullLabel: 'Certificate of Participation: Bishop Jerome Institute IoT Workshop',
      category: 'Workshop',
      organizer: 'Bishop Jerome Institute',
      summary: 'Participated in the Bishop Jerome Institute IoT Workshop covering connected device fundamentals and practical sessions.',
    },
  ] satisfies CertificateItem[],
} as const

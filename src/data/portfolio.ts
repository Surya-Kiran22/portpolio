import { Project, Experience, Certification, Education, Skill } from '../types'

export const personalInfo = {
  name: 'Venkata Surya Kiran Maddipudi',
  role: 'Full Stack Developer',
  email: 'venkataramaddipudi2005@gmail.com',
  phone: '+91 8919673278',
  linkedin: 'maddipudi-venkata-surya-kiran-2ba6842ba',
  github: 'Surya-Kiran22',
  location: 'India',
  summary: 'Aspiring Computer Science and Engineering student with strong skills in C, Java, Python, Data Structures and Algorithms, Web Development, and Database Management. Passionate about applying technical expertise in real-world projects through hands-on experience.',
  objective: 'Aspiring Computer Science and Engineering student with strong skills in C, Java, Python, Data Structures and Algorithms, Web Development, and Database Management. Passionate about applying technical expertise in real-world projects through hands-on experience.',
}

export const stats = {
  years: 2,
  projects: 3,
  technologies: 15,
  experience: 2,
}

export const skills: Skill[] = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'C', level: 85 },
      { name: 'Java', level: 80 },
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 85 },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'TailwindCSS', level: 80 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 75 },
      { name: 'RESTful APIs', level: 85 },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'MongoDB', level: 80 },
      { name: 'SQL', level: 75 },
    ],
  },
  {
    category: 'Cloud & AI',
    skills: [
      { name: 'Google Cloud', level: 70 },
      { name: 'AWS', level: 65 },
      { name: 'Generative AI', level: 70 },
    ],
  },
]

export const experiences: Experience[] = [
  {
    id: 1,
    title: 'Google Cloud Generative AI',
    company: 'SmartBridge (AICTE Collaboration)',
    location: 'Remote',
    period: 'May 2025 - July 2025',
    type: 'Internship',
    responsibilities: [
      'Gaining hands-on experience in Generative AI, prompt engineering, and Google Cloud AI services',
      'Developing AI-powered applications using Google Cloud technologies and industry best practices',
    ],
    techStack: ['Google Cloud', 'Generative AI', 'Prompt Engineering'],
  },
  {
    id: 2,
    title: 'Full Stack Developer Intern (MERN)',
    company: 'SmartBridge (AICTE Collaboration)',
    location: 'Virtual',
    period: 'May 2025 - July 2025',
    type: 'Internship',
    responsibilities: [
      'Completed a 2-month immersive internship developing full-stack web applications using the MERN stack',
      'Built responsive React.js interfaces and implemented backend services with Node.js, Express, and RESTful APIs',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'RESTful APIs'],
    certificateUrl: 'https://drive.google.com/file/d/1rCP8xCGJVfrq1iuBVgKxRGYERXuXoz_S/preview',
  },
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'AI-Based Head Gesture Controlled Robot Wheel Chair',
    description: 'Developing an AI-based head gesture-controlled robot car using computer vision for real-time gesture recognition, wireless navigation, and obstacle detection.',
    techStack: ['Python', 'Computer Vision', 'IoT', 'Bluetooth'],
    features: [
      'Real-time gesture recognition',
      'Wireless navigation',
      'Obstacle detection',
      'Bluetooth communication',
    ],
    category: 'IoT',
    github: 'https://github.com/Surya-Kiran22',
  },
  {
    id: 2,
    title: 'E-Book Library Application',
    description: 'Built a MERN-based e-book library application with user authentication, role-based access, and profile management.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'User authentication',
      'Role-based access',
      'Book browsing & search',
      'Cart & favorites',
      'Admin dashboard',
    ],
    category: 'Full Stack',
    github: 'https://github.com/Surya-Kiran22',
    driveUrl: 'https://github.com/Surya-Kiran22/ebookmern/blob/main/README.md',
  },
  {
    id: 3,
    title: 'Tickets Booking Application',
    description: 'Built a frontend ticket Booking Application with Best UI and mainly focused on the Train Search, Schedule Display, Ticket Booking Interface.',
    techStack: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Train search',
      'Schedule display',
      'Ticket booking interface',
      'Passenger details form',
      'Seat availability display',
      'Responsive design',
    ],
    category: 'Frontend',
    github: 'https://github.com/Surya-Kiran22',
  },
]

export const certifications: Certification[] = [
  {
    id: 1,
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: '2024',
    driveUrl: 'https://drive.google.com/file/d/1x4GRBabDZzlB_JwmDGxXPLMuBzWyyR97/preview',
  },
  {
    id: 2,
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    date: '2024',
  },
  {
    id: 3,
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy',
    date: '2024',
  },
  {
    id: 4,
    title: 'MERN: Advanced MERN Development',
    issuer: 'Infosys Springboard',
    date: '2024',
  },
]

export const education: Education[] = [
  {
    id: 1,
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Lakireddy Bali Reddy College of Engineering',
    period: '2023 - Present',
    score: 'CGPA: 8.48',
  },
  {
    id: 2,
    degree: 'Intermediate (MPC)',
    institution: 'Tirumala Junior College',
    period: '2021 - 2023',
    score: 'Percentage: 96.4%',
  },
  {
    id: 3,
    degree: 'Secondary Education',
    institution: 'Tirumala E.M High School',
    period: '2020 - 2021',
    score: 'Percentage: 100%',
  },
]

export const achievements = [
  {
    title: 'MERN Stack Hackathon - 2nd Place',
    description: 'Won Rs. 8,000/- in a MERN Stack Hackathon organized by LBRCE, collaborating in a team to design and develop a MERN full-stack Project (Foodie App)',
  },
  {
    title: 'MERN Stack Hackathon - 1st Place',
    description: 'Won Rs. 3,000/- in a MERN Stack Hackathon collaborating in a team to design and develop an online service for appointment booking',
  },
  {
    title: 'Central Coordinator',
    description: 'Served as Central Coordinator for Lakshya 2K24 and Lakshya 2K25',
  },
]

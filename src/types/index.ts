export interface Project {
  id: number
  title: string
  description: string
  techStack: string[]
  features: string[]
  category: string
  github?: string
  liveDemo?: string
  driveUrl?: string
  image?: string
}

export interface Experience {
  id: number
  title: string
  company: string
  location: string
  period: string
  type: string
  responsibilities: string[]
  techStack: string[]
  certificateUrl?: string
}

export interface Certification {
  id: number
  title: string
  issuer: string
  date: string
  credential?: string
  driveUrl?: string
}

export interface Education {
  id: number
  degree: string
  institution: string
  period: string
  score: string
  achievements?: string[]
}

export interface Skill {
  category: string
  skills: { name: string; level: number }[]
}

import React from 'react';
import { 
  Github, 
  Linkedin, 
  Code2, 
  Terminal, 
  Database, 
  Cloud, 
  Cpu, 
  Users, 
  Lightbulb, 
  Globe 
} from 'lucide-react';
import { Project, Skill, Certification, SocialLink } from './types';

export const RESUME_LINK = "https://drive.google.com/file/d/1kcZSaU4Q3WQU5sdwxTPo_oTUGKKLEDpK/view?usp=sharing"; // In a real app, this would be a real path

export const SKILLS: Skill[] = [
  // Soft Skills
  { name: "Problem Solving", category: 'soft', icon: <Lightbulb size={20} /> },
  { name: "Leadership", category: 'soft', icon: <Users size={20} /> },
  { name: "REST API Concepts", category: 'soft', icon: <Globe size={20} /> },
  
  // Languages
  { name: "HTML", category: 'language', icon: <Code2 size={20} /> },
  { name: "CSS", category: 'language', icon: <Code2 size={20} /> },
  { name: "JavaScript", category: 'language', icon: <Terminal size={20} /> },
  { name: "Java", category: 'language', icon: <Code2 size={20} /> },
  { name: "React.js", category: 'language', icon: <Code2 size={20} /> },
  { name: "TypeScript", category: 'language', icon: <Code2 size={20} /> },

  // Tools & Technologies
  { name: "Git & GitHub", category: 'tool', icon: <Github size={20} /> },
  { name: "Google Cloud (GCP)", category: 'tool', icon: <Cloud size={20} /> },
  { name: "AWS", category: 'tool', icon: <Cloud size={20} /> },
  { name: "VS Code", category: 'tool', icon: <Terminal size={20} /> },
];

export const PROJECTS: Project[] = [
  {
    id: "dro",
    title: "DRO - Dynamic Route Optimizer",
    description: "An advanced routing algorithm designed to optimize logistics and delivery paths in real-time. This application reduces travel time and fuel consumption by analyzing traffic patterns and distance metrics dynamically.",
    techStack: ["React", "Python", "Google Maps API"],
    link: "#", // Placeholder
    image: "images/img1.png"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "html",
    name: "HTML5 - The Language",
    organization: "Infosys Springboard",
    date: "Dec 2023",
  },
  {
    id: "mongo",
    name: "Introduction to MongoDB for Students",
    organization: "Mongo DB",
    date: "Jan 2024",
  },
  {
    id: "oracle1",
    name: "Oracle Certified Foundations Associate",
    organization: "Oracle University",
    date: "Sep 2025",
  },
  {
    id: "oracle2",
    name: "Oracle Certified Professional",
    organization: "Oracle University",
    date: "Sep 2025",
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/vikram-kumar-r",
    icon: <Linkedin size={24} />,
    label: "Professional Profile"
  },
  {
    platform: "GitHub",
    url: "https://github.com/vikramkumar-rmk",
    icon: <Github size={24} />,
    label: "Code Repositories"
  },
  // {
  //   platform: "HackerRank",
  //   url: "https://hackerrank.com",
  //   icon: <Code2 size={24} />,
  //   label: "Coding Challenges"
  // },
  // {
  //   platform: "GeeksforGeeks",
  //   url: "https://geeksforgeeks.org",
  //   icon: <Terminal size={24} />,
  //   label: "DSA Practice"
  // },
  {
    platform: "Skillrack",
    url: "http://www.skillrack.com/profile/438852/6cc2b307b51cf4d28a38e0da51f47becfed636fb",
    icon: <Cpu size={24} />,
    label: "Skill Assessment"
  }
];

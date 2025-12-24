import React from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  image?: string;
}

export interface Skill {
  name: string;
  category: 'soft' | 'language' | 'tool';
  icon?: React.ReactNode;
}

export interface Certification {
  id: string;
  name: string;
  organization: string;
  date: string;
  credentialUrl?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
  label: string;
}

export type Theme = 'dark' | 'light';
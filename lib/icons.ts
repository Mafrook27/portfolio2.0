// Icon registry: content JSON references icons by name so new entries
// never require a code change. Unknown names fall back to a generic icon.
import type { ComponentType } from 'react';
import { Code2, Github, Linkedin, PenTool } from 'lucide-react';
import { FaAws, FaWhatsapp } from 'react-icons/fa';
import {
  SiAngular,
  SiClaude,
  SiDigitalocean,
  SiDocker,
  SiFastapi,
  SiGithubactions,
  SiGoogle,
  SiGrafana,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

export type IconComponent = ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;

const registry: Record<string, IconComponent> = {
  // lucide
  Github,
  Linkedin,
  PenTool,
  // react-icons
  FaAws,
  FaWhatsapp,
  SiAngular,
  SiClaude,
  SiDigitalocean,
  SiDocker,
  SiFastapi,
  SiGithubactions,
  SiGoogle,
  SiGrafana,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
};

export function getIcon(name?: string): IconComponent {
  return (name && registry[name]) || Code2;
}

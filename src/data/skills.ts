export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'C', 'C++', 'TypeScript', 'SQL'],
  },
  {
    category: 'Databases & Persistence',
    items: ['Oracle DB', 'MySQL', 'PostgreSQL', 'SQLite', 'MyBatis', 'Schema Design'],
  },
  {
    category: 'Web & Backend',
    items: ['Spring Boot', 'FastAPI', 'Astro', 'React', 'JSP', 'REST APIs'],
  },
  {
    category: 'Infra & Linux',
    items: ['Debian Linux', 'Docker', 'Tailscale', 'Git', 'SVN', 'CI/CD'],
  },
];

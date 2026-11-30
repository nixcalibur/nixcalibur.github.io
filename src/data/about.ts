export type TextSegment = string | { label: string; href: string };

export interface RoleEntry {
  title: string;
  aside: string;
}

export interface QuickFact {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface TimelineMilestone {
  id: string;
  tier: 'challenge' | 'active' | 'goal';
  date: string;
  title: string;
  org: string;
  orgHref?: string;
  iconSrc?: string;
  bullets: Array<string | TextSegment[]>;
}

export const RESUME_URL = '/resume.pdf';

export const aboutProfile = {
  name: 'Nik Nizmal Naem',
  handle: 'sduphy',
  email: 'niknizmal@yahoo.com',
  resumeHref: RESUME_URL,
  avatarSrc: '/images/me.png',
  avatarAlt: 'Nik Nizmal Naem',
  lede: 'Junior Software Engineer & Sejong University CS graduate. By day I build and maintain enterprise Java/Spring web systems; off the clock I tinker with self-hosted Linux and local AI setups, build League of Legends pro-play ML analytics, and prototype game ideas. And I stream games sometimes!',
  roles: [
    {
      title: 'Head Specialist & Analyst in Remote Virtual Talent Management + Major Stock Shareholder',
      aside: '(I watch Vtubers & bought their merch)',
    },
    {
      title: 'Data Science & Analytics Professional Driving Insights in the Online Gaming Industry',
      aside: '(I watch League of Legends Pro Play)',
    },
  ] satisfies RoleEntry[],
  quote:
    "Strongest man vs A man with a Promise. Who Would Win?",
};

export const quickFacts: QuickFact[] = [
  { label: 'BASE', value: 'Kuala Lumpur' },
  { label: 'MAIN STACK', value: 'Java, Spring Boot, Python' },
  { label: 'FOCUS', value: 'Backend, Web, Systems' },
  { label: 'STATUS', value: 'Employed', highlight: true },
];

export const timelineMilestones: TimelineMilestone[] = [
  {
    id: 'sejong',
    tier: 'challenge',
    date: 'March 2022 - February 2026',
    title: 'Computer Science',
    org: 'Sejong University',
    iconSrc: '/images/sejong.png',
    bullets: [
      'Built projects with Python, Java, C++, databases, and web technologies.',
      'Studied AI, computer vision, cybersecurity, networks, data structures, and algorithms.',
      'Graduated with CGPA 3.76.',
    ],
  },
  {
    id: 'woongjin',
    tier: 'active',
    date: 'July 2026 - Present',
    title: 'Junior Software Engineer',
    org: 'Woongjin Asia',
    orgHref: 'https://www.woongjin.com',
    bullets: [
      [
        'Maintaining and developing new features for the ',
        { label: 'Woongjin ThinkBig', href: 'https://www.wjthinkbig.com' },
        ' official website and 올쌤 (Allssam) web platform.',
      ],
      'Working across backend and server-rendered web stacks with Java, Spring Boot, MyBatis, JSP, SQL, and Oracle DB.',
      'Collaborating across Git and SVN version-control workflows.',
    ],
  },
  {
    id: 'gamedev',
    tier: 'goal',
    date: 'Next',
    title: 'Developing a Game',
    org: 'Side Project',
    iconSrc: '/images/q.png',
    bullets: ['Exploring gameplay systems, Unity workflows, 3D assets, and prototypes.'],
  },
];

export const futureText = 'into the unknown future...';

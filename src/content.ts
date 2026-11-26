/**
 * All visible copy and asset paths live here.
 * Edit this file to update the portfolio — no other file contains page copy.
 */

type NavLink = { label: string; href: string }
type InfoItem = { title: string; body: string }
type Result = { value: string; label: string }
type Role = { role: string; company: string; dates: string }
type Position = { title: string; dates: string }
type SkillGroup = { title: string; items: string[] }

const base = import.meta.env.BASE_URL

export const content = {
  assets: {
    photo: `${base}photo.jpg`,
    resume: `${base}Gourav_Phakatkar_Resume.pdf`,
    resumeFilename: 'Gourav_Phakatkar_Resume.pdf',
  },

  nav: {
    name: 'Gourav Phakatkar',
    links: [
      { label: 'Results', href: '#results' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Contact', href: '#contact' },
    ] satisfies NavLink[],
    downloadLabel: 'Download résumé',
  },

  hero: {
    badge: 'Available immediately · Pune',
    name: 'Gourav Phakatkar',
    role: 'MIS Team Lead · B2B Data Operations',
    statement:
      'I lead teams that deliver B2B lead data on time, with 15+ years of experience across operations, reporting and team management.',
    emailButton: 'Email me',
    photoAlt: 'Portrait of Gourav Phakatkar',
  },

  results: [
    { value: '5,000+', label: 'leads handled per day' },
    { value: '95%+', label: 'on-time delivery' },
    { value: '3,000+', label: 'added leads per day through process improvement' },
    { value: '10+', label: 'team members led and trained' },
  ] satisfies Result[],

  help: {
    heading: 'How I can help your team',
    items: [
      {
        title: 'MIS reporting',
        body: 'Operational reports and documentation for management, using Excel pivot tables, lookups and Power BI.',
      },
      {
        title: 'Team leadership',
        body: 'Assigning shift tasks, training new joiners, resolving issues and keeping quality and service standards on track.',
      },
      {
        title: 'Lead data delivery',
        body: 'Contact discovery, database building, data cleaning, and preparing and uploading B2B lead files to client portals.',
      },
    ] satisfies InfoItem[],
  },

  achievements: {
    heading: "What I've achieved",
    items: [
      {
        title: 'Improved the lead process',
        body: "Streamlined and optimised the company's lead process, increasing output by 3,000+ leads per day.",
      },
      {
        title: 'Promoted to Team Leader',
        body: 'Moved from Sr. MIS Executive to Team Leader MIS at LeadsLogic Media in 16 months.',
      },
      {
        title: 'Delivered on time',
        body: 'Maintained 95%+ on-time delivery.',
      },
    ] satisfies InfoItem[],
  },

  experience: {
    heading: 'Experience',
    primary: {
      company: 'LeadsLogic Media, Hinjewadi, Pune',
      roles: [
        { title: 'Team Leader MIS', dates: 'Oct 2024 to Sep 2026' },
        { title: 'Sr. MIS Executive', dates: 'Jun 2023 to Sep 2024' },
      ] satisfies Position[],
      highlights: [
        'Led and trained a team of 10+.',
        'Handled 5,000+ leads per day with 95%+ on-time delivery.',
        'Prepared B2B lead delivery files and uploaded them to client portals.',
        'Optimised the lead process, adding 3,000+ leads per day.',
      ],
    },
    earlierHeading: 'Earlier roles',
    earlierRoles: [
      { role: 'MIS Mentor', company: 'Flexisales Marketing', dates: 'Dec 2021 – May 2022' },
      { role: 'MIS Executive', company: 'Only B2B ITES', dates: 'Aug 2020 – Dec 2021' },
      { role: 'Operations Coordinator', company: 'Zelite Solutions', dates: 'Oct 2019 – Jul 2020' },
      { role: 'MIS Executive', company: 'Vsynergize Outsourcing', dates: 'Oct 2018 – Jun 2019' },
      { role: 'Team Leader', company: 'Obnixe', dates: 'Feb 2018 – Jun 2018' },
    ] satisfies Role[],
    toggleLabel: 'Show earlier roles',
    hiddenRoles: [
      { role: 'Owner', company: 'Infinity Multi Services', dates: 'Jan 2017 – Nov 2017' },
      { role: 'Assistant Team Leader', company: 'iSN Global Solutions', dates: 'Apr 2016 – Jan 2017' },
      { role: 'Sr. Coordinator Operations', company: 'iSN Global Solutions', dates: 'May 2015 – Mar 2016' },
      { role: 'Operations Coordinator', company: 'iSN Global Solutions', dates: 'Jul 2013 – Apr 2015' },
      { role: 'Research Analyst', company: 'iSN Global Solutions', dates: 'Mar 2013 – Jun 2013' },
      { role: 'Operations Coordinator', company: 'iSN Global Solutions', dates: 'Nov 2010 – Mar 2012' },
      { role: 'Customer Support Associate', company: 'iSN Global Solutions', dates: 'Mar 2008 – Oct 2010' },
    ] satisfies Role[],
  },

  skills: {
    heading: 'Skills and tools',
    groups: [
      {
        title: 'Reporting',
        items: [
          'Excel (Pivot Tables, VLOOKUP, XLOOKUP, conditional formatting, macros)',
          'Power BI',
          'Word',
          'PowerPoint',
          'Mail Merge',
        ],
      },
      {
        title: 'Data and leads',
        items: [
          'LinkedIn Sales Navigator',
          'ZoomInfo',
          'CRMs',
          'client portals',
          'contact discovery',
          'data cleaning',
          'database management',
        ],
      },
      {
        title: 'Leadership',
        items: [
          'Team management',
          'training',
          'production planning',
          'quality compliance',
          'client email communication',
        ],
      },
      {
        title: 'Productivity',
        items: ['AI tools'],
      },
    ] satisfies SkillGroup[],
  },

  education: {
    heading: 'Education',
    items: [
      {
        title: 'B.Com',
        detail: 'Savitribai Phule Pune University',
        dates: '2022–2026 (pursuing)',
      },
      {
        title: 'HSC',
        detail: 'Maharashtra State Board',
      },
    ],
  },

  languages: {
    heading: 'Languages',
    items: ['English', 'Hindi', 'Marathi'],
  },

  contact: {
    heading: 'Hiring for MIS in Pune?',
    text: "I'm available to join immediately. Email me with the role and I'll get back to you.",
    email: 'gourav.phakatkar555@gmail.com',
    linkedin: 'https://in.linkedin.com/in/gourav-phakatkar-49145437',
    emailLabel: 'Email',
    linkedinLabel: 'LinkedIn',
  },

  footer: 'Gourav Phakatkar · Pune, India · © 2026',
}

export const profile = {
  name: 'Prathyusha Ande',
  location: 'Hyderabad, India',
  email: 'prathyushaande01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prathyushaande',
  github: 'https://github.com/Prathyusha015',
  headline: 'Frontend-focused Full Stack Developer',
  introduction: 'I build clear, dependable product experiences for the web and mobile — from thoughtful React interfaces to the APIs and data flows behind them.',
  summary: 'With 2+ years of experience, I work primarily across React and Next.js, building role-based dashboards, operational workflows, and data-heavy admin tools. I also build hybrid Android and iOS apps from a shared React codebase, including offline-first experiences that sync when connectivity returns. My backend experience with NestJS and MongoDB helps me carry a feature from the interface through to the data layer.',
  skills: [
    { title: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript', 'React Query', 'Progressive Web Apps'] },
    { title: 'Mobile & offline', items: ['Capacitor', 'Android & iOS', 'SQLite', 'Data synchronization', 'Firebase Cloud Messaging'] },
    { title: 'Backend & data', items: ['NestJS', 'Node.js', 'REST APIs', 'MongoDB', 'PostgreSQL'] },
    { title: 'Tools & workflow', items: ['Git', 'Git with GitLab and Bitbucket', 'Claude Code', 'AI-assisted development'] },
  ],
  experience: [
    {
      company: 'Moai Consulting LLP', role: 'Software Developer', date: 'September 2024 — Present', location: 'Hyderabad, India',
      points: [
        'Building Seronix, a building management platform with modules for organizations, properties, assets, vendors, visitors, gate passes, and visitor passes.',
        'Implementing visitor registration with vehicle details and check-in/check-out tracking to replace paper registers with searchable, real-time records.',
        'Developing an offline-first Android and iOS app with Capacitor and a shared React codebase, SQLite storage, data synchronization, and Firebase push notifications.',
        'Working across NestJS REST APIs, authentication, role-based access, MongoDB queries, and synchronization endpoints.',
        'Built NestJS and MongoDB backend services for Rydyt, a rider management admin platform.',
        'Building React interfaces and backend REST APIs for Canary Systems, an enterprise procurement platform.',
      ], stack: ['React', 'Next.js', 'Capacitor', 'SQLite', 'NestJS', 'MongoDB', 'Firebase Cloud Messaging'],
    },
    {
      company: 'SmartGig Technologies Private Limited', role: 'Frontend Developer', date: 'March 2024 — September 2024', location: 'Hyderabad, India',
      points: [
        'Contributed to Perch, an HR platform covering employee check-in/check-out and leave management.',
        'Supported frontend development for Talent Sprint, an edtech platform.',
        'Built reliable web application experiences using centralized state management, error handling, and efficient REST API data fetching.',
      ], stack: ['Frontend development', 'Centralized state management', 'REST APIs'],
    },
  ],
  projects: [
    { name: 'Seronix', type: 'Building management · Web & mobile', number: '01', description: 'A building management platform spanning organizations, properties, assets, vendors, and visitor operations. Includes digital visitor records and an offline-first companion app.', contribution: 'Developing product workflows across the React and Next.js interface, Capacitor mobile app, and NestJS APIs.', tags: ['React', 'Next.js', 'Capacitor', 'SQLite', 'NestJS', 'MongoDB'], featured: true },
    { name: 'Canary Systems', type: 'Enterprise procurement', number: '02', description: 'An enterprise procurement platform supporting business purchasing workflows.', contribution: 'Building React interfaces and backend REST APIs through to database integration.', tags: ['React', 'REST APIs', 'Backend'], featured: false },
    { name: 'Rydyt', type: 'Rider management', number: '03', description: 'An administrative platform for rider records, status tracking, and day-to-day operations.', contribution: 'Built backend services using NestJS and MongoDB.', tags: ['NestJS', 'MongoDB'], featured: false },
    { name: 'Perch', type: 'Human resources', number: '04', description: 'An HR platform covering employee attendance and leave management.', contribution: 'Contributed to frontend development.', tags: ['Frontend'], featured: false },
    { name: 'Talent Sprint', type: 'Education technology', number: '05', description: 'An edtech platform supported by a dependable web application experience.', contribution: 'Supported frontend development, REST API data fetching, centralized state, and error handling.', tags: ['Frontend', 'REST APIs'], featured: false },
  ],
  education: [
    { school: "St. Martin's Engineering College", credential: 'Bachelor of Technology — Computer Science', date: '2019 — 2023' },
    { school: 'Sri Chaitanya Junior College', credential: 'Intermediate — MPC', date: '2017 — 2019' },
    { school: 'Sri Chaitanya Techno School', credential: 'High School — SSC', date: 'May 2017' },
  ],
  certifications: ['Git with GitLab and Bitbucket', 'Connecting to a MongoDB Database', 'Getting Started with MongoDB Atlas', 'Google Prompting Essentials', 'MongoDB and the Document Model'],
}

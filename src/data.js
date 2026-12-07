// ---- Edit your links here. Leave '' to show "Link coming soon". ----
export const EMAIL = 'yagnaakv99@gmail.com';
export const LINKS = { linkedin: 'https://www.linkedin.com/in/yagna-vyas-a3a594331/', github: 'https://github.com/Yagya443', leetcode: 'https://leetcode.com/u/yagya_/', certs: 'https://drive.google.com/drive/u/0/folders/1iW-8VGQ6bdh2XO99xBngP81qdL4aaDUh', moreProjects: '' };

export const ROLES = ['full-stack MERN apps', 'AI-powered products', 'clean REST APIs', 'habits that stick'];
export const SECTIONS = ['about', 'skills', 'projects', 'design', 'journey', 'contact'];
export const RING_SECTIONS = ['about', 'skills', 'projects', 'journey', 'contact'];

export const MANIFESTO = 'I build things people come back to. Small habits, clear data, and a little delight in every click. This page is built the same way.';

export const SKILLS = {
  Languages: ['Java', 'Python', 'JavaScript'],
  Frontend: ['React', 'Redux Toolkit', 'TanStack Query', 'Tailwind CSS', 'GSAP', 'Axios', 'Figma'],
  Backend: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'JWT Auth'],
  Data: ['MongoDB', 'MySQL', 'DBMS'],
  CS: ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'Computer Networks', 'System Design'],
  Tools: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render'],
};

export const PROJECTS = [
  {
    n: 'HabitGrid', live: '', repo: '',
    c: 'linear-gradient(135deg,#ff5c8a,#7a3cff)',
    s: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Gemini API', 'Charts'],
    b: [
      'Full-stack habit tracker: create, search, filter, edit and archive habits with daily check-ins and a progress ring.',
      'Gemini API suggests habits, writes a weekly report from the last 7 days and sends motivational nudges when a streak pauses.',
      'Analytics dashboards: completions by day, streak vs best streak, by category, plus a 14-day trend.',
      'JWT auth and REST APIs calculate streaks and completion rates per user.',
    ],
    cs: [
      ['Problem', 'Most habit apps give you a checklist but do not show whether you are really staying consistent.'],
      ['How it works', 'Daily check-ins feed streak and completion numbers that are calculated by the API for each user. Gemini turns the last 7 days into a weekly report and personal nudges.'],
      ['Why this design', 'Keeping the streak maths on the server means every device shows the same numbers, and JWT keeps each user’s data separate.'],
      ['Next step', 'Reminders and a shareable streak card.'],
    ],
  },
  {
    n: 'WixTravel', live: '', repo: '',
    c: 'linear-gradient(135deg,#00b3c6,#3a5bff)',
    s: ['React', 'TanStack Query', 'Express', 'MongoDB', 'JWT', 'Gemini API', 'Recharts'],
    b: [
      'AI travel planner that turns preferences into destination picks, budget audits and day-by-day itineraries.',
      'User-scoped trip APIs: create, view, delete and mark complete, behind JWT-protected routes.',
      'Structured AI JSON becomes a live itinerary timeline and a Recharts audit dashboard.',
    ],
    cs: [
      ['Problem', 'Planning a trip means juggling destinations, budget and daily plans in different places.'],
      ['How it works', 'Gemini returns structured JSON. The app turns it into an itinerary timeline and a Recharts budget audit, and saves trips per user behind JWT-protected routes.'],
      ['Why this design', 'Asking the AI for structured output instead of free text lets the interface render it reliably, and TanStack Query handles server state and caching.'],
      ['Next step', 'Trip sharing and offline access.'],
    ],
  },
  {
    n: 'SpendIQ', live: '', repo: '',
    c: 'linear-gradient(135deg,#ff9f1c,#e4324f)',
    s: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Recharts'],
    b: [
      'Income and expense manager: add, edit, delete and browse your full transaction history.',
      'Interactive Recharts dashboards for income vs expense and spending by category.',
      'JWT authentication and authorization so every user sees only their own data.',
    ],
    cs: [
      ['Problem', 'It is easy to lose track of where your money goes.'],
      ['How it works', 'Add, edit and delete transactions, then read income vs expense totals and spending by category on Recharts dashboards.'],
      ['Why this design', 'JWT authentication and authorization mean every request is tied to the logged-in user, so people only ever see their own data.'],
      ['Next step', 'Monthly budgets and spending alerts.'],
    ],
  },
];

export const PATHS = {
  Recruiter: {
    t: 'In 30 seconds',
    li: ['9.45 CGPI, second-year Computer Engineering at TCET', 'Three full-stack apps with login, APIs and dashboards', 'Secretary at EWT and a contributor to a coding club'],
    btn: [['See projects', 'projects'], ['Read my journey', 'journey'], ['Contact me', 'contact']],
  },
  Developer: {
    t: 'Under the hood',
    li: ['Try the request-flow demo: JWT, Express, MongoDB and caching', 'Read a case study on each project', 'Open the quick menu with Ctrl/Cmd + K'],
    btn: [['System design', 'design'], ['Projects', 'projects']],
  },
  'Founder or client': {
    t: 'What I can build for you',
    li: ['AI features with the Gemini API, such as plans, reports and nudges', 'Dashboards and analytics with clear charts', 'Secure user accounts and REST APIs'],
    btn: [['See what I built', 'projects'], ['Ask me anything', 'chat'], ['Get in touch', 'contact']],
  },
};

export const FLOW = [
  [0, '1. The browser (React) sends GET /trips with a JWT in the request header.'],
  [1, '2. Express checks the JWT signature. Auth is stateless: the server stores no session.'],
  [2, '3. MongoDB returns only this user’s documents, so users can never see each other’s data.'],
  [0, '4. The response is cached by TanStack Query. Send again to see a cache hit.'],
];
export const CACHE_HIT = 'Cache hit: TanStack Query already has this data, so it answers instantly. No network call, and the server and database do less work.';

export const CONCEPTS = [
  ['Static hosting and CDN', 'This page is one static bundle and its fonts come from a CDN. There is no server to crash, and it scales to any number of visitors.', 'Used in: how this page is delivered'],
  ['Event-driven design', 'Nothing polls. Code reacts to events such as pointer moves, key presses and scrolling.', 'Used in: pixel name, cursor glow, quick menu', 'Open the menu', 'palette'],
  ['Observer pattern', 'IntersectionObserver tells the page when a section enters view, instead of checking on every scroll.', 'Used in: streak ring, reveal animations, counters', 'Show the ring', 'shelf'],
  ['State machine', 'The game is always in one state (ready, playing, game over) and each state allows only certain actions.', 'Used in: Streak Catcher', 'Play', 'game'],
  ['Render loop', 'Particles and the game redraw in step with the screen refresh using requestAnimationFrame, and the game loop stops when you close it.', 'Used in: pixel name, game'],
  ['Request routing', 'Ask Yagna routes each question to a handler by pattern, like an API router, with a fallback route for unknown input.', 'Used in: Ask me anything', 'Ask a question', 'chat'],
  ['Client-side persistence', 'Your best game score and badges are saved in the browser, so they survive a refresh and need no backend.', 'Used in: Streak Catcher, badges', 'Beat your best', 'game'],
  ['Fault tolerance', 'Storage calls are wrapped in try/catch so a blocked browser feature never breaks the page. Reduced-motion users get a calm version.', 'Used in: score saving, animations'],
];

export const JOURNEY = [
  ['06/2025 – 05/2026', 'Working Committee, Research Team', 'TCET Shastra’s Coding Club. Created DSA problems and solutions for club activities.'],
  ['07/2025 – 08/2025', 'Secretary, EWT TCET', 'Oversaw creative campaigns for underprivileged students in Mumbai, kept activities disciplined and handled interruptions smoothly.'],
  ['09/2024 – 06/2025', 'Working Committee, Creative Team', 'Green Club, TCET. Helped organise events promoting eco-friendly habits on campus.'],
];

export const QA = [
  [/hello|\bhi\b|hey/, 'Hi! I can tell you about my projects, skills, education or campus roles. What would you like to know?'],
  [/habit/, 'HabitGrid is a full-stack habit tracker with daily check-ins, streak analytics and a Gemini-powered weekly report and motivational nudges. Built with React, Node, Express, MongoDB and JWT.'],
  [/wix|travel|trip/, 'WixTravel is an AI travel planner. It turns your preferences into destinations, budget audits and day-by-day itineraries using the Gemini API, with trips saved per user.'],
  [/spend|expense|money|income/, 'SpendIQ is an income and expense manager with Recharts dashboards. JWT auth means each user only sees their own data.'],
  [/project|built|build|work/, 'I have shipped three full-stack apps: HabitGrid (habit tracking with AI), WixTravel (AI trip planning) and SpendIQ (expense tracking). Ask about any of them by name.'],
  [/skill|tech|stack|language|tool|react|node|mongo/, 'Languages: Java, Python, JavaScript. Stack: MERN, TanStack Query, Redux Toolkit, Socket.IO, GSAP, Tailwind, MySQL. Tools: Git, Postman, Figma, Vercel, Render. I also know DSA, OOP, DBMS, OS and networks.'],
  [/educat|college|cgpi|gpa|study|degree|grade|marks/, 'I am doing BE Computer Engineering at Thakur College of Engineering, Mumbai (2024-2028), with a 9.45 CGPI till Sem IV.'],
  [/lead|club|secretary|ewt|green|research|role|position|volunt/, 'I work with the Research Team of TCET Shastra Coding Club (DSA problems), was Secretary at EWT TCET running campaigns for underprivileged students, and served on the Green Club creative team.'],
  [/where|locat|live|mumbai|city/, 'I am based in Kandivali East, Mumbai.'],
  [/contact|email|hire|reach|intern|job|opportun|available/, 'I am open to internships and projects. Email me at ' + EMAIL + ' and I will reply quickly.'],
  [/game|fun|play|hobby/, 'I like building things that feel playful. Try the Play button in the top bar and see if you can beat a 20 streak.'],
];
export const QA_FALLBACK = 'Good question, but I do not have a ready answer for that. Try asking about my projects, skills, education or leadership, or email me at ' + EMAIL + '.';
export const CHAT_CHIPS = ['What have you built?', 'Tech stack?', 'Education', 'Leadership', 'Can I hire you?'];

export const BADGES = [
  ['explorer', 'Explorer', 'Visit all 5 main sections'],
  ['gamer', 'Player One', 'Open Streak Catcher'],
  ['ace', 'Streak Ace', 'Score 10 or more in Streak Catcher'],
  ['chatter', 'Chatterbox', 'Ask Yagna a question'],
  ['hacker', 'Terminal Native', 'Run a command in the terminal'],
  ['cache', 'Cache Hit', 'Send the system design request twice'],
  ['path', 'Pathfinder', 'Pick a visitor type'],
  ['shortcut', 'Power User', 'Open the quick menu'],
  ['patient', 'Stayed a while', 'Spend 1 minute on the page'],
  ['devoted', 'Deep diver', 'Spend 3 minutes on the page'],
];

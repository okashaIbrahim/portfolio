// All page content lives here. Every figure must match docs/numbers.md.

// A button or icon shows only when its value is filled in.
export const PROFILE = {
  linkedin: 'https://www.linkedin.com/in/okasha-ibrahim-346342284',
  github: 'https://github.com/okashaIbrahim',
  facebook: 'https://www.facebook.com/share/1EDuXkfx52/',
  email: 'okashaebrahim@gmail.com',
  cv: '', // to show the button: put cv.pdf in public/ and write 'cv.pdf' here
  whatsapp: '201156047822', // country code first, no + or leading 0
};

export const ROLES = ['QA Engineer', 'AI and LLM Tester', 'API Tester', 'Exploratory Tester'];

export const NAV = [
  ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'],
  ['certs', 'Certifications'], ['skills', 'Skills'], ['services', 'Services'],
];

export const STATS = [
  { value: 673, label: 'defects reported across 5 projects' },
  { value: 159, label: 'user stories tested, plus 10 features' },
  { value: 2, label: 'junior testers mentored, one new to the field' },
  { value: 2024, label: 'in QA since', plain: true },
];

export const JOBS = [
  {
    company: 'Algorithm', role: 'QA Engineer', when: 'Mar 2026 to present', now: true,
    points: [
      'Tested five products: an AI tax assistant, an AI face analysis app, a pharmacy system, a subscription platform and a consultation booking platform.',
      'Reported 673 defects and tested 159 user stories plus 10 features, tracked in Azure DevOps and Jira.',
      'Built AI test sets: 30 questions run in two session modes, and faces generated with known traits.',
      'Took over a delivered pharmacy system and worked with the client and the developer on fixes. The client moved to it from the old system.',
      'Supported junior testers: shared out tasks, reviewed test case execution, ran daily stand-ups and gave training on API testing and tools.',
      'Reviewed user stories and Figma designs before development, and ran early API, smoke and regression testing.',
    ],
  },
  {
    company: 'Apex for IT Solutions', role: 'QA Engineer', when: 'Jan 2025 to Feb 2026',
    points: [
      'Manual and API testing with Postman, using logs and Telescope to investigate defects.',
      'Designed and maintained critical test cases for core system functions.',
      'Wrote user stories and acceptance criteria, and joined system analysis and time estimation.',
    ],
  },
  {
    company: 'Computer Engine', role: 'Software Testing Engineer', when: 'Oct 2024 to Dec 2024',
    points: [
      'Designed and ran mobile test cases, with regression and confirmation testing in Agile sprints.',
      'Tested APIs with Swagger and Postman, reported bugs and worked with developers on fixes.',
    ],
  },
  {
    company: 'Semi Corner', role: 'Part-time Software Test Instructor', when: 'Sep 2024 to Jan 2025',
    points: ['Gave practical training in software testing, created mini-projects and reviewed student work.'],
  },
];

export const CERTS = [
  { title: 'ISTQB Certified Tester, Foundation Level (CTFL)', when: 'Feb 2025', text: 'Software testing fundamentals.' },
  { title: 'ISTQB Certified Tester, GenAI', when: 'Feb 2026', text: 'Testing with and of generative AI.' },
  { title: 'Performance Testing with JMeter', when: 'Testing Station · Jul 2024', text: 'Applied in the load testing practice project.' },
  { title: 'Practical Software Testing', when: 'Semi Corner · May 2024', text: 'Hands-on software testing course.' },
  { title: 'B.Sc. in Civil Engineering', when: 'Helwan University · May 2022', text: 'University degree.' },
];

export const SKILLS = [
  ...['Manual testing', 'Exploratory testing', 'Bug reporting', 'API testing', 'Postman', 'Swagger',
    'AI and LLM testing', 'Azure DevOps', 'Jira', 'ClickUp', 'Figma review', 'Agile and Scrum'].map((name) => ({ name, level: 'work' })),
  { name: 'JMeter', level: 'prac' },
  { name: 'Selenium, Java, TestNG, Cucumber', level: 'prac' },
  { name: 'Playwright', level: 'learn' },
];

export const SERVICES = [
  ['Web and mobile testing', 'Test execution, regression and fix verification for web and mobile products, with every defect reported with clear steps.'],
  ['AI product testing', 'Question sets with known answers, behavior across long and short sessions, out-of-scope questions and token consumption.'],
  ['Exploratory testing', 'Testing a system that has no specification or documentation, for example a handed-over product.'],
  ['API testing', 'Checking requests and responses with Postman and Swagger.'],
  ['Mentoring junior testers', 'Guiding new testers on test design and bug reports.'],
];

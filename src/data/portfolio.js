// ---------------------------------------------------------------------------
// Single source of truth for the whole portfolio.
// Edit this file to update content — no backend required.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Kudurupaka Upender',
  shortName: 'Upender',
  title: 'Backend & Full-Stack Engineer',
  tagline: 'Node.js · TypeScript · SaaS · Production AI Integration',
  location: 'Hyderabad, Telangana, India',
  email: 'kudurupakaupender157@gmail.com',
  phone: '+91 7075306405',
  yearsExperience: '4 years 6 months',
  summary:
    'I build reliable Node.js APIs, multi-tenant SaaS, payment integrations and real-time workflows. My focus is backend performance, secure data access and practical AI integration. Open to backend, full-stack and AI application engineering roles.',
  socials: {
    linkedin: 'https://www.linkedin.com/in/upenderk6955/',
    github: 'https://github.com/Upender5',
    npm: 'https://www.npmjs.com/~upender_k',
    email: 'mailto:kudurupakaupender157@gmail.com',
  },
};

// Highlighted core skills get a colored tech icon (see SkillsShowcase).
export const coreSkills = [
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'MySQL',
  'Redis',
  'BullMQ',
  'AWS',
  'Docker',
  'MongoDB',
  'React.js',
  'TypeScript',
  'Socket.IO',
  'MQTT',
];

export const skills = [
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Koa.js', 'REST APIs'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'MS SQL'],
  },
  {
    category: 'Caching / Messaging',
    items: ['Redis', 'BullMQ', 'Redis Pub/Sub', 'MQTT'],
  },
  {
    category: 'Frontend',
    items: ['React', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Cloud / DevOps',
    items: ['AWS', 'Docker', 'PM2', 'GitHub Actions', 'CI/CD'],
  },
  {
    category: 'Security',
    items: ['JWT', 'OAuth2', 'RBAC', 'HMAC-SHA256'],
  },
  { category: 'Freelance development', items: ['Java', 'Spring Boot', 'React'] },
  { category: 'AI integration', items: ['Claude API', 'Custom agents', 'Ollama experiments'] },
  { category: 'Currently learning', items: ['Next.js (foundational)', 'GraphQL (foundational)', 'LLM evaluation'] },
  {
    category: 'Architecture',
    items: ['Microservices', 'Event-driven', 'Multi-tenant SaaS'],
  },
];

export const experience = [
  {
    role: 'Software Developer',
    company: 'InfozIT Solutions (Kapil Knowledge Hub)',
    period: 'Dec 2024 – Jun 2026',
    location: 'Hyderabad',
    highlights: [
      'Promoted to Senior Software Developer on 26 Dec 2025.',
      'Automated database-per-tenant provisioning and migrations; implemented authentication, RBAC and subscription-based access.',
      'Reduced API response time from approximately 500 ms to under 200 ms with Redis caching; built real-time Socket.IO notifications.',
      'Built Razorpay webhooks with HMAC verification and Redis idempotency guards, plus eSSL biometric synchronization.',
      'Developed BullMQ background jobs with retries and dead-letter handling; deployed with Docker, PM2 and GitHub Actions.',
      'Integrated Claude and a custom agent for structured admin-only HR reports, anonymizing sensitive employee data.',
    ],
  },
  {
    role: 'Associate Backend Developer',
    company: 'iBridge Digital',
    period: 'Aug 2023 – Sep 2024',
    location: 'Hyderabad',
    highlights: [
      'Rebuilt MediaWall digital signage SaaS using Node.js, React and MongoDB; developed 15+ REST APIs.',
      'Integrated YouTube and Facebook APIs using OAuth 2.0 to support 100+ screens; optimized MongoDB indexes and aggregation pipelines.',
      'Implemented real-time device/dashboard synchronization with Socket.IO and Redis Pub/Sub, Razorpay subscription billing and BullMQ retries.',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Rubus Digital Pvt. Ltd. (transferred following Envision demerger)',
    period: 'Apr 2023 – Jun 2023',
    location: 'Hyderabad',
    highlights: [
      'Developed multilingual content services with bulk insertion and keyword management.',
      'Built a schema-aware Node.js/PostgreSQL query builder for joins, filters and groupings.',
      'Wrote Jest tests and regression reports for API endpoints.',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Envision Enterprise Solutions Pvt. Ltd.',
    period: 'Dec 2021 – Mar 2023',
    location: 'Hyderabad',
    highlights: [
      'Developed Node.js/Koa REST APIs, ETL utilities and PostgreSQL middleware.',
      'Built QR-based vehicle entry/exit tracking for IWAI with Electron.js and QR scanners.',
      'Integrated MQTT and Redis Pub/Sub for near-real-time gate synchronization; wrote Jest and Postman tests and supported CI/CD.',
    ],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Envision Enterprise Solutions Pvt. Ltd.',
    period: 'Oct 2021 – Dec 2021',
    location: 'Hyderabad',
    highlights: ['Completed backend development internship before transitioning into full-time employment.'],
  },
];

export const freelanceExperience = {
  role: 'Freelance Full-Stack Developer',
  project: 'Digital Classroom',
  period: 'Project-based freelance work',
  stack: ['Java', 'Spring Boot', 'React.js'],
  highlights: [
    'Built a school web application using a Java/Spring Boot backend and React.js frontend.',
    'Implemented role-specific dashboards, class management, assignments, submissions and attendance workflows.',
    'Delivered backend and frontend functionality for classroom management.'
  ],
};

export const education = [
  {
    degree: 'B.Tech – Computer Science & Engineering',
    institute: 'Marri Laxman Reddy Institute of Technology and Management',
    period: '2015 – 2018',
  },
  {
    degree: 'Diploma – Computer Engineering',
    institute: 'T.R.R College of Technology',
    period: '2011 – 2014',
  },
];

// ---------------------------------------------------------------------------
// Skeletographia — interactive engineering graph data.
// Each node: id, label, sub, parent (for tree rendering), group
// ---------------------------------------------------------------------------

export const skeletographia = {
  root: 'UPENDER',
  nodes: [
    { id: 'upender', label: 'UPENDER', sub: 'Backend Engineer', parent: null, group: 'root' },
    { id: 'engineering', label: 'ENGINEERING', sub: '4 years 6 months', parent: 'upender', group: 'level1' },
    { id: 'backend', label: 'BACKEND', sub: 'Node.js · Express', parent: 'engineering', group: 'branch' },
    { id: 'data', label: 'DATA', sub: 'MySQL · PostgreSQL · MongoDB', parent: 'engineering', group: 'branch' },
    { id: 'cloud', label: 'CLOUD', sub: 'AWS · Docker · CI/CD', parent: 'engineering', group: 'branch' },
    // Backend leaf nodes
    { id: 'nodejs', label: 'Node.js', sub: 'Runtime', parent: 'backend', group: 'leaf' },
    { id: 'express', label: 'Express', sub: 'HTTP framework', parent: 'backend', group: 'leaf' },
    { id: 'rest', label: 'REST APIs', sub: 'Resource design', parent: 'backend', group: 'leaf' },
    { id: 'auth', label: 'Auth', sub: 'JWT · OAuth2 · RBAC', parent: 'backend', group: 'leaf' },
    // Data leaf nodes
    { id: 'mysql', label: 'MySQL', sub: 'Relational', parent: 'data', group: 'leaf' },
    { id: 'postgres', label: 'PostgreSQL', sub: 'Relational', parent: 'data', group: 'leaf' },
    { id: 'mongo', label: 'MongoDB', sub: 'Document', parent: 'data', group: 'leaf' },
    { id: 'redis', label: 'Redis', sub: 'Cache · Pub/Sub · Queue', parent: 'data', group: 'leaf' },
    { id: 'bullmq', label: 'BullMQ', sub: 'Job queues', parent: 'data', group: 'leaf' },
    // Cloud leaf nodes
    { id: 'aws', label: 'AWS', sub: 'EC2 · S3', parent: 'cloud', group: 'leaf' },
    { id: 'docker', label: 'Docker', sub: 'Containers', parent: 'cloud', group: 'leaf' },
    { id: 'cicd', label: 'CI/CD', sub: 'GitHub Actions', parent: 'cloud', group: 'leaf' },
    // Architecture
    { id: 'architecture', label: 'ARCHITECTURE', sub: 'How I structure systems', parent: 'engineering', group: 'level1' },
    { id: 'saas', label: 'SaaS', sub: 'Multi-tenant', parent: 'architecture', group: 'leaf' },
    { id: 'microservices', label: 'Microservices', sub: 'Independent services', parent: 'architecture', group: 'leaf' },
    { id: 'events', label: 'Events', sub: 'Event-driven', parent: 'architecture', group: 'leaf' },
    // Projects
    { id: 'projects', label: 'PROJECTS', sub: 'What I built', parent: 'engineering', group: 'level1' },
    { id: 'emplai', label: 'EmplaiHRMS', sub: 'Multi-tenant HRMS', parent: 'projects', group: 'leaf' },
    { id: 'mediawall', label: 'MediaWall', sub: 'Media streaming SaaS', parent: 'projects', group: 'leaf' },
    { id: 'iwai', label: 'IWAI Gate', sub: 'Real-time vehicle tracking', parent: 'projects', group: 'leaf' },
  ],
  // Technology → Project relationships
  relations: [
    { from: 'nodejs', to: 'emplai', label: 'powers' },
    { from: 'express', to: 'emplai', label: 'API layer' },
    { from: 'mysql', to: 'emplai', label: 'per-tenant DB' },
    { from: 'redis', to: 'emplai', label: 'cache · queue' },
    { from: 'bullmq', to: 'emplai', label: 'background jobs' },
    { from: 'nodejs', to: 'mediawall', label: 'runtime' },
    { from: 'mongo', to: 'mediawall', label: 'data store' },
    { from: 'redis', to: 'mediawall', label: 'pub/sub · guard' },
    { from: 'auth', to: 'mediawall', label: 'RBAC' },
    { from: 'nodejs', to: 'iwai', label: 'runtime' },
    { from: 'postgres', to: 'iwai', label: 'audit trail' },
    { from: 'redis', to: 'iwai', label: 'live fan-out' },
    { from: 'mqtt', to: 'iwai', label: 'device events' },
    { from: 'nodejs', to: 'saas', label: 'builds' },
    { from: 'mysql', to: 'saas', label: 'isolated schemas' },
    { from: 'redis', to: 'events', label: 'Pub/Sub' },
    { from: 'bullmq', to: 'events', label: 'delayed jobs' },
    { from: 'aws', to: 'emplai', label: 'host · storage' },
    { from: 'docker', to: 'emplai', label: 'deployment' },
    { from: 'cicd', to: 'emplai', label: 'pipeline' },
  ],
  // Node detail content — shown when a node is selected
  details: {
    redis: {
      title: 'Redis',
      usedFor: ['Caching', 'Pub/Sub', 'Queue infrastructure', 'Rate limiting', 'Webhook dedup'],
      projects: ['EmplaiHRMS', 'MediaWall', 'IWAI Gate'],
      concepts: ['Cache invalidation', 'TTL strategies', 'Pub/Sub channels', 'Background processing', 'Lua scripts for atomic ops'],
    },
    mysql: {
      title: 'MySQL',
      usedFor: ['Tenant-isolated schemas', 'Transactional data', 'Audit trails', 'HRMS data'],
      projects: ['EmplaiHRMS'],
      concepts: ['Database-per-tenant isolation', 'Sequelize migrations', 'Index optimization', 'Connection pooling'],
    },
    'bullmq': {
      title: 'BullMQ',
      usedFor: ['Bulk CSV/Excel import', 'Payroll computation', 'PDF generation', 'Delayed scheduling', 'Catch-up queues'],
      projects: ['EmplaiHRMS', 'MediaWall'],
      concepts: ['Worker pools', 'Micro-batch processing', 'Idempotent jobs', 'Delayed/dead-letter queues', 'Cron triggers'],
    },
    mqtt: {
      title: 'MQTT',
      usedFor: ['Gate hardware events', 'Device communication', 'Lightweight pub/sub'],
      projects: ['IWAI Gate'],
      concepts: ['Publish/subscribe', 'QoS levels', 'Retained messages', 'Lightweight protocol for unreliable networks'],
    },
    socketio: {
      title: 'Socket.IO',
      usedFor: ['Real-time alerts', 'Dashboard updates', 'Live stream health', 'Approval notifications'],
      projects: ['EmplaiHRMS', 'MediaWall'],
      concepts: ['WebSocket fallback', 'Rooms', 'Broadcast', 'Acknowledgements'],
    },
    aws: {
      title: 'AWS',
      usedFor: ['Hosting', 'Object storage', 'Database', 'CDN'],
      projects: ['EmplaiHRMS'],
      concepts: ['EC2 + PM2 clustering', 'S3 encrypted storage', 'Presigned URLs'],
    },
  },
};

export const engineeringDecisions = [
  {
    title: 'Why Node.js?',
    problem: 'Need a runtime that handles many concurrent I/O-bound connections efficiently — API gateways, real-time pipelines, and background job coordination.',
    decision: 'Node.js with a non-blocking event loop is the natural fit for I/O-heavy backend services. The shared JavaScript stack across frontend (Next.js) and backend reduces context switching.',
    tradeoff: 'Single-threaded CPU work (heavy computation, PDF rendering) must be offloaded to workers — BullMQ handles this cleanly.',
  },
  {
    title: 'Why Redis?',
    problem: 'Frequent reads on hot endpoints were creating unnecessary database load, and we needed a fast coordination layer for queues and pub/sub.',
    decision: 'Redis as the central caching, queue, and pub/sub layer — one tool serving three purposes.',
    tradeoff: 'Redis introduces an extra dependency and cache invalidation complexity, but the ~60% latency reduction and decoupling payoff is substantial.',
  },
  {
    title: 'Why database-per-tenant?',
    problem: 'Shared-database multi-tenancy risks data leakage between tenants at scale. Query middleware can help but is a single point of failure.',
    decision: 'Each tenant gets a fully isolated MySQL schema, provisioned automatically on subscription. The gateway resolves the tenant from the subdomain and binds the connection.',
    tradeoff: 'More complex provisioning and migration pipelines, but stronger tenant isolation and per-tenant performance isolation.',
  },
  {
    title: 'Why MySQL for HRMS?',
    problem: 'HR data is relational by nature — employees, departments, policies, payroll — with complex joins and strict consistency requirements.',
    decision: 'MySQL with Sequelize ORM provides relational integrity, mature tooling, and predictable query patterns for structured HR data.',
    tradeoff: 'No native document flexibility, but HR schemas are well-defined and rarely need unstructured fields.',
  },
  {
    title: 'Why MQTT for IWAI?',
    problem: 'Gate hardware sends events over unreliable field networks. HTTP polling would drop events and add overhead.',
    decision: 'MQTT — a lightweight publish/subscribe protocol designed for unreliable networks. Gate devices publish scan events; the API consumes them decoupled from the hardware.',
    tradeoff: 'Added infrastructure (MQTT broker) but dramatically more reliable than HTTP for intermittent connectivity.',
  },
  {
    title: 'Why Socket.IO?',
    problem: 'Dashboards need instant updates when approvals, processing, or stream health changes — polling adds latency and load.',
    decision: 'Socket.IO for real-time bidirectional communication with automatic fallback to long-polling for restrictive networks.',
    tradeoff: 'Stateful connections at scale require careful handling (rooms, namespaces), but the developer experience and fallback behavior are worth it.',
  },
  {
    title: 'Why BullMQ?',
    problem: 'Heavy work (bulk imports, payroll, PDF generation) blocks the request cycle if done inline. Need reliable background processing with retries.',
    decision: 'BullMQ backed by Redis — reliable job queues with delayed jobs, dead-letter handling, and worker pools.',
    tradeoff: 'Additional infrastructure (Redis + workers) but clean separation of concerns and horizontal scalability.',
  },
  {
    title: 'How authentication works',
    problem: 'Multi-tenant SaaS needs secure, isolated auth that works across subdomains without leaking sessions.',
    decision: 'JWT access tokens (short-lived) + HttpOnly, SameSite refresh cookies that slide the session. Tenant middleware resolves the tenant from the subdomain on every request.',
    tradeoff: 'Cookie-based refresh is simpler than token rotation, but requires careful CSRF and expiry tuning.',
  },
];

// ---------------------------------------------------------------------------
// Architecture Lab — "how I would design" examples
// ---------------------------------------------------------------------------

export const architectureLab = [
  {
    title: 'Multi-tenant SaaS',
    subtitle: 'How I would design a tenant-isolated platform',
    steps: [
      { label: 'Requirements', sub: 'Isolation · Scalability · Compliance', accent: 'blue' },
      { label: 'Architecture', sub: 'DB-per-tenant + gateway', accent: 'cyan' },
      { label: 'Data model', sub: 'Global catalog + per-tenant schema', accent: 'purple' },
      { label: 'Caching', sub: 'Redis per-tenant cache with TTL', accent: 'red' },
      { label: 'Queues', sub: 'BullMQ for async work', accent: 'blue' },
      { label: 'Scaling', sub: 'Stateless API + read replicas', accent: 'cyan' },
      { label: 'Failure', sub: 'Circuit breakers + graceful degradation', accent: 'purple' },
      { label: 'Security', sub: 'JWT · RBAC · Audit logging', accent: 'green' },
    ],
  },
  {
    title: 'Real-time Notification System',
    subtitle: 'How I would design push notifications at scale',
    steps: [
      { label: 'Requirements', sub: 'Low latency · Reliable delivery', accent: 'blue' },
      { label: 'Ingestion', sub: 'API gateway + validation', accent: 'cyan' },
      { label: 'Queue', sub: 'BullMQ priority queues', accent: 'purple' },
      { label: 'Delivery', sub: 'WebSocket + fallback polling', accent: 'red' },
      { label: 'Persistence', sub: 'PostgreSQL + Redis recent cache', accent: 'green' },
      { label: 'Scaling', sub: 'Consumer groups + horizontal workers', accent: 'blue' },
    ],
  },
  {
    title: 'Job Queue System',
    subtitle: 'How I would design a distributed task queue',
    steps: [
      { label: 'Requirements', sub: 'Reliable · Retriable · Observable', accent: 'blue' },
      { label: 'Queue', sub: 'Redis-backed with priority', accent: 'cyan' },
      { label: 'Workers', sub: 'Pooled + idempotent handlers', accent: 'purple' },
      { label: 'Dead-letter', sub: 'Failed job inspection + replay', accent: 'red' },
      { label: 'Metrics', sub: 'Prometheus + dashboards', accent: 'green' },
      { label: 'Scaling', sub: 'Add workers → throughput rises', accent: 'blue' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export const projects = [
  {
    slug: 'digital-classroom',
    title: 'Digital Classroom',
    kind: 'freelance',
    status: 'Freelance project',
    tagline: 'School management and digital classroom application',
    role: 'Freelance Full-Stack Developer',
    summary: 'A school web application built with Java, Spring Boot and React.js, supporting role-specific dashboards, class management, assignments, submissions and attendance.',
    stack: ['Java', 'Spring Boot', 'React.js'],
    highlights: freelanceExperience.highlights,
    docs: [{ title: 'Application scope', body: ['The application brings classroom activities into a role-specific web interface, including class management, assignment workflows and attendance. The frontend uses React.js and the backend uses Java with Spring Boot.'] }],
  },

  // =========================================================================
  // 1. EmplaiHRMS
  // =========================================================================
  {
    slug: 'emplaihrms',
    title: 'EmplaiHRMS',
    kind: 'professional',
    tagline: 'Multi-Tenant SaaS Human Resource Management System',
    live: 'https://app.emplaihrms.com',
    duration: '1.5 years',
    team: 'Team of 10 (3 backend, 5 frontend, 1 DevOps, 1 QA/PM)',
    role: 'Backend Engineer',
    summary:
      'An enterprise-grade, multi-tenant HRMS that automates the entire employee lifecycle — from onboarding to payroll. Each client gets a dynamically provisioned, fully isolated database, a branded subdomain, and a configurable workflow engine, all built on a clean MVC-Service architecture.',
    stack: ['Node.js 21', 'Express.js', 'Sequelize', 'MySQL', 'Redis', 'BullMQ', 'Socket.IO', 'JWT'],
    highlights: [
      'Architected a "Dynamic Tenant-Isolated MVC-Service" backend — each client provisions its own isolated MySQL schema (~100 interlinked tables) on package purchase.',
      'Dynamic subdomain-based login (client.app.emplaihrms.com) with silent login via short-lived JWTs + sliding refresh tokens.',
      'Configurable, multi-level approval workflow engine driven by Redis Pub/Sub and Socket.IO real-time alerts.',
      'High-throughput biometric ingestion with an idempotent BullMQ "catch-up" queue for offline device backlogs.',
      'Background payroll, bulk import, and PDF generation offloaded to BullMQ workers; nightly Cron jobs lock attendance and reset leave balances.',
    ],
    metrics: [
      { value: '8', label: 'Modules' },
      { value: '~100', label: 'Tables / tenant' },
      { value: 'Multi-tenant', label: 'Isolated DB per client' },
      { value: '18 mo', label: 'Build duration' },
    ],
    architecture: {
      name: 'Dynamic Tenant-Isolated MVC-Service Architecture',
      nodes: [
        { id: 'client', label: 'Web / Mobile', sub: 'client.app.emplaihrms', x: 30, y: 160, accent: 'blue' },
        { id: 'tenant', label: 'Tenant Middleware', sub: 'subdomain → schema', x: 220, y: 160, accent: 'cyan' },
        { id: 'ctrl', label: 'Controller', sub: 'JWT · rate-limit', x: 410, y: 70, accent: 'cyan' },
        { id: 'svc', label: 'Service', sub: 'business logic', x: 410, y: 160, accent: 'purple' },
        { id: 'repo', label: 'Repository', sub: 'Sequelize', x: 410, y: 250, accent: 'purple' },
        { id: 'db', label: 'MySQL', sub: 'per-tenant schema', x: 610, y: 250, accent: 'green' },
        { id: 'redis', label: 'Redis', sub: 'cache · queue · pub/sub', x: 610, y: 160, accent: 'red' },
        { id: 'bull', label: 'BullMQ Workers', sub: 'payroll · PDF · import', x: 610, y: 70, accent: 'blue' },
      ],
      edges: [
        { from: 'client', to: 'tenant', animated: true },
        { from: 'tenant', to: 'ctrl', animated: true },
        { from: 'ctrl', to: 'svc', animated: true },
        { from: 'svc', to: 'repo', animated: true },
        { from: 'repo', to: 'db', animated: true },
        { from: 'svc', to: 'redis', animated: true, dashed: true },
        { from: 'redis', to: 'bull', animated: true, dashed: true },
      ],
    },
    journey: {
      title: 'Client lifecycle — from lead to live workforce',
      stages: [
        { phase: 'Sign up', title: 'Lead Mode', desc: 'Prospect registers and explores a shared trial workspace — no dedicated resources yet.', accent: 'blue' },
        { phase: 'Convert', title: 'Pick a package', desc: 'On payment, a dedicated isolated MySQL schema is provisioned and core data is seeded.', accent: 'cyan' },
        { phase: 'Configure', title: 'Org setup', desc: 'Admin defines hierarchy, leave policies, approval workflows, and custom fields.', accent: 'purple' },
        { phase: 'Onboard', title: 'Add employees', desc: 'Pre-onboard portal or direct entry (single + bulk CSV import via BullMQ).', accent: 'cyan' },
        { phase: 'Cascade', title: 'Apply policies', desc: 'New/updated policies cascade to the right employees in background batches.', accent: 'purple' },
        { phase: 'Operate', title: 'Mark attendance', desc: 'Employees punch via web, mobile (geofenced), or biometric devices.', accent: 'green' },
        { phase: 'Approve', title: 'Raise requests', desc: 'Leave/helpdesk requests route through the RBAC approval matrix with live alerts.', accent: 'red' },
        { phase: 'Pay', title: 'Run payroll', desc: 'Attendance + leave + structures compute payslips; PDFs land in encrypted S3.', accent: 'green' },
        { phase: 'Report', title: 'View reports', desc: 'Role-based reports, payslips, and document templates per employee.', accent: 'blue' },
      ],
    },
    er: {
      tables: [
        { name: 'tenants', x: 30, y: 40, columns: [{ name: 'id', type: 'uuid', key: 'PK' }, { name: 'company_name', type: 'varchar' }, { name: 'subdomain', type: 'varchar' }, { name: 'status', type: 'enum' }] },
        { name: 'users', x: 300, y: 30, columns: [{ name: 'id', type: 'uuid', key: 'PK' }, { name: 'tenant_id', type: 'uuid', key: 'FK' }, { name: 'emp_id_code', type: 'varchar' }, { name: 'email', type: 'varchar' }, { name: 'role', type: 'varchar' }] },
        { name: 'custom_field_values', x: 300, y: 250, columns: [{ name: 'id', type: 'bigint', key: 'PK' }, { name: 'user_id', type: 'uuid', key: 'FK' }, { name: 'field_id', type: 'uuid', key: 'FK' }, { name: 'value', type: 'text' }] },
        { name: 'attendance_records', x: 580, y: 30, columns: [{ name: 'id', type: 'uuid', key: 'PK' }, { name: 'user_id', type: 'uuid', key: 'FK' }, { name: 'punch_in', type: 'datetime' }, { name: 'punch_out', type: 'datetime' }, { name: 'status', type: 'enum' }] },
        { name: 'employee_payslips', x: 580, y: 250, columns: [{ name: 'id', type: 'uuid', key: 'PK' }, { name: 'user_id', type: 'uuid', key: 'FK' }, { name: 'gross_salary', type: 'decimal' }, { name: 'deductions', type: 'decimal' }, { name: 'net_salary', type: 'decimal' }] },
      ],
      relations: [{ from: 'tenants', to: 'users', label: '1:N' }, { from: 'users', to: 'custom_field_values', label: '1:N' }, { from: 'users', to: 'attendance_records', label: '1:N' }, { from: 'users', to: 'employee_payslips', label: '1:N' }],
    },
    workflow: {
      title: 'Biometric offline catch-up (idempotent ingestion)',
      steps: [
        { label: 'Device reconnects', sub: 'dumps backlog', accent: 'blue' },
        { label: 'Fast staging insert', sub: 'raw_logs · HTTP 202', accent: 'cyan' },
        { label: 'Queue job', sub: 'BullMQ + Redis', accent: 'red' },
        { label: 'Micro-batch worker', sub: 'sequential', accent: 'purple' },
        { label: 'Idempotency key', sub: 'drop duplicates', accent: 'purple' },
        { label: 'Clean records', sub: 'attendance_records', accent: 'green' },
      ],
    },
    docs: [
      {
        title: 'What it does',
        body: ['EmplaiHRMS is a SaaS HR platform built for mid-to-large enterprises. It centralises workforce data and automates the full employee lifecycle: onboarding, attendance, leave, internal requests, and payroll — with talent modules (performance, onboarding, LMS) in a second phase.', 'The product ships 8 modules in total. Phase 1 delivered the operational core (User Management with custom fields & document generation, Attendance, Leave, Request/Helpdesk, and Payroll). Phase 2 covers Performance (OKRs & 360° feedback), Onboarding portals, and a SCORM-compliant LMS.'],
      },
      {
        title: 'Multi-tenancy & dynamic login',
        body: ['Every client gets a branded subdomain (e.g. acme.app.emplaihrms.com). A custom Express tenant-isolation middleware reads the Host header, resolves the tenant from a global master catalog, and binds that client\'s isolated database connection to the request — so data can never bleed across organisations.', 'Authentication uses "silent login": short-lived JWT access tokens paired with secure HttpOnly, SameSite refresh cookies that slide the session in the background, so active users stay logged in without hard timeouts. A Redis-backed rate limiter protects login and password-reset endpoints from brute-force attacks.'],
      },
      {
        title: 'Database architecture',
        body: ['The platform uses an Isolated Multi-Tenant Database Architecture with three layers: a Global Master Catalog (subdomain routing, subscriptions, billing), one Isolated Tenant Database per client (~100 interlinked tables — config, employees, attendance, leave, payroll), and a Centralized Audit/Logger database for security and compliance tracking.', 'When a lead converts to a paying client, the system dynamically creates a fresh isolated schema, runs all Sequelize migrations to build the ~100 tables with indexes and constraints, then a Seeding Engine injects base data (tax brackets, holidays, geographies) and applies the package\'s feature/limit flags.'],
      },
      {
        title: 'Async ecosystem & hard problems',
        body: ['Heavy work never blocks the request cycle. BullMQ workers (backed by Redis) handle bulk PDF rendering, bulk employee imports, and payroll computation; Cron jobs lock daily attendance at 23:59 and reset leave balances monthly. Socket.IO pushes real-time approval and processing alerts to dashboards.', 'Biometric devices cache punches locally when the office network drops, then dump days of backlog at once. The server accepts that burst into a fast staging table (returning HTTP 202 immediately) and a BullMQ worker processes it in micro-batches. An idempotency key (device + biometric id + timestamp) guarantees duplicate logs are dropped, never double-counted.', 'All timestamps are normalised to Asia/Kolkata (IST) at the data layer so a 9:00 AM punch is never mis-recorded as "late" because the AWS host clock runs on UTC.'],
      },
      {
        title: 'Delivery & infrastructure',
        body: ['A 10-person squad (3 backend, 5 frontend, 1 DevOps, 1 QA/PM) delivered the platform over 18 months on 2-week Agile sprints with mandatory peer review.', 'Runs on AWS EC2 with PM2 clustering (multi-core utilisation + zero-downtime reloads), AWS S3 for encrypted documents (AES-256 at rest, time-limited presigned URLs for access), and GitHub Actions for CI/CD — linting, tests, automated Sequelize migrations, and deployment.'],
      },
    ],
  },

  // =========================================================================
  // 2. MediaWall
  // =========================================================================
  {
    slug: 'mediawall',
    title: 'MediaWall',
    kind: 'professional',
    tagline: 'SaaS Media Management & Live Streaming Platform',
    live: 'https://mediawall.in',
    role: 'Backend Developer',
    summary:
      'A multi-tenant, white-label media platform with a hierarchical reseller model. It schedules and orchestrates live streams to YouTube/Facebook via OAuth2, bills through Razorpay with idempotent webhooks, and pushes real-time stream health to dashboards over Redis Pub/Sub + WebSockets.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'BullMQ', 'OAuth2', 'Razorpay', 'Socket.IO'],
    highlights: [
      'Single-database shared-collection multi-tenancy — query middleware auto-scopes every operation by tenantId/resellerId.',
      'Four-tier RBAC: Super Admin → Reseller (white-label) → Tenant Admin → Manager/Operator.',
      'Timezone-locked campaign scheduling via BullMQ delayed jobs, with a startup "catch-up" batch aggregator to recover missed jobs after downtime.',
      'OAuth2 streaming orchestration to YouTube/Facebook; access & refresh tokens encrypted with AES-256-GCM at rest.',
      'Idempotent Razorpay webhooks: HMAC-SHA256 signature verification + a Redis SETNX guard to drop duplicate delivery.',
    ],
    metrics: [
      { value: '4-tier', label: 'RBAC hierarchy' },
      { value: 'OAuth2', label: 'YouTube / Facebook' },
      { value: 'AES-256', label: 'Token encryption' },
      { value: 'Idempotent', label: 'Webhook processing' },
    ],
    architecture: {
      name: 'Shared-Collection Multi-Tenant Orchestrator',
      nodes: [
        { id: 'client', label: 'Dashboard', sub: 'Resellers · Admins', x: 30, y: 160, accent: 'blue' },
        { id: 'api', label: 'Express API', sub: 'tenant scope · RBAC', x: 230, y: 160, accent: 'cyan' },
        { id: 'oauth', label: 'OAuth2', sub: 'YouTube / FB', x: 440, y: 50, accent: 'purple' },
        { id: 'pay', label: 'Razorpay', sub: 'webhooks', x: 440, y: 150, accent: 'green' },
        { id: 'redis', label: 'Redis', sub: 'queue · pub/sub · guard', x: 440, y: 250, accent: 'red' },
        { id: 'db', label: 'MongoDB', sub: 'tenant-stamped docs', x: 650, y: 150, accent: 'green' },
        { id: 'stream', label: 'Stream Engine', sub: 'RTMP ingest', x: 650, y: 50, accent: 'purple' },
      ],
      edges: [
        { from: 'client', to: 'api', animated: true },
        { from: 'api', to: 'oauth', animated: true, dashed: true },
        { from: 'api', to: 'pay', animated: true, dashed: true },
        { from: 'api', to: 'redis', animated: true },
        { from: 'api', to: 'db', animated: true },
        { from: 'oauth', to: 'stream', animated: true, dashed: true },
      ],
    },
    journey: {
      title: 'From reseller signup to a live broadcast',
      stages: [
        { phase: 'Onboard', title: 'Reseller buys a pool', desc: 'Super Admin sells storage/stream capacity; reseller white-labels with own logo & domain.', accent: 'blue' },
        { phase: 'Resell', title: 'Onboard tenants', desc: 'Reseller splits resources and onboards client businesses under their brand.', accent: 'cyan' },
        { phase: 'Connect', title: 'Link socials', desc: 'Tenant connects YouTube/Facebook via OAuth2; tokens encrypted at rest.', accent: 'purple' },
        { phase: 'Schedule', title: 'Plan a campaign', desc: 'Operator schedules a stream; a timezone-locked BullMQ delayed job is queued.', accent: 'cyan' },
        { phase: 'Go live', title: 'Stream orchestration', desc: 'At fire time, backend creates the broadcast and pushes video to the RTMP ingest.', accent: 'green' },
        { phase: 'Monitor', title: 'Live health alerts', desc: 'Worker detects drops → Redis Pub/Sub → Socket.IO → instant dashboard alert.', accent: 'red' },
        { phase: 'Bill', title: 'Subscription renews', desc: 'Razorpay webhook verified (HMAC) and de-duplicated (Redis guard) before crediting.', accent: 'green' },
      ],
    },
    workflow: {
      title: 'Idempotent Razorpay webhook processing',
      steps: [
        { label: 'Webhook POST', sub: 'from Razorpay', accent: 'blue' },
        { label: 'Verify HMAC', sub: 'SHA256 signature', accent: 'cyan' },
        { label: 'Redis SETNX', sub: 'event_id · NX EX', accent: 'red' },
        { label: 'New event?', sub: 'true = process', accent: 'purple' },
        { label: 'Apply billing', sub: 'subscription change', accent: 'green' },
        { label: 'Return 200', sub: 'dup = skip safely', accent: 'blue' },
      ],
    },
    docs: [
      {
        title: 'Multi-tenancy & RBAC hierarchy',
        body: ['MediaWall is a single instance serving many customers. It uses a shared-collection strategy: every document is stamped with a tenantId/resellerId, and backend query middleware automatically appends that scope to every database operation — so one tenant can never read another\'s data.', 'Permissions follow a four-tier hierarchy. The Super Admin owns the platform and sets global packages. A Reseller is a white-label partner who buys a resource pool (storage, concurrent streams) and resells it under their own brand. The Tenant Admin runs a client business; Managers/Operators do daily work (upload, schedule, stream) but can\'t touch billing or users.'],
      },
      {
        title: 'Timezone-locked scheduling & catch-up',
        body: ['A campaign scheduled for "9:00 AM Monday" is stored as a UTC timestamp plus an explicit timezone string (e.g. Asia/Kolkata). Instead of polling the DB every second, the system queues a BullMQ delayed job in Redis that fires exactly when the timestamp hits.', 'If a server is down when a job should fire, that campaign is missed. On every startup the app runs a Batch Aggregator: it scans for PENDING campaigns whose scheduled time has already passed and re-injects them at the front of the queue with max priority — the platform self-heals after an outage.'],
      },
      {
        title: 'OAuth2 live-streaming orchestration',
        body: ['MediaWall orchestrates rather than hosts video. The user authorises YouTube/Facebook; the backend exchanges the returned auth code for an access token (short-lived) and refresh token (long-lived), both encrypted with AES-256-GCM before storage — unreadable even if the database is breached.', 'On "go live", the backend uses the stored tokens to create a live broadcast on the platform, which returns an RTMP ingest URL and stream key. Those are handed to the streaming engine (e.g. FFmpeg/media server), which encodes and pushes the feed to the platform\'s ingest point.'],
      },
      {
        title: 'Idempotent webhooks & real-time sync',
        body: ['Razorpay webhooks are verified by recomputing an HMAC-SHA256 of the raw body and comparing it to the X-Razorpay-Signature header — fake "payment success" calls are rejected. To handle guaranteed re-delivery, a Redis SETNX guard on the unique event id helps deduplicate repeated event IDs; durable transaction state and retry handling are still needed to cover failures.', 'Because background workers and web servers are separate processes, stream-health changes propagate through Redis Pub/Sub: a worker publishes an event, every Express node subscribed to the channel receives it, and the node holding the user\'s Socket.IO connection pushes an instant "Stream Disconnected" alert — no polling.'],
      },
    ],
  },

  // =========================================================================
  // 3. IWAI InGate / OutGate
  // =========================================================================
  {
    slug: 'iwai-gate',
    title: 'IWAI InGate / OutGate',
    kind: 'professional',
    tagline: 'Real-Time Vehicle Entry/Exit Monitoring System',
    role: 'Backend Developer',
    summary:
      'A desktop-based, real-time vehicle tracking system for port/terminal gates. QR codes drive entry/exit scanning, MQTT and Redis Pub/Sub carry live events, PostgreSQL stores the audit trail, and an Electron.js client gives gate operators a live dashboard.',
    stack: ['Node.js', 'PostgreSQL', 'Redis Pub/Sub', 'MQTT', 'Electron.js'],
    highlights: [
      'Real-time QR-based entry/exit monitoring with a live operator dashboard.',
      'MQTT ingest for gate hardware events; Redis Pub/Sub fans out live updates to clients.',
      'Node.js REST APIs consumed by an Electron.js desktop client.',
      'Structured logging for audit trails and system observability.',
    ],
    metrics: [
      { value: 'Real-time', label: 'MQTT events' },
      { value: 'QR-based', label: 'Gate scanning' },
      { value: 'Desktop', label: 'Electron client' },
    ],
    architecture: {
      name: 'Real-Time Event Pipeline',
      nodes: [
        { id: 'gate', label: 'Gate Scanner', sub: 'QR code', x: 40, y: 150, accent: 'blue' },
        { id: 'mqtt', label: 'MQTT Broker', sub: 'event ingress', x: 230, y: 150, accent: 'red' },
        { id: 'api', label: 'Node.js API', sub: 'processing', x: 430, y: 150, accent: 'cyan' },
        { id: 'redis', label: 'Redis Pub/Sub', sub: 'live fan-out', x: 430, y: 55, accent: 'red' },
        { id: 'db', label: 'PostgreSQL', sub: 'vehicle logs', x: 640, y: 150, accent: 'green' },
        { id: 'desktop', label: 'Electron App', sub: 'live dashboard', x: 430, y: 245, accent: 'purple' },
      ],
      edges: [
        { from: 'gate', to: 'mqtt', animated: true },
        { from: 'mqtt', to: 'api', animated: true },
        { from: 'api', to: 'redis', animated: true, dashed: true },
        { from: 'api', to: 'db', animated: true },
        { from: 'redis', to: 'desktop', animated: true, dashed: true },
      ],
    },
    journey: {
      title: 'A vehicle passing through the gate',
      stages: [
        { phase: 'Register', title: 'Vehicle issued QR', desc: 'Each vehicle/pass is assigned a unique QR code in the system.', accent: 'blue' },
        { phase: 'Scan', title: 'Gate scan', desc: 'Operator scans the QR at the InGate/OutGate terminal.', accent: 'cyan' },
        { phase: 'Ingest', title: 'Event over MQTT', desc: 'The scan event is published to the MQTT broker and accepted by the API.', accent: 'red' },
        { phase: 'Record', title: 'Persist + log', desc: 'Entry/exit is written to PostgreSQL with a structured audit trail.', accent: 'green' },
        { phase: 'Broadcast', title: 'Live update', desc: 'Redis Pub/Sub pushes the event to every connected Electron dashboard instantly.', accent: 'purple' },
      ],
    },
    docs: [
      {
        title: 'What it does',
        body: ['IWAI InGate/OutGate monitors vehicles entering and leaving a controlled facility (built for the Inland Waterways context). Operators scan a QR code at the gate; the system records a timestamped entry or exit and reflects it live on every connected dashboard.'],
      },
      {
        title: 'Why MQTT + Redis Pub/Sub',
        body: ['Gate hardware is a natural fit for MQTT — a lightweight publish/subscribe protocol designed for unreliable field networks. Scan events are published to the broker and consumed by the Node.js API, which decouples the hardware from the application.', 'For the operator UI, Redis Pub/Sub fans a processed event out to all subscribed Electron clients simultaneously, so a vehicle scanned at one gate appears on every dashboard without polling. PostgreSQL holds the durable, queryable audit trail.'],
      },
    ],
  },

  // =========================================================================
  // 4. InvestIQ (personal — fintech)
  // =========================================================================
  {
    slug: 'investiq', title: 'InvestIQ', kind: 'personal', status: 'In development',
    tagline: 'Financial literacy and investing simulation for students',
    role: 'Solo project',
    summary: 'A student-first financial education product in development. The goal is to make investment concepts approachable through learning, simulated portfolios and plain-language AI assistance.',
    stack: ['Next.js', 'React', 'TypeScript', 'Spring Boot', 'FastAPI', 'PostgreSQL'],
    highlights: ['Exploring a mobile-first learning and simulation experience.', 'Separating financial-domain services from the experimental AI layer.', 'Prioritizing educational content, simulated data and responsible explanations before live financial integrations.'],
    metrics: [{ value: 'MVP', label: 'In development' }, { value: '18–25', label: 'Target learners' }, { value: 'Simulation', label: 'Learning focus' }],
    docs: [{ title: 'Roadmap', body: ['Validate the learning experience with students, complete the educational AI workflow and test safeguards. No live investments or personalized regulated advice are offered by this portfolio.'] }],
    architecture: { name: 'Planned service boundaries', nodes: [
      {id:'ui', label:'Web / Mobile', sub:'Learning and simulation', x:20,y:95,accent:'blue'},
      {id:'api', label:'API gateway', sub:'Identity and routing', x:220,y:95,accent:'cyan'},
      {id:'fin', label:'Finance service', sub:'Simulation', x:420,y:25,accent:'green'},
      {id:'ai', label:'AI service', sub:'Educational guidance', x:420,y:170,accent:'purple'},
      {id:'db', label:'PostgreSQL', sub:'Learning data', x:620,y:95,accent:'green'}
    ], edges:[{from:'ui',to:'api'},{from:'api',to:'fin'},{from:'api',to:'ai'},{from:'fin',to:'db'},{from:'ai',to:'db'}] }
  },
  {
    slug: 'eip', title: 'Engineering Intelligence Platform', kind: 'personal', status: 'Experimental prototype',
    tagline: 'Local-first AI-assisted engineering workflows',
    role: 'Solo build',
    summary: 'EIP explores repository-aware engineering assistance: scan a project, surface findings, propose changes, obtain human approval and verify with tests.',
    stack: ['Node.js','TypeScript','Ollama','Local LLMs','Structured output','Testing'],
    highlights: ['Repository context and project memory for engineering workflows.', 'Provider abstraction, deterministic review checks, structured recommendations and human-approved changes.', 'Evaluating local code-review models using synthetic examples and deterministic tests; benchmark results remain under review.', 'Two deliberately failing Node.js tests were reproduced and passed after human-reviewed repairs. The model was advisory, not autonomous.'],
    metrics: [{value:'2/2',label:'Proof-of-concept tests passed after review'},{value:'Human',label:'Approval before changes'},{value:'Advisory',label:'Model role'}],
    architecture: {name:'Human-reviewed engineering workflow', nodes:[
      {id:'repo',label:'Repository',sub:'Read context',x:20,y:95,accent:'blue'},
      {id:'checks',label:'Static checks',sub:'Deterministic findings',x:220,y:25,accent:'cyan'},
      {id:'llm',label:'Local model',sub:'Advisory analysis',x:220,y:165,accent:'purple'},
      {id:'review',label:'Human review',sub:'Approve proposed changes',x:420,y:95,accent:'green'},
      {id:'tests',label:'Test runner',sub:'Verify or roll back',x:620,y:95,accent:'cyan'}
    ],edges:[{from:'repo',to:'checks'},{from:'repo',to:'llm'},{from:'checks',to:'review'},{from:'llm',to:'review'},{from:'review',to:'tests'}]},
    docs: [{title:'What the experiment proved',body:['Local model experiments demonstrate why an LLM cannot replace deterministic validation. Human review and schema validation are essential. The two-test proof of concept is not evidence of reliable autonomous repair; broader benchmark results remain under review.']},{title:'Next steps',body:['Expand the benchmark suite, compare providers, validate structured output and integrate test-backed change proposals with the repository workflow. Source is private; the Engineering Lab contains a synthetic demonstration.']}],
  },

  // =========================================================================
  // 5. RateGuard (personal)
  // =========================================================================
  {
    slug: 'rateguard',
    title: 'RateGuard',
    kind: 'personal',
    tagline: 'Distributed API Rate Limiter & Gateway',
    role: 'Solo build',
    summary:
      'A lightweight, distributed rate-limiting gateway for Node.js services. Sliding-window and token-bucket algorithms backed by Redis, with per-tenant quotas, graceful 429 handling, and observability — the cross-cutting layer SaaS platforms need.',
    stack: ['Node.js', 'Redis', 'Express.js', 'TypeScript', 'Docker'],
    highlights: [
      'Sliding-window and token-bucket algorithms using atomic Redis Lua scripts.',
      'Per-tenant and per-route quota configuration with hot reload.',
      'Horizontally scalable — all state lives in Redis, never in process memory.',
      'Exposes Prometheus-style metrics for throttled vs. allowed traffic.',
    ],
    metrics: [
      { value: 'O(1)', label: 'Per-request cost' },
      { value: 'Atomic', label: 'Redis Lua scripts' },
      { value: 'Multi-tenant', label: 'Per-key quotas' },
    ],
    architecture: {
      name: 'Stateless Gateway, Stateful Redis',
      nodes: [
        { id: 'client', label: 'Clients', sub: 'API consumers', x: 40, y: 150, accent: 'blue' },
        { id: 'gw', label: 'RateGuard', sub: 'middleware', x: 250, y: 150, accent: 'cyan' },
        { id: 'redis', label: 'Redis', sub: 'token buckets', x: 250, y: 55, accent: 'red' },
        { id: 'svc', label: 'Upstream Service', sub: 'protected API', x: 470, y: 150, accent: 'purple' },
        { id: 'metrics', label: 'Metrics', sub: 'observability', x: 470, y: 250, accent: 'green' },
      ],
      edges: [
        { from: 'client', to: 'gw', animated: true },
        { from: 'gw', to: 'redis', animated: true, dashed: true },
        { from: 'gw', to: 'svc', animated: true },
        { from: 'gw', to: 'metrics', animated: true, dashed: true },
      ],
    },
    journey: {
      title: 'How a request is throttled',
      stages: [
        { phase: 'Configure', title: 'Define quotas', desc: 'Set per-tenant / per-route limits; hot-reloaded without restart.', accent: 'blue' },
        { phase: 'Arrive', title: 'Request hits gateway', desc: 'RateGuard extracts the tenant/route key from the request.', accent: 'cyan' },
        { phase: 'Check', title: 'Atomic Redis check', desc: 'A Lua script decrements the token bucket atomically — O(1), race-free.', accent: 'red' },
        { phase: 'Decide', title: 'Allow or 429', desc: 'Tokens left → forward upstream; none left → graceful 429 with retry hints.', accent: 'purple' },
        { phase: 'Observe', title: 'Emit metrics', desc: 'Allowed/throttled counters exported for dashboards & alerting.', accent: 'green' },
      ],
    },
    workflow: {
      title: 'Request throttling decision',
      steps: [
        { label: 'Request arrives', sub: 'extract key', accent: 'blue' },
        { label: 'Check bucket', sub: 'atomic Redis', accent: 'red' },
        { label: 'Tokens left?', sub: 'decision', accent: 'cyan' },
        { label: 'Forward / 429', sub: 'allow or reject', accent: 'purple' },
        { label: 'Emit metric', sub: 'observability', accent: 'green' },
      ],
    },
    docs: [
      {
        title: 'The problem',
        body: ['Every SaaS API needs to protect itself from abuse and noisy neighbours, but rate limiting done in process memory breaks the moment you run more than one server instance — each node has its own counters. RateGuard centralises that state in Redis so limits hold across the whole fleet.'],
      },
      {
        title: 'How it works',
        body: ['RateGuard sits as Express middleware in front of a protected service. For each request it derives a key (tenant, user, or route) and runs an atomic Redis Lua script implementing either a token-bucket or sliding-window counter. Because the check-and-decrement happens in a single Lua call, there are no race conditions even under heavy concurrency, and the per-request cost stays O(1).', 'Quotas are configurable per tenant and per route and hot-reload without a restart. Allowed and throttled traffic is exported as Prometheus-style metrics so you can see exactly who is hitting limits.'],
      },
    ],
  },

  // =========================================================================
  // 6. EventPulse (personal)
  // =========================================================================
  {
    slug: 'eventpulse',
    title: 'EventPulse',
    kind: 'personal',
    tagline: 'Real-Time Analytics Pipeline',
    role: 'Solo build',
    summary:
      'An event-driven analytics pipeline: ingests high-volume events into Redis Streams, processes them through consumer-group workers with windowed aggregation, and pushes live aggregates to dashboards over WebSockets — with PostgreSQL for durable rollups.',
    stack: ['Node.js', 'Redis Streams', 'Socket.IO', 'PostgreSQL', 'TypeScript'],
    highlights: [
      'Ingests events into Redis Streams with consumer groups for at-least-once processing.',
      'Windowed aggregation (counts, rates) computed in-stream and flushed to PostgreSQL.',
      'Live dashboards updated over Socket.IO without polling.',
      'Backpressure-aware workers that scale horizontally and recover via stream offsets.',
    ],
    metrics: [
      { value: 'At-least-once', label: 'Stream delivery' },
      { value: 'Real-time', label: 'WebSocket push' },
      { value: 'Windowed', label: 'Aggregation' },
    ],
    architecture: {
      name: 'Streaming Aggregation Pipeline',
      nodes: [
        { id: 'src', label: 'Event Sources', sub: 'apps · services', x: 40, y: 150, accent: 'blue' },
        { id: 'stream', label: 'Redis Streams', sub: 'consumer groups', x: 240, y: 150, accent: 'red' },
        { id: 'worker', label: 'Workers', sub: 'aggregation', x: 440, y: 150, accent: 'purple' },
        { id: 'db', label: 'PostgreSQL', sub: 'durable rollups', x: 640, y: 230, accent: 'green' },
        { id: 'ws', label: 'Socket.IO', sub: 'live dashboards', x: 640, y: 70, accent: 'cyan' },
      ],
      edges: [
        { from: 'src', to: 'stream', animated: true },
        { from: 'stream', to: 'worker', animated: true },
        { from: 'worker', to: 'db', animated: true },
        { from: 'worker', to: 'ws', animated: true, dashed: true },
      ],
    },
    journey: {
      title: 'An event from emit to dashboard',
      stages: [
        { phase: 'Emit', title: 'Source fires event', desc: 'Apps push events to the ingest endpoint at high volume.', accent: 'blue' },
        { phase: 'Buffer', title: 'Append to stream', desc: 'Events land in Redis Streams; consumer groups guarantee at-least-once.', accent: 'red' },
        { phase: 'Aggregate', title: 'Windowed compute', desc: 'Workers fold events into windowed counts and rates.', accent: 'purple' },
        { phase: 'Persist', title: 'Flush rollups', desc: 'Aggregates are written to PostgreSQL for durable history.', accent: 'green' },
        { phase: 'Push', title: 'Live dashboard', desc: 'Fresh aggregates stream to the UI over Socket.IO — no polling.', accent: 'cyan' },
      ],
    },
    docs: [
      {
        title: 'What it demonstrates',
        body: ['EventPulse is a compact, production-shaped take on real-time analytics. It shows how to absorb a firehose of events without losing data, compute useful aggregates continuously, and surface them live — the same shape as the event-driven systems behind dashboards, monitoring, and product analytics.'],
      },
      {
        title: 'How it works',
        body: ['Events are appended to Redis Streams. Consumer groups let a pool of workers share the load with at-least-once delivery and crash recovery via stored offsets. Workers maintain windowed aggregates (counts, rates) and periodically flush them to PostgreSQL for durable history, while pushing the latest numbers to connected dashboards over Socket.IO.', 'The workers are backpressure-aware and horizontally scalable: add more workers to the consumer group and throughput rises without code changes.'],
      },
    ],
  },
];

export const featuredSlugs = ['emplaihrms', 'mediawall', 'eip'];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}

/* Single source of truth for portfolio projects, filters, workflow, and skills. */

window.PORTFOLIO_DATA = {
  profile: {
    email: 'jenelarandia.dev@gmail.com',
    location: 'Philippines',
    timezone: 'Asia/Manila',
    availabilityBadge: 'Available for opportunities',
    availabilityShort: 'Full-time & Freelance',
    cvUrl: 'assets/docs/Jenel-Arandia-CV.pdf',
    socials: [
      { label: 'GitHub', url: 'https://github.com/JenelArandia', logo: 'assets/vendor/tech/github.svg', color: '#F4F1EA' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jenelarandia/', logo: 'assets/vendor/tech/linkedin.svg', color: '#4A9EEB' },
    ],
  },
  filters: [
    { key: 'all', label: 'All' },
    { key: 'company', label: 'Company Projects' },
    { key: 'academic', label: 'Academic' },
  ],
  projects: [
    {
      id: 'checkapp',
      category: 'company',
      categoryLabel: 'HealthTech',
      modalCategory: 'Company Project · Imagine Tech Solutions',
      domain: 'checkapp.now',
      title: 'CheckApp',
      modalTitle: 'CheckApp',
      tagline: 'Telemedicine, appointment booking & health records.',
      summary:
        'Digital health platform connecting patients, licensed doctors, and clinics in one portal.',
      url: 'https://checkapp.now/',
      repoUrl: '',
      tech: ['PHP', 'MySQL', 'JavaScript', 'QR & Charts'],
      imageSrc: 'assets/images/projects/CheckApp.webp',
      imageWidth: 1200,
      imageHeight: 622,
      imageAlt: 'CheckApp digital health and appointment platform preview',
      solution:
        'Multi-role dashboards for patients, practitioners, and facilities with online or in-person booking and personal medical records.',
      ai:
        'Structured around clear form flows, role-based access boundaries, and WCAG-verified contrast across desktop and mobile.',
      gallery: [
        {
          label: 'Appointment Queue',
          caption: 'Live clinic waiting queue with patient QR pass, medical record access, and priority controls.',
          src: 'assets/images/projects/CheckApp-queue.webp',
          width: 1200,
          height: 620,
          alt: 'CheckApp clinic appointment queue screen with QR pass and priority controls',
        },
        {
          label: 'Appointment Calendar',
          caption: 'Monthly clinic schedule showing daily booking counts, quick date jumps, and bulk slot blocking.',
          src: 'assets/images/projects/CheckApp-calendar.webp',
          width: 1200,
          height: 620,
          alt: 'CheckApp monthly appointment calendar with daily booking counts and schedule controls',
        },
        {
          label: 'Patient Messaging',
          caption: 'Direct clinic-to-patient conversation thread with read receipts and follow-up confirmations.',
          src: 'assets/images/projects/CheckApp-chat.webp',
          width: 1200,
          height: 620,
          alt: 'CheckApp clinic and patient messaging conversation screen',
        },
      ],
    },
    {
      id: 'timeman',
      category: 'company',
      categoryLabel: 'Productivity',
      modalCategory: 'Company Project · Imagine Tech Solutions',
      domain: 'timeman.works',
      title: 'Time M.A.N.',
      tagline: 'Browser-based time tracking, scheduling & 3D Three.js virtual office.',
      summary:
        'Browser-based time tracker and team workspace built for remote teams and freelancers.',
      url: 'https://timeman.works/index.php',
      repoUrl: '',
      tech: ['PHP', 'MySQL', 'Three.js', 'JavaScript'],
      imageSrc: 'assets/images/projects/Timeman.webp',
      imageWidth: 1200,
      imageHeight: 607,
      imageAlt: 'Time M.A.N. web time-tracking and productivity platform preview',
      solution:
        'Work-hour logging, task priority tracking, department schedules, reporting, and a Three.js 3D virtual office in the Workplace section.',
      ai:
        'Combines structured PHP/MySQL workflows with an interactive WebGL workspace tested carefully for smooth browser performance.',
      gallery: [
        {
          label: '3D Virtual Office',
          caption: 'Interactive Three.js two-floor workspace featuring a 1st-floor lounge and 2nd-floor team offices.',
          src: 'assets/images/projects/Timeman-3d.webp',
          width: 1200,
          height: 887,
          fit: 'contain',
          alt: 'Time M.A.N. Three.js 3D virtual office 1st floor lounge and 2nd floor offices',
        },
        {
          label: 'Time Tracking Log',
          caption: 'Daily work-hour log with client project switcher, live timer, and team attendance timeline.',
          src: 'assets/images/projects/Timeman-timer.webp',
          width: 1200,
          height: 555,
          alt: 'Time M.A.N. employee work-hour tracking and attendance log',
        },
        {
          label: 'Team Chat M.A.N.',
          caption: 'Built-in team messaging panel with unread filters and instant workspace conversations.',
          src: 'assets/images/projects/Timeman-chat.webp',
          width: 1187,
          height: 574,
          alt: 'Time M.A.N. built-in team messaging interface',
        },
      ],
    },
    {
      id: 'megamanpower',
      category: 'company',
      categoryLabel: 'Recruitment',
      modalCategory: 'Company Project · Imagine Tech Solutions',
      domain: 'megamanpower.app',
      title: 'Mega Manpower Portal',
      tagline: 'Jobseeker profiles, document intake & status tracking.',
      summary:
        'Digital recruitment gateway for local and overseas jobseekers across industries.',
      url: 'https://megamanpower.app/',
      repoUrl: '',
      tech: ['PHP', 'MySQL', 'JavaScript', 'PDF Export'],
      imageSrc: 'assets/images/projects/Migs.webp',
      imageWidth: 1200,
      imageHeight: 618,
      imageAlt: 'Mega Manpower applicant and recruitment portal preview',
      imagePosition: 'left top',
      solution:
        'Applicant registration, profile and document management, industry job search, and live recruitment status updates.',
      ai:
        'Prioritized mobile-first usability, strict form and file validation, and clean PDF/email intake pipelines.',
      gallery: [
        {
          label: 'Staff Portal',
          caption: 'Applicant directory with real-time search, filters, recruitment status badges, and credential dispatch.',
          src: 'assets/images/projects/Migs-admin.webp',
          width: 1200,
          height: 620,
          alt: 'Mega Manpower admin and staff applicant management directory',
        },
        {
          label: 'Employer Discovery Portal',
          caption: 'Interactive talent discovery workspace with multi-criteria filters, applicant cards, and selection review.',
          src: 'assets/images/projects/Migs-employer.webp',
          width: 1200,
          height: 621,
          alt: 'Mega Manpower employer talent discovery and applicant selection portal',
        },
        {
          label: 'Applicant Registration Wizard',
          caption: 'Three-step bilingual English and Chinese applicant intake form with validated photo upload guides.',
          src: 'assets/images/projects/Migs-applicant.webp',
          width: 1200,
          height: 621,
          alt: 'Mega Manpower multi-step bilingual applicant registration wizard',
        },
      ],
    },
    {
      id: 'eserbisyo',
      category: 'academic',
      categoryLabel: 'Capstone',
      modalCategory: 'Academic Capstone · Laravel',
      domain: 'Laravel · MVC',
      title: 'E-SERBISYO',
      tagline: 'Hardware catalog, service inquiry & AI recommendation portal.',
      summary:
        'Full-stack Laravel inquiry and product recommendation system built for Luiginics Computer repair shop.',
      url: '',
      repoUrl: '',
      tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
      imageSrc: 'assets/images/projects/ESerbisyo.webp',
      imageWidth: 1200,
      imageHeight: 626,
      imageAlt: 'E-SERBISYO Laravel hardware catalog and AI support portal preview',
      imagePosition: 'left top',
      solution:
        'Product showcase, computer services catalog, AI support chat, customer inquiry messaging, and personalized recommendations.',
      ai:
        'Engineered with Laravel MVC architecture, role-safe authentication, server-side form validation, and maintainable CRUD workflows.',
      gallery: [
        {
          label: 'Hardware Product Catalog',
          caption: 'Category-organized PC hardware showcase covering cases, GPUs, monitors, peripherals, and CCTV units.',
          src: 'assets/images/projects/ESerbisyo-products.webp',
          width: 1200,
          height: 620,
          alt: 'E-SERBISYO computer hardware and accessories product catalog',
        },
        {
          label: 'Repair & Maintenance Services',
          caption: 'Service catalog detailing computer repair, hardware cleaning, and CCTV troubleshooting with starting rates.',
          src: 'assets/images/projects/ESerbisyo-services.webp',
          width: 1200,
          height: 621,
          alt: 'E-SERBISYO computer repair, cleaning, and CCTV service listings',
        },
        {
          label: 'AI PC Build Assistant',
          caption: 'Interactive AI support chat generating budget-aware PC part lists and workload recommendations.',
          src: 'assets/images/projects/ESerbisyo-ai.webp',
          width: 1200,
          height: 619,
          alt: 'E-SERBISYO AI assistant recommending a budget PC build with itemized components',
        },
      ],
    },
  ],
  workflow: [
    {
      num: '01',
      icon: 'fa-solid fa-diagram-project',
      title: 'Plan & Architect',
      summary:
        'I define the architecture, data flow, and edge cases before using AI to keep every build focused and structured.',
    },
    {
      num: '02',
      icon: 'fa-solid fa-code',
      title: 'Generate & Iterate',
      summary:
        'I use AI to speed up repetitive setup, UI prototypes, and test cases while keeping full control over core logic.',
    },
    {
      num: '03',
      icon: 'fa-solid fa-shield-halved',
      title: 'Review & Refine',
      summary:
        'I review, test, and refine generated code for security, accessibility, and maintainability—shipping only what I understand.',
    },
  ],
  auditSamples: [
    {
      key: 'php',
      label: 'PHP',
      draft:
        "$id = $_GET['id'];\n$res = mysqli_query($conn, \"SELECT * FROM users WHERE id = $id\");\necho json_encode(mysqli_fetch_assoc($res));",
      reviewed:
        "$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);\nif (!$id) { http_response_code(400); exit; }\n$stmt = $pdo->prepare('SELECT id, name, role FROM users WHERE id = ?');\n$stmt->execute([$id]);\necho json_encode($stmt->fetch(PDO::FETCH_ASSOC));",
      takeaway:
        'Replaces raw SQL interpolation and SELECT * with typed input validation, prepared statements, and explicit columns.',
    },
    {
      key: 'mysql',
      label: 'MySQL',
      draft:
        "SELECT * FROM orders\nWHERE status = 'pending'\nORDER BY created_at DESC;",
      reviewed:
        "SELECT id, total_cents, created_at\nFROM orders\nWHERE tenant_id = ? AND status = 'pending'\nORDER BY created_at DESC\nLIMIT 50;",
      takeaway:
        'Replaces unbounded SELECT * with explicit columns, tenant-scoped parameterized filtering, and a LIMIT 50 cap ready for composite indexing.',
    },
    {
      key: 'js',
      label: 'JavaScript',
      draft:
        "fetch('/api/orders.php')\n  .then(res => res.json())\n  .then(data => renderOrders(data));",
      reviewed:
        "try {\n  const res = await fetch('/api/orders.php');\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  renderOrders(await res.json());\n} catch { showInlineError('Could not load orders.'); }",
      takeaway:
        'Guards against HTTP 4xx/5xx responses and silent network failures with explicit status checks and an inline error state.',
    },
    {
      key: 'css',
      label: 'CSS',
      draft:
        ".cta-btn {\n  background: #ffd700; color: #ffffff;\n  padding: 8px 14px; border-radius: 99px;\n}",
      reviewed:
        ".btn-primary {\n  background: var(--accent-gold); color: var(--text-on-gold);\n  min-height: 44px; padding: var(--space-2) var(--space-4);\n  border-radius: var(--radius-sm);\n}",
      takeaway:
        'Fixes failing white-on-gold contrast (to 9.5:1 AAA obsidian-on-gold), enforces 44px touch targets, and centralizes design tokens.',
    },
  ],
  skills: [
    {
      group: 'Frontend & UI',
      icon: 'fa-solid fa-layer-group',
      core: [
        { name: 'HTML5', logo: 'assets/vendor/tech/html5.svg', color: '#E34F26', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
        { name: 'CSS3', logo: 'assets/vendor/tech/css.svg', color: '#3B9EFF', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
        { name: 'JavaScript', logo: 'assets/vendor/tech/javascript.svg', color: '#F7DF1E', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
        { name: 'Bootstrap 5', logo: 'assets/vendor/tech/bootstrap.svg', color: '#A277FF', url: 'https://getbootstrap.com/' },
        { name: 'Three.js', logo: 'assets/vendor/tech/threedotjs.svg', color: '#F4F1EA', url: 'https://threejs.org/' },
      ],
      capabilities: [
        'Responsive & accessible UI (WCAG)',
        'Interactive 3D scenes & virtual workspaces',
        'Chart.js, DataTables & Leaflet maps',
      ],
    },
    {
      group: 'Backend & Database',
      icon: 'fa-solid fa-database',
      core: [
        { name: 'PHP', logo: 'assets/vendor/tech/php.svg', color: '#8E92D6', url: 'https://www.php.net/' },
        { name: 'MySQL', logo: 'assets/vendor/tech/mysql.svg', color: '#5AA0D6', url: 'https://www.mysql.com/' },
        { name: 'cURL', logo: 'assets/vendor/tech/curl.svg', color: '#5BB5E6', url: 'https://curl.se/' },
      ],
      capabilities: [
        'REST APIs, payment gateways & prepared SQL',
        'Authentication, RBAC & SMTP notifications',
        'File upload validation & WebP optimization',
      ],
    },
    {
      group: 'Tools & Server',
      icon: 'fa-solid fa-plug',
      core: [
        { name: 'Git', logo: 'assets/vendor/tech/git.svg', color: '#F05032', url: 'https://git-scm.com/' },
        { name: 'GitHub', logo: 'assets/vendor/tech/github.svg', color: '#F4F1EA', url: 'https://github.com/' },
        { name: 'Composer', logo: 'assets/vendor/tech/composer.svg', color: '#C89B6E', url: 'https://getcomposer.org/' },
        { name: 'Apache', logo: 'assets/vendor/tech/apache.svg', color: '#E85D63', url: 'https://httpd.apache.org/' },
      ],
      capabilities: [
        'Git version control & Composer packages',
        'Apache .htaccess routing & header hardening',
        'HMAC webhooks, QR, PDF & Excel exports',
      ],
    },
  ],
  experience: [
    {
      period: 'Current',
      isCurrent: true,
      role: 'Web Developer',
      org: 'ImagineTech Solutions · Partnership',
      summary:
        'I build, maintain, and harden production PHP/MySQL web apps, reviewing architecture, access controls, and code quality before deployment.',
      projects: [
        { label: 'CheckApp', href: '#work', projectId: 'checkapp' },
        { label: 'Time M.A.N.', href: '#work', projectId: 'timeman' },
        { label: 'Mega Manpower', href: '#work', projectId: 'megamanpower' },
      ],
    },
  ],
  securityPractice: [
    {
      period: 'Hardening',
      title: 'OWASP Top 10',
      scope: 'Application & Server Defense',
      summary:
        'Defend production systems with prepared SQL, output escaping, RBAC, CSRF tokens, rate limits, MIME finfo checks, and Apache security headers.',
      highlights: ['SQLi & XSS', 'RBAC & CSRF', 'CSP & HSTS', 'Rate Limits', 'MIME finfo'],
    },
  ],
  education: [
    {
      period: '2021 - 2025',
      degree: 'B.S. in Information Technology',
      school: 'Baliwag Polytechnic College',
      summary:
        'Studied software engineering, relational database design, networking, and web systems architecture.',
      highlights: ['Web Systems', 'Relational Databases', 'UI Architecture'],
    },
  ],
  certifications: [
    {
      id: 'cisco-cybersecurity',
      period: '27 Nov 2024',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      credentialId: '9dc3608d-1553-41ed-8dcc-363cedd9969c',
      imageSrc: 'assets/images/certificates/cisco-cybersecurity.webp',
      imageWidth: 1200,
      imageHeight: 813,
      imageAlt: 'Cisco Networking Academy Introduction to Cybersecurity certificate awarded to Jenel Arandia',
    },
    {
      id: 'cisco-packet-tracer',
      period: '30 Apr 2024',
      title: 'Getting Started with Cisco Packet Tracer',
      issuer: 'Cisco Networking Academy',
      credentialId: 'f34939c8-9519-488f-a971-159d1f21da68',
      imageSrc: 'assets/images/certificates/cisco-packet-tracer.webp',
      imageWidth: 1200,
      imageHeight: 813,
      imageAlt: 'Cisco Networking Academy Getting Started with Cisco Packet Tracer certificate awarded to Jenel Arandia',
    },
    {
      id: 'simplilearn-javascript',
      period: '27 Dec 2026',
      title: 'JavaScript for Beginners',
      issuer: 'Simplilearn SkillUp',
      credentialId: '11216010',
      imageSrc: 'assets/images/certificates/simplilearn-javascript.webp',
      imageWidth: 1200,
      imageHeight: 848,
      imageAlt: 'Simplilearn SkillUp JavaScript for Beginners certificate awarded to Jenel V. Arandia',
    },
    {
      id: 'simplilearn-programming',
      period: '27 Dec 2026',
      title: 'Programming Fundamentals',
      issuer: 'Simplilearn SkillUp',
      credentialId: '11217209',
      imageSrc: 'assets/images/certificates/simplilearn-programming.webp',
      imageWidth: 1200,
      imageHeight: 848,
      imageAlt: 'Simplilearn SkillUp Programming Fundamentals certificate awarded to Jenel V. Arandia',
    },
    {
      id: 'simplilearn-css',
      period: '27 Dec 2026',
      title: 'Introduction to CSS',
      issuer: 'Simplilearn SkillUp',
      credentialId: '11215419',
      imageSrc: 'assets/images/certificates/simplilearn-css.webp',
      imageWidth: 1200,
      imageHeight: 848,
      imageAlt: 'Simplilearn SkillUp Introduction to CSS certificate awarded to Jenel V. Arandia',
    },
    {
      id: 'simplilearn-html',
      period: '27 Dec 2026',
      title: 'Introduction to HTML',
      issuer: 'Simplilearn SkillUp',
      credentialId: '11215245',
      imageSrc: 'assets/images/certificates/simplilearn-html.webp',
      imageWidth: 1200,
      imageHeight: 848,
      imageAlt: 'Simplilearn SkillUp Introduction to HTML certificate awarded to Jenel V. Arandia',
    },
  ],
};

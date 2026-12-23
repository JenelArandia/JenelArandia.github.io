<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

return [
    'site' => [
        'name' => 'Jenel Arandia',
        'initials' => 'JA',
        'role' => 'AI-Assisted Web Developer',
        'title' => 'Jenel Arandia — AI-Assisted Web Developer',
        'description' => 'Minimal portfolio of Jenel Arandia, an AI-assisted web developer building reliable, accessible web applications grounded in HTML, CSS, JavaScript, PHP, and SQL.',
        'email' => 'hello@jenelarandia.dev',
    ],
    'hero' => [
        'headline' => 'Fast delivery with AI. Engineered on fundamentals.',
        'lead' => 'I build clean, maintainable web applications with HTML, CSS, JavaScript, PHP, and SQL—using AI tools to accelerate prototyping and testing while reviewing every line for security, contrast, and correctness.',
        'portraitSrc' => 'assets/images/profile.jpg',
        'portraitAlt' => 'Portrait of Jenel Arandia',
        'portraitTag' => 'Web Developer',
        'metrics' => [
            ['num' => '01', 'label' => 'Accessible, responsive UI'],
            ['num' => '02', 'label' => 'Reviewed, secure code'],
            ['num' => '03', 'label' => 'AI-accelerated iteration'],
        ],
    ],
    'partner' => [
        'eyebrow' => 'In Partnership With',
        'name' => 'ImagineTech Solutions',
        'summary' => 'Custom software development and digital platform engineering.',
        'url' => 'https://imaginetech.solutions/',
        'logoSrc' => 'assets/images/partners/imaginetech.png',
        'logoAlt' => 'ImagineTech Solutions logo',
    ],
    'filters' => [
        ['key' => 'all', 'label' => 'All'],
        ['key' => 'healthtech', 'label' => 'HealthTech'],
        ['key' => 'productivity', 'label' => 'Productivity'],
        ['key' => 'recruitment', 'label' => 'Recruitment'],
    ],
    'projects' => [
        [
            'id' => 'checkapp',
            'category' => 'healthtech',
            'categoryLabel' => 'HealthTech',
            'modalCategory' => 'HealthTech Platform',
            'domain' => 'checkapp.now',
            'title' => 'CheckApp',
            'modalTitle' => 'CheckApp',
            'summary' => 'Digital health and telemedicine platform connecting patients, licensed doctors, and healthcare facilities for online appointments and health record tracking.',
            'url' => 'https://checkapp.now/',
            'imageSrc' => 'assets/images/projects/checkapp.png',
            'imageAlt' => 'CheckApp digital health and appointment platform preview',
            'problem' => 'Patients, doctors, and clinics need a single place to schedule consultations and keep medical visits organized without long clinic queues.',
            'solution' => 'Supports multi-role accounts (patients, practitioners, and healthcare facilities), online and face-to-face appointment booking, and personal health record tracking.',
            'ai' => 'Delivered with clean UI hierarchy and AI-assisted iteration—manually verified for responsive forms, role flows, and accessible contrast.',
        ],
        [
            'id' => 'timeman',
            'category' => 'productivity',
            'categoryLabel' => 'Productivity',
            'modalCategory' => 'Productivity & Time Tracking',
            'domain' => 'timeman.works',
            'title' => 'Time M.A.N.',
            'modalTitle' => 'Time M.A.N. (Time Manager & Noter)',
            'summary' => 'Web-based time manager and noter for individuals and remote teams to log work hours, track task priorities, and monitor schedules and reports.',
            'url' => 'https://timeman.works/index.php',
            'imageSrc' => 'assets/images/projects/timeman.png',
            'imageAlt' => 'Time M.A.N. web time-tracking and productivity platform preview',
            'problem' => 'Remote teams, freelancers, and managers need browser-based time logging and task visibility without installing desktop trackers or extensions.',
            'solution' => 'Provides web-based work-hour logging, task priority monitoring, company department/schedule settings, and productivity reporting.',
            'ai' => 'Built in partnership with ImagineTech Solutions, combining structured PHP/web workflows with AI-accelerated UI refinement and manual QA.',
        ],
        [
            'id' => 'megamanpower',
            'category' => 'recruitment',
            'categoryLabel' => 'Recruitment',
            'modalCategory' => 'Recruitment & Applicant Portal',
            'domain' => 'megamanpower.app',
            'title' => 'Mega Manpower Portal',
            'modalTitle' => 'Mega Manpower Portal',
            'summary' => 'Recruitment and applicant portal enabling jobseekers to register, manage profiles and documents, and track local and overseas job applications.',
            'url' => 'https://megamanpower.app/',
            'imageSrc' => 'assets/images/projects/Migs.png',
            'imageAlt' => 'Mega Manpower applicant and recruitment portal preview',
            'problem' => 'Jobseekers applying for local and overseas roles need a clear digital gateway to manage profiles, submit documents, and monitor application status.',
            'solution' => 'Centralizes applicant sign-up, control panel profile management, job lookup across industries, and real-time recruitment status tracking.',
            'ai' => 'Focused on mobile usability, clean form validation, and fast AI-assisted iteration backed by thorough manual review.',
        ],
    ],
    'workflow' => [
        [
            'num' => '01',
            'title' => 'Define Structure & Rules First',
            'summary' => 'Before prompting, I map the data flow, visual hierarchy, and edge cases so AI generates code inside clear boundaries.',
        ],
        [
            'num' => '02',
            'title' => 'Iterate Quickly on UI & Boilerplate',
            'summary' => 'I use AI assistants to scaffold repetitive markup, responsive layouts, and test cases rapidly, keeping focus on real logic.',
        ],
        [
            'num' => '03',
            'title' => 'Audit, Simplify & Verify Manually',
            'summary' => 'Every diff is inspected for contrast, SQL/XSS safety, dead states, and readability—removing anything I cannot explain from memory.',
        ],
    ],
    'skills' => [
        [
            'group' => 'Frontend & UI',
            'items' => ['Semantic HTML5', 'CSS Grid & Flexbox', 'Design Tokens', 'Vanilla JavaScript', 'WCAG Contrast & A11y'],
        ],
        [
            'group' => 'Backend & Data',
            'items' => ['PHP', 'MySQL & Prepared SQL', 'HTTP & REST APIs', 'CSRF & Input Validation'],
        ],
        [
            'group' => 'Workflow & AI',
            'items' => ['Git & Atomic Commits', 'AI Pair Programming', 'Prompt Specification', 'Manual Code Audits'],
        ],
    ],
];

const languages = {
  en: {
    subtitle: 'Automation Engineer / Backend Developer',
    location: 'Buenos Aires, Argentina',
    about: `Automation Engineer and Backend Developer with 2+ years of experience in high-availability environments. Currently building backend applications with PHP (Laravel) at Interplan S.A., building financial management tools with Laravel, Livewire, Tailwind CSS, JavaScript, MySQL, REST APIs, webhooks and Git-based workflows, while leveraging AI agents and CLI tools such as Opencode and Claude for scripting, automation, and rapid prototyping. Previously at Banco de la Naci\u00f3n Argentina, designed an automation ecosystem in Python and PowerShell that reduced manual processes by 80%, and orchestrated the migration of 500+ servers using Ansible and CI/CD pipelines. Expanding into Docker, AWS, and advanced DevOps practices.`,
    sections: {
      skills: 'skills',
      experience: 'experience',
      projects: 'projects',
    },
    experience: [
      {
        title: 'Backend Developer (PHP / Laravel)',
        company: 'Interplan S.A.',
        date: 'May 2026 \u2013 Present',
        bullets: [
          '<strong>Backend Development:</strong> Building financial management applications with PHP/Laravel (MVC), Livewire, Tailwind CSS, JavaScript and MySQL. Designed and implemented Banco Galicia payment and settlement integrations using REST APIs and webhooks.',
          '<strong>AI-Assisted Development:</strong> Leveraging AI agents and CLI tools such as Opencode and Claude for script generation, debugging, automation tasks, and rapid prototyping of solutions.',
          '<strong>Data & Collaboration:</strong> MySQL database management, automated query resolution, and source code management with Git (branching, PRs, code review) in a team environment.',
        ],
      },
      {
        title: 'Infrastructure & Automation Analyst',
        company: 'Banco de la Naci\u00f3n Argentina',
        date: 'May 2024 \u2013 May 2026',
        bullets: [
          '<strong>Critical Infrastructure Modernization & Orchestration:</strong> Led the national migration of 500+ Windows Server 2008 servers to virtualized environments on Hyper-V / Windows Server 2019. Implemented Ansible as the primary orchestration tool, replacing manual deployments with automated playbooks integrated into CI/CD pipelines, achieving configuration standardization and reduced deployment lead times.',
          '<strong>Process Automation:</strong> Developed an automation ecosystem using Python and PowerShell for operational management, resulting in an 80% reduction in manual control times and elimination of manual Excel data entry.',
          '<strong>Observability & Asset Management:</strong> Designed an automated audit tool in PowerShell for mass hardware discovery, centralizing equipment data and automating Excel report generation, eliminating on-site manual surveys.',
          '<strong>Networking & Infrastructure:</strong> Managed network incidents across nationwide branches, administering critical services (DHCP and DNS) to ensure business continuity.',
        ],
      },
    ],
    projects: [
      {
        name: 'PaymentHub',
        description: 'Laravel payment orchestration sandbox with idempotency, signed webhooks, durable workers, reconciliation and Livewire dashboard.',
        url: 'https://github.com/emmanuelmartindavid/paymenthub',
      },
      {
        name: 'VacancyRelay',
        description: 'Automated job discovery and evidence-based matching engine. Integrates public job feeds and employer APIs, deduplicates records, tailors resumes and delivers Telegram alerts through a monitored scheduler. Python, GitHub Actions and Cloudflare Workers. Private deployment; open-source release in preparation.',
        url: '/projects/vacancyrelay/',
      },
      {
        name: 'MigrationOps',
        description: 'Offline migration orchestration lab inspired by enterprise Windows Server migrations. Python, Ansible and SQLite: persistent checkpoints, explicit approval gates, simulated rollback and retry, bounded batch concurrency, audit trails and reproducible CI reports.',
        url: 'https://github.com/emmanuelmartindavid/ansible-windows-migration',
      },
      {
        name: 'SecureOps',
        description: 'Full-stack incident response lab with FastAPI, PostgreSQL, React and TypeScript. Implements role-based access, signed idempotent webhooks, concurrent workers, audit trails and Prometheus/Grafana observability. Validated by automated integration tests, dependency audits and container security scanning.',
        url: 'https://github.com/emmanuelmartindavid/devSecOps_lab',
      },
      {
        name: 'FleetAudit',
        description: 'PowerShell 7 hardware compliance automation lab with evidence validation, persistent audit history, hardware change detection, CSV/Excel reporting and an opt-in local Windows collector. Validated on Linux and Windows with a synthetic scenario of 2,000 devices and 4,000 observations.',
        url: 'https://github.com/emmanuelmartindavid/Auditoria-Hardware-Sucursales',
      },
      {
        name: 'MailFlow',
        description: 'Python and PyQt5 desktop workflow automation lab: migration email previews, versioned templates, SQLite replay protection, optional draft-only classic Outlook adapter and tested Windows executable. Synthetic recipients only.',
        url: 'https://github.com/emmanuelmartindavid/email-task-automation',
      },
    ],
    footer: 'Built with Astro.',
    langLabel: 'ES',
    viewProject: 'View on GitHub',
  },
  es: {
    subtitle: 'Automation Engineer / Backend Developer',
    location: 'Buenos Aires, Argentina',
    about: `Automation Engineer y Backend Developer con 2+ a\u00f1os de experiencia en entornos de alta disponibilidad. Actualmente desarrollo aplicaciones backend con PHP (Laravel) en Interplan S.A., desarrollando herramientas de gestión financiera con Laravel, Livewire, Tailwind CSS, JavaScript, MySQL, APIs REST, webhooks y Git, aprovechando agentes de AI y herramientas CLI como Opencode y Claude para scripting, automatizaciones y prototipado r\u00e1pido. Previamente en Banco de la Naci\u00f3n Argentina, dise\u00f1\u00e9 un ecosistema de automatizaci\u00f3n en Python y PowerShell que redujo los procesos manuales en un 80%, y orquest\u00e9 la migraci\u00f3n de m\u00e1s de 500 servidores utilizando Ansible y pipelines CI/CD. Expandi\u00e9ndome hacia Docker, AWS y pr\u00e1cticas avanzadas de DevOps.`,
    sections: {
      skills: 'skills',
      experience: 'experiencia',
      projects: 'proyectos',
    },
    experience: [
      {
        title: 'Desarrollador Backend (PHP / Laravel)',
        company: 'Interplan S.A.',
        date: 'Mayo 2026 \u2013 Presente',
        bullets: [
          '<strong>Desarrollo Backend:</strong> Desarrollo de sistemas de gestión financiera con PHP/Laravel (MVC), Livewire, Tailwind CSS, JavaScript y MySQL. Diseñé e implementé integraciones de pagos y rendiciones con Banco Galicia mediante APIs REST y webhooks.',
          '<strong>Desarrollo Asistido por AI:</strong> Uso de agentes de AI y herramientas CLI como Opencode y Claude para generaci\u00f3n de scripts, debugging, tareas de automatizaci\u00f3n y prototipado r\u00e1pido de soluciones.',
          '<strong>Datos & Colaboraci\u00f3n:</strong> Gesti\u00f3n de bases de datos MySQL, resoluci\u00f3n automatizada de consultas y gesti\u00f3n de c\u00f3digo fuente con Git (ramas, PRs, code review) en equipo.',
        ],
      },
      {
        title: 'Analista de Infraestructura y Automatizaci\u00f3n',
        company: 'Banco de la Naci\u00f3n Argentina',
        date: 'Mayo 2024 \u2013 Mayo 2026',
        bullets: [
          '<strong>Modernizaci\u00f3n y Orquestaci\u00f3n de Infraestructura Cr\u00edtica:</strong> Lider\u00e9 la migraci\u00f3n nacional de m\u00e1s de 500 servidores Windows Server 2008 a entornos virtualizados en Hyper-V / Windows Server 2019. Implement\u00e9 Ansible como herramienta principal de orquestaci\u00f3n, reemplazando despliegues manuales por playbooks automatizados integrados en pipelines CI/CD.',
          '<strong>Automatizaci\u00f3n de Procesos:</strong> Desarroll\u00e9 un ecosistema de automatizaci\u00f3n con Python y PowerShell para gesti\u00f3n operativa, logrando una reducci\u00f3n del 80% en tiempos de controles manuales y eliminaci\u00f3n de carga manual de datos en Excel.',
          '<strong>Observabilidad y Gesti\u00f3n de Activos:</strong> Dise\u00f1\u00e9 una herramienta de auditor\u00eda automatizada en PowerShell para relevamiento masivo de hardware, centralizando datos y generando reportes Excel autom\u00e1ticos, eliminando relevamientos presenciales.',
          '<strong>Networking e Infraestructura:</strong> Gestion\u00e9 incidencias de red en sucursales a nivel nacional, administrando servicios cr\u00edticos (DHCP y DNS) para asegurar la continuidad operativa.',
        ],
      },
    ],
    projects: [
      {
        name: 'PaymentHub',
        description: 'Laboratorio Laravel de orquestación de pagos con idempotencia, webhooks firmados, workers persistentes, conciliación y dashboard Livewire.',
        url: 'https://github.com/emmanuelmartindavid/paymenthub',
      },
      {
        name: 'VacancyRelay',
        description: 'Motor automatizado de búsqueda laboral y evaluación por evidencias. Integra feeds públicos y APIs de empresas, deduplica registros, adapta CVs y envía alertas por Telegram mediante un scheduler supervisado. Python, GitHub Actions y Cloudflare Workers. Despliegue privado; publicación open source en preparación.',
        url: '/es/projects/vacancyrelay/',
      },
      {
        name: 'MigrationOps',
        description: 'Laboratorio de orquestación de migraciones inspirado en migraciones empresariales de Windows Server. Python, Ansible y SQLite: checkpoints persistentes, aprobaciones explícitas, rollback y reintentos simulados, concurrencia acotada, auditoría y reportes reproducibles en CI.',
        url: 'https://github.com/emmanuelmartindavid/ansible-windows-migration',
      },
      {
        name: 'SecureOps',
        description: 'Laboratorio full-stack de gestión de incidentes con FastAPI, PostgreSQL, React y TypeScript. Incluye permisos por rol, webhooks firmados e idempotentes, workers concurrentes, auditoría y observabilidad con Prometheus y Grafana. Validado mediante pruebas de integración, auditoría de dependencias y escaneo de seguridad de contenedores.',
        url: 'https://github.com/emmanuelmartindavid/devSecOps_lab',
      },
      {
        name: 'FleetAudit',
        description: 'Laboratorio de auditoría de hardware en PowerShell 7 con validación de evidencias, historial persistente, detección de cambios, reportes CSV/Excel y recolector local opcional para Windows. Validado en Linux y Windows con un escenario sintético de 2.000 equipos y 4.000 observaciones.',
        url: 'https://github.com/emmanuelmartindavid/Auditoria-Hardware-Sucursales',
      },
      {
        name: 'MailFlow',
        description: 'Laboratorio de automatización de correos de migración con Python y PyQt5: vistas previas, plantillas versionadas, prevención de duplicados con SQLite, adaptador opcional de borradores de Outlook clásico y ejecutable Windows probado. Destinatarios sintéticos.',
        url: 'https://github.com/emmanuelmartindavid/email-task-automation',
      },
    ],
    footer: 'Construido con Astro.',
    langLabel: 'EN',
    viewProject: 'Ver en GitHub',
  },
} as const;

export type Lang = keyof typeof languages;
export default languages;

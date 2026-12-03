import type { Lang } from './ui-strings';

const root = 'https://github.com/emmanuelmartindavid';
const release = (repo: string) => `${root}/${repo}/releases/tag/v1.0.0`;
const asset = (repo: string, name: string) => `${root}/${repo}/releases/download/v1.0.0/${name}`;

type Evidence = { stack: string[]; metric: string; detail: string; release?: string; image?: string; imageAlt?: string; artifact?: string; artifactLabel?: string };
export const projectEvidence = (lang: Lang): Record<string, Evidence> => {
  const es = lang === 'es';
  return {
    SecureOps: {
      stack: ['FastAPI', 'PostgreSQL', 'React', 'Docker'],
      metric: es ? 'Laboratorio full-stack' : 'Full-stack lab',
      detail: es ? 'Webhooks firmados, control de acceso y observabilidad.' : 'Signed webhooks, access control and observability.',
      release: release('devSecOps_lab'),
      image: asset('devSecOps_lab', 'incident-workspace.png'),
      imageAlt: es ? 'Captura real del espacio de trabajo de incidentes de SecureOps' : 'Actual SecureOps incident workspace screenshot',
    },
    MigrationOps: {
      stack: ['Python', 'Ansible', 'SQLite'],
      metric: es ? '500 sucursales · 1.000 hosts' : '500 branches · 1,000 hosts',
      detail: es ? 'Simulación de migraciones, reintentos y rollback.' : 'Synthetic migration, retry and rollback exercise.',
      release: release('ansible-windows-migration'),
      artifact: asset('ansible-windows-migration', 'scale-report.json'),
      artifactLabel: es ? 'Reporte de escala' : 'Scale report',
    },
    FleetAudit: {
      stack: ['PowerShell', 'CIM', 'Excel'],
      metric: es ? '2.000 equipos · 4.000 observaciones' : '2,000 devices · 4,000 observations',
      detail: es ? 'Auditoría sintética con historial y reportes.' : 'Synthetic audit with history and reporting.',
      release: release('Auditoria-Hardware-Sucursales'),
      artifact: asset('Auditoria-Hardware-Sucursales', 'fleetaudit-scale.xlsx'),
      artifactLabel: es ? 'Reporte Excel' : 'Excel report',
    },
    MailFlow: {
      stack: ['Python', 'PyQt5', 'SQLite'],
      metric: es ? '5.000 borradores · 0 duplicados' : '5,000 drafts · 0 duplicates',
      detail: es ? 'Simulación local; reejecución sin duplicados.' : 'Local simulation; duplicate-free replay.',
      release: release('email-task-automation'),
      image: asset('email-task-automation', 'mailflow-preview.png'),
      imageAlt: es ? 'Captura real de la interfaz de vista previa de MailFlow' : 'Actual MailFlow desktop preview screenshot',
      artifact: asset('email-task-automation', 'MailFlow.exe'),
      artifactLabel: es ? 'Demo Windows (.exe sin firma)' : 'Windows demo (unsigned .exe)',
    },
    VacancyRelay: {
      stack: ['Python', 'GitHub Actions', 'Cloudflare Workers'],
      metric: es ? 'Evaluación por evidencias' : 'Evidence-based matching',
      detail: es ? 'Instancia privada; caso de estudio público.' : 'Private deployment; public case study.',
    },
  };
};

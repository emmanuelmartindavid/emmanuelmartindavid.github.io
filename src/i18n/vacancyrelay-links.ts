// Keep the repository destination in one place for the future public release.
export const vacancyRelayRepository = {
  url: 'https://github.com/emmanuelmartindavid/tech-job-search-private',
  visibility: 'private',
} as const;

export const repositoryLabel = (lang: 'en' | 'es') =>
  vacancyRelayRepository.visibility === 'private'
    ? (lang === 'es' ? 'GitHub (repositorio privado)' : 'GitHub (private repository)')
    : (lang === 'es' ? 'Ver repositorio en GitHub' : 'View repository on GitHub');

export const repositoryNote = (lang: 'en' | 'es') =>
  vacancyRelayRepository.visibility === 'private'
    ? (lang === 'es' ? 'Acceso limitado a usuarios autorizados. Versión pública en preparación.' : 'Access limited to authorized users. Public release in preparation.')
    : '';

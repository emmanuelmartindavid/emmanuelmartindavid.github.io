// Keep project repository metadata in one place. When the sanitized public
// repository exists, update this URL and visibility together.
export const vacancyRelayRepository = {
  url: 'https://github.com/emmanuelmartindavid/tech-job-search-private',
  visibility: 'private' as 'private' | 'public',
};

export function vacancyRelayGitHubLabel(lang: 'en' | 'es') {
  if (vacancyRelayRepository.visibility === 'public') return lang === 'es' ? 'Ver en GitHub' : 'View on GitHub';
  return lang === 'es' ? 'GitHub (repositorio privado)' : 'GitHub (private repository)';
}

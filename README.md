# Emmanuel Martin — Engineering portfolio

Bilingual static Astro portfolio for backend development and automation engineering.

## Development

Run `npm ci`, then `npm run dev` or `npm run build`.

The GitHub Pages pipeline fetches the two screenshots from the verified public v1.0.0 project releases into public/evidence before building. For equivalent local preview, download these release assets into that directory:

- secureops.png: https://github.com/emmanuelmartindavid/devSecOps_lab/releases/download/v1.0.0/incident-workspace.png
- mailflow.png: https://github.com/emmanuelmartindavid/email-task-automation/releases/download/v1.0.0/mailflow-preview.png

## Validation

CI verifies bilingual case-study routes, public evidence links, canonical metadata and browser behavior at 390px, 768px and 1440px. Browser screenshots and a JSON quality report are uploaded as CI artifacts. Each tested page must stay below 500,000 decoded resource bytes and 12 subresources, with no third-party page-load requests. CI also runs axe-core automated WCAG A/AA rule checks and verifies all sitemap routes. These checks are not a formal accessibility certification or real-user performance measurement. The site uses system fonts without external font requests. Project metrics are explicitly synthetic lab results; professional experience remains separate from demonstration results.

Production deploys through GitHub Pages after the build and checks pass.

The homepage uses a career-first editorial layout with five consistently structured project rows and no project thumbnails. Full application screenshots remain in the relevant case studies, alongside the original release evidence.

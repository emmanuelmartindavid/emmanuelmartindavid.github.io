# Emmanuel Martin — Engineering portfolio

Bilingual static Astro portfolio for backend development and automation engineering.

## Development

Run `npm ci`, then `npm run dev` or `npm run build`.

The GitHub Pages pipeline fetches the two screenshots from the verified public v1.0.0 project releases into public/evidence before building. For equivalent local preview, download these release assets into that directory:

- secureops.png: https://github.com/emmanuelmartindavid/devSecOps_lab/releases/download/v1.0.0/incident-workspace.png
- mailflow.png: https://github.com/emmanuelmartindavid/email-task-automation/releases/download/v1.0.0/mailflow-preview.png

## Validation

CI verifies bilingual case-study routes, public evidence links, canonical metadata and browser behavior at 390px and 1440px. Browser screenshots are uploaded as CI artifacts. Project metrics are explicitly synthetic lab results; professional experience remains separate from demonstration results.

Production deploys through GitHub Pages after the build and checks pass.

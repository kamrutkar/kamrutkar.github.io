# Komal Amrutkar — Portfolio

Personal portfolio for Komal Amrutkar, Frontend Developer / UI/UX Engineer.

Built with **Next.js (App Router)**, **React**, **TypeScript** and **Tailwind CSS**, and deployed on **Vercel**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Requires Node.js 20.9 or newer.

## Editing content

All site text lives in [`src/data/profile.ts`](src/data/profile.ts): bio, skills, experience, projects, education and links.

## Résumé

- Source: [`resume/resume.html`](resume/resume.html)
- Published PDF: `public/Komal_Amrutkar_Resume.pdf`

To regenerate the PDF after editing the HTML, print it with headless Chrome and copy it into `public/`:

```bash
chrome --headless=new --no-pdf-header-footer --print-to-pdf=resume/Komal_Amrutkar_Resume.pdf resume/resume.html
cp resume/Komal_Amrutkar_Resume.pdf public/
```

## Docs

- Product requirements: [`docs/PRD.md`](docs/PRD.md)

The previous version of this site is preserved under the git tag `legacy-v1`.

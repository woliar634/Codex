# Woliar Rahman — Research Portfolio

A responsive academic/research portfolio for Woliar Rahman, centered on Computational Materials Science while preserving previous engineering, robotics, power, embedded, and quantum-computing work.

## Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- Git/GitHub
- Optional deployment: GitHub Pages, Netlify, or Vercel

No framework or build step is required.

## Folder structure

```text
woliar-portfolio/
├── index.html
├── about.html
├── research.html
├── thesis.html
├── projects.html
├── cv.html
├── contact.html
├── assets/
│   ├── style.css
│   ├── script.js
│   ├── images/
│   └── documents/
└── README.md
```

## Run locally

### Option 1 — VS Code Live Server

1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Option 2 — Python

From the project directory:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

## Replace these placeholders

Search the project for:

- `YOUR_EMAIL`
- `YOUR_GITHUB`
- `YOUR_LINKEDIN`
- `YOUR_GOOGLE_SCHOLAR`
- `YOUR_ORCID`
- `YOUR_CV.pdf`

Also replace the sample project descriptions and any placeholder research figures with your real materials.

## Adding your existing records

Use:

```text
assets/
├── documents/
│   ├── cv.pdf
│   ├── thesis-proposal.pdf
│   ├── lab-reports/
│   └── certificates/
└── images/
    ├── thesis/
    ├── projects/
    └── presentations/
```

For a large archive, do not put every document directly on the homepage. Keep the homepage curated and expose the full archive through Projects / Research / Documents sections.

## GitHub deployment

```bash
git init
git add .
git commit -m "Initial research portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Then enable GitHub Pages from the repository settings.

## Next upgrade path

1. Replace placeholders with real identity links.
2. Add your CV PDF.
3. Add real thesis figures/results.
4. Add project detail pages.
5. Add a publications/research-notes section.
6. Add a custom domain.
7. If needed later, migrate to Next.js for a larger research archive.

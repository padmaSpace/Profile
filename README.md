# Padma — ETL & Data Integration Engineer Portfolio

An **Editorial Minimal** portfolio website built with semantic HTML, vanilla CSS, and lightweight JavaScript—designed for Padma's 4 years of enterprise SQL development, Alteryx Designer workflow automation, Automic job scheduling, and production data operations.

## Structure

```text
Profile/
├── index.html          # Semantic editorial markup & print-friendly resume view
├── css/
│   └── styles.css      # Warm ivory design system, Newsreader/DM Sans/JetBrains Mono typography
├── js/
│   ├── data.js         # Single editable data file for profile links, case studies, skills & notes
│   └── app.js          # Interactive drawer, field notes modal, skill filters & scroll-spy
└── assets/             # Custom editorial technical illustrations
```

## Customizing Content

Open [`js/data.js`](js/data.js) to update:
- `profile.email`, `profile.linkedinUrl`, and `profile.education`
- `caseStudies` (pipeline stages, context, and contributions)
- `skills` and `fieldNotes`

## Local Preview

Serve the repository root with any static server, for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
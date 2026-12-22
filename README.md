# Padma — Portfolio Website

An **Editorial Minimal** portfolio built with semantic HTML, vanilla CSS, and lightweight JavaScript, highlighting Padma's 4 years of experience as an Information Technology Analyst working with SQL, Alteryx Designer, Automic Automation, SSIS, DbVisualizer, and production support.

## Structure

```text
Profile/
├── index.html          # Portfolio layout & print-friendly resume view
├── css/
│   └── styles.css      # Warm ivory editorial design system
├── js/
│   ├── data.js         # Editable data file for profile links, projects, skills & notes
│   └── app.js          # Interactive project drawer, work notes modal & skill filters
└── assets/             # Editorial illustrations
```

## Customizing Content

Open [`js/data.js`](js/data.js) to update:
- `profile.email`, `profile.linkedinUrl`, and `profile.education`
- `caseStudies` (project details, steps, and responsibilities)
- `skills` and `fieldNotes`
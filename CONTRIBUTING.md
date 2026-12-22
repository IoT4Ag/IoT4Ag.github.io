# Contributing to IoT4Ag

Thanks for helping improve IoT4Ag! Typo fixes, clearer instructions, new simulators and whole new labs are all welcome.

## Quick fixes

For a small text change, open the file on GitHub, click the pencil icon and submit a pull request. Lab content lives in [`src/content/labs/`](src/content/labs).

## Working locally

Requires Node.js 22.12 or newer (see `.nvmrc`).

```bash
git clone https://github.com/IoT4Ag/IoT4Ag.github.io.git
cd IoT4Ag.github.io
npm install
npm start            # http://localhost:4000/
```

Before opening a pull request, run:

```bash
npm run check        # type-check
npm run build        # make sure the site builds
```

## Writing a lab

Each lab is one MDX file. The frontmatter drives the lab card, the hero, the materials checklist and the quiz:

```yaml
---
title: PAR & Soil Moisture Sensors
number: '6'
order: 6
summary: One sentence shown on lab cards.
track: Sensing            # Foundations | Sensing | Actuation | Data | Capstone
duration: ~2 hours
level: Intermediate       # Beginner | Intermediate | Advanced
skills: [Analog input, Functions]
goals:
  - What learners will be able to do
materials:
  - Items for the "Before you start" checklist
quiz:
  - q: Question text
    options: [A, B, C]
    answer: 1             # index of the correct option
    explain: Shown after answering
---
```

These components can be used in any lab without importing them:

| Component | Example |
| --- | --- |
| Callout | `<Callout type="tip">…</Callout>` (`note`, `tip`, `warning`, `deliverable`, `concept`) |
| Steps | `<Steps>` wrapping a numbered list |
| SensorSim | `<SensorSim mode="smartpot" />` (`thermostat`, `distance`, `lab6`, `lab7`, `smartpot`) |
| FitStudio | `<FitStudio mode="calibration" />` (`accuracy`, `calibration`) |
| DashboardDemo | `<DashboardDemo />` |
| TempConverter | `<TempConverter />` or `<TempConverter raw />` |
| OddEvenTester, PasswordSim | `<OddEvenTester />`, `<PasswordSim />` |

Put images in `src/assets/images/learning-modules/<Lab>/` and reference them with a relative Markdown path. They are optimized automatically.

## Style

- Write for a general audience of beginners. Avoid course-specific dates, grading or platform references.
- Keep internal links base-path aware with the `url()` helper from `src/lib/site.ts`.
- Use the existing design tokens in `src/styles/global.css` rather than hard-coded colors.

## Deployment

Every push to `main` is built and published to <https://iot4ag.github.io/> by GitHub Actions.

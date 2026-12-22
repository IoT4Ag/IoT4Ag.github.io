# IoT4Ag · UC Davis

_Learn the Internet of Things by building smart agriculture systems._

[![Live Site](https://img.shields.io/badge/GitHub%20Pages-live-022851)](https://ucdavis-agtech-lab.github.io/IoT4Ag/)
[![Deploy](https://github.com/UCDavis-AgTech-Lab/IoT4Ag/actions/workflows/deploy.yml/badge.svg)](https://github.com/UCDavis-AgTech-Lab/IoT4Ag/actions/workflows/deploy.yml)

A free, hands-on, interactive set of labs on the Internet of Things for agriculture and the environment, from UC Davis Biological & Agricultural Engineering. Learners go from their first visual program on a Parallax Propeller Activity Board WX to a self-regulating smart pot.

**Live site:** <https://ucdavis-agtech-lab.github.io/IoT4Ag/>

## Features

- **11 step-by-step labs** in five tracks: Foundations, Sensing, Actuation, Data and Capstone
- **In-browser simulators** for sensors, control loops, calibration curves and dashboards
- **Interactive board explorer** with a "find the part" game
- **Knowledge checks**, materials checklists and progress tracking (saved in the browser)
- **Search** (<kbd>Ctrl</kbd>+<kbd>K</kbd>), light/dark theme, image zoom, print-friendly pages

## Tech stack

[Astro](https://astro.build) + TypeScript + MDX, plain CSS (UC Davis Aggie Blue `#022851` and Aggie Gold `#FFBF00`), deployed to GitHub Pages with GitHub Actions.

## Local development

Requires Node.js 22.12 or newer.

```bash
npm install
npm start          # http://localhost:4000/IoT4Ag/
npm run build      # production build into dist/
npm run check      # type-check
```

## Project structure

```
src/
├── content/labs/      # one .mdx file per lab (frontmatter: title, track, goals, quiz…)
├── components/        # layout pieces, MDX helpers (Callout, Steps)
│   └── widgets/       # interactive simulators used inside labs
├── pages/             # routes: home, labs, hardware, playground, about, resources, faq
├── lib/               # site config, simulator models, board data, progress storage
├── styles/global.css  # design system
└── assets/images/     # optimized at build time
```

### Editing a lab

Open `src/content/labs/lab-XX.mdx`. Write Markdown as usual. Components such as `<Callout type="tip">`, `<Steps>`, `<SensorSim mode="smartpot" />` or `<FitStudio mode="calibration" />` can be used directly, without imports. Pushing to `main` redeploys the site automatically.

## Contributing

Issues and pull requests are welcome.

## Acknowledgements

- UC Davis Department of Biological & Agricultural Engineering
- Parallax Inc. for BlocklyProp Solo and the Activity Board WX

<div align="center">

<img src="src/assets/images/logos/Home_Page_Logo.png" alt="IoT4Ag logo" width="96" />

# IoT4Ag · UC Davis

**Learn the Internet of Things by building smart agriculture systems.**

[![Live site](https://img.shields.io/badge/site-iot4ag.github.io-022851?logo=githubpages&logoColor=FFBF00)](https://iot4ag.github.io/)
[![Deploy](https://github.com/IoT4Ag/IoT4Ag.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/IoT4Ag/IoT4Ag.github.io/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-FFBF00)](LICENSE)
[![Built with Astro](https://img.shields.io/badge/built%20with-Astro-BC52EE?logo=astro&logoColor=white)](https://astro.build)

[**Open the site →**](https://iot4ag.github.io/)

</div>

---

IoT4Ag is a free, hands-on and interactive set of labs on the Internet of Things for agriculture and the environment, from UC Davis Biological & Agricultural Engineering. Learners go from their first visual program on a Parallax Propeller Activity Board WX to a self-regulating smart pot that senses temperature, humidity, light and soil moisture and drives a fan, window, grow lamp and pump.

No prior programming or electronics experience is needed.

## What's inside

| | |
| --- | --- |
| **11 labs, 5 tracks** | Foundations → Sensing → Actuation → Data → Capstone |
| **In-browser simulators** | Control loops, a smart-pot "control room", calibration and accuracy curve fitting, live dashboards |
| **Board explorer** | Clickable Activity Board WX with a "find the part" game |
| **Learning aids** | Knowledge checks, materials checklists, reading progress and lab completion tracking |
| **Polish** | Instant search (<kbd>Ctrl</kbd>+<kbd>K</kbd>), light/dark theme, image zoom, print-friendly pages, mobile layout |

### The labs

| # | Lab | Track |
| --- | --- | --- |
| 1 | Getting Started with BlocklyProp Solo | Foundations |
| 2 | Programming Basics with Blockly | Foundations |
| 3 | Temperature Converter & Password Evaluator | Foundations |
| 4 | Temperature & Humidity Sensor | Sensing |
| 5 | Laser Ping Sensor, Speaker & LED | Sensing |
| 6 | PAR & Soil Moisture Sensors | Sensing |
| 7 | Controlling Actuators | Actuation |
| 8A | Sensor Accuracy Evaluation | Data |
| 8B | Sensor Calibration | Data |
| 9 | Building an IoT Dashboard | Data |
| 10 | Capstone: The Smart Pot | Capstone |

## Development

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/IoT4Ag/IoT4Ag.github.io.git
cd IoT4Ag.github.io
npm install
npm start          # http://localhost:4000/
```

| Command | Does |
| --- | --- |
| `npm start` | Dev server with hot reload on port 4000 |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Type-check Astro and TypeScript files |

### Project structure

```
src/
├── content/labs/      # one .mdx file per lab
├── components/        # header, footer, search, cards, MDX helpers
│   └── widgets/       # interactive simulators used inside labs
├── pages/             # home, labs, hardware, playground, about, resources, faq, 404
├── lib/               # site config, simulator models, board data, progress storage
├── styles/global.css  # design system (Aggie Blue #022851, Aggie Gold #FFBF00)
└── assets/images/     # optimized at build time
```

Built with [Astro](https://astro.build), TypeScript and MDX, styled with plain CSS, and published to GitHub Pages by GitHub Actions on every push to `main`.

## Contributing

Found a typo or have an idea for a lab or simulator? See [CONTRIBUTING.md](CONTRIBUTING.md), or [open an issue](https://github.com/IoT4Ag/IoT4Ag.github.io/issues/new/choose).

## Team

- **Dr. Ali Moghimi**, faculty lead, Department of Biological and Agricultural Engineering, UC Davis
- **Mohammadreza Narimani**, lab materials & web development

## License

[MIT](LICENSE). Hardware names and BlocklyProp are trademarks of Parallax Inc.

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=0,15,20,25,30&height=220&section=header&text=Kataksh%20Cybertech&fontSize=50&fontColor=04040A&animation=fadeIn" width="100%" alt="Kataksh Cybertech" />

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&color=00F7FF&center=true&vCenter=true&width=760&height=55&lines=Interactive+cybersecurity+learning+hub;Roadmaps%2C+domains%2C+and+practice+range;Build+your+security+skills+one+module+at+a+time" alt="Interactive cybersecurity learning hub; Roadmaps, domains, and practice range; Build your security skills one module at a time" />

[![React](https://img.shields.io/badge/React-19-00F7FF?style=for-the-badge&logo=react&logoColor=04040A)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[![Stars](https://img.shields.io/github/stars/gowdavikas253-png/Master-Cybersecurity-From-Zero-To-Elite?style=for-the-badge&logo=github&color=00F7FF&labelColor=04040A)](https://github.com/gowdavikas253-png/Master-Cybersecurity-From-Zero-To-Elite/stargazers)
[![Issues](https://img.shields.io/github/issues/gowdavikas253-png/Master-Cybersecurity-From-Zero-To-Elite?style=for-the-badge&color=EB142D&labelColor=04040A)](https://github.com/gowdavikas253-png/Master-Cybersecurity-From-Zero-To-Elite/issues)

<img src="assets/hero.gif" alt="Kataksh Cybertech - Master Cybersecurity From Zero To Elite" width="100%" />

</div>

> [!WARNING]
> **Ethics & legal notice.** This repository is for **authorized security testing, education, and defensive learning only**. Testing systems without explicit written permission is illegal. All lab work here was done on intentionally vulnerable environments.

## Table of Contents

- [About](#about)
- [Purpose](#purpose)
- [What's Inside](#whats-inside)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Using the Learning Hub](#using-the-learning-hub)
- [Learning Philosophy](#learning-philosophy)
- [Ethics & Legal](#ethics--legal)

## About

**Kataksh Cybertech** is an interactive cybersecurity learning platform. It brings together learning roadmaps, security-domain overviews, a role mind map, a resource vault, and a simulated cyber range in one web application.

## Purpose

The project is intended to help learners explore cybersecurity topics and practice in an educational environment. Its modules cover learning paths, security roles and domains, curated resources, and simulated practice activities.

## What's Inside

| Module | What it provides | Source |
|:--|:--|:--|
| Hub | Central navigation and an overview of the learning modules | [`HubView.tsx`](src/pages/HubView.tsx) |
| Roadmaps | Beginner, guide, and elite learning-path views | [`RoadmapsView.tsx`](src/pages/RoadmapsView.tsx) |
| Domains | Deep dives into Red Team, Blue Team, DFIR, and GRC | [`DomainsView.tsx`](src/pages/DomainsView.tsx) |
| Mind Map | A visual taxonomy of cybersecurity roles | [`MindMapView.tsx`](src/pages/MindMapView.tsx) |
| Vault | A curated resource collection | [`VaultView.tsx`](src/pages/VaultView.tsx) |
| Cyber Range | A simulated environment for educational practice | [`CyberRangeView.tsx`](src/pages/CyberRangeView.tsx) |
| Privacy | Privacy policy and educational disclaimer | [`PrivacyPolicyView.tsx`](src/pages/PrivacyPolicyView.tsx) |

<img src="assets/divider.gif" width="100%" alt="" />

## Repository Structure

```text
.
├── design/                 # HTML design references
├── public/
│   ├── assets/aistudio/     # Public AI Studio assets
│   └── favicon.*
├── src/
│   ├── assets/images/       # Scenario and branding images
│   ├── components/          # Shared UI components
│   ├── data/                # Roadmap, domain, role, range, and vault data
│   ├── pages/               # Application views
│   ├── types/               # TypeScript types
│   ├── utils/               # Navigation and sound helpers
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

**Prerequisites:** Node.js and npm.

```bash
git clone https://github.com/gowdavikas253-png/Master-Cybersecurity-From-Zero-To-Elite.git
cd Master-Cybersecurity-From-Zero-To-Elite
npm install
npm run dev
```

The Vite development server is configured to use port `3000`. To create and preview a production build, run:

```bash
npm run build
npm run preview
```

The `.env.example` file contains `GEMINI_API_KEY` and `APP_URL` placeholders. Keep real credentials out of version control; confirm which runtime consumes these settings before configuring them.

> [!NOTE]
> Never commit your `.env` file or API keys. Keep secrets in the environment or secrets manager used by your deployment.

## Keyboard Shortcuts

| Shortcut | Action |
|:--|:--|
| `Ctrl/Cmd + K` | Open or close the command palette |
| `Ctrl/Cmd + M` | Toggle tactical audio |
| `Esc` | Close the command palette |

## Using the Learning Hub

Use the hub to navigate between the roadmaps, domains, mind map, resource vault, and cyber range. The command palette supports searching available views and actions. The roadmaps include beginner, guide, and elite modes; the domains view includes overview, Red Team, Blue Team, DFIR, and GRC sections.

<img src="assets/roadmap.gif" width="100%" alt="Animated five-phase learning roadmap" />

## Learning Philosophy

The project presents cybersecurity learning as a sequence of modules: *“From zero to elite, one module at a time.”* Use the simulated practice environment for education and defensive learning, not to test systems without explicit authorization.

## Ethics & Legal

Test only systems you own or have explicit written permission to assess. Follow responsible disclosure and applicable laws. The repository's learning content is intended for educational use in authorized environments.

<img src="assets/divider.gif" width="100%" alt="" />

<div align="center">

Built by **[@gowdavikas253-png](https://github.com/gowdavikas253-png)**

<sub>*The best way to learn security is to break things ethically.*</sub>

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=0,15,20,25,30&height=110&section=footer&animation=fadeIn" width="100%" alt="" />

</div>

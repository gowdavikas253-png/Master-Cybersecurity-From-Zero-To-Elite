<div align="center">

<img src="assets/hero.gif" alt="Kataksh Cybertech - Master Cybersecurity From Zero To Elite" width="100%"/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=3200&pause=900&color=00F7FF&center=true&vCenter=true&width=760&height=50&lines=Interactive+Cybersecurity+Knowledge+Hub;Career+Roadmaps+%C2%B7+Domains+%C2%B7+Cyber+Range;From+zero+to+elite%2C+one+module+at+a+time" alt="Typing animation"/>

<br/>

[![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-000000?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev)
[![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev)

![Stars](https://img.shields.io/github/stars/gowdavikas253-png/Master-Cybersecurity-From-Zero-To-Elite?style=for-the-badge&logo=github&color=00F7FF&labelColor=04040A)
![Last Commit](https://img.shields.io/github/last-commit/gowdavikas253-png/Master-Cybersecurity-From-Zero-To-Elite?style=for-the-badge&color=10B981&labelColor=04040A)
[![Report Bug](https://img.shields.io/badge/Report_Bug-EB142D?style=for-the-badge&labelColor=04040A)](https://github.com/gowdavikas253-png/Master-Cybersecurity-From-Zero-To-Elite/issues)

<!-- VERIFY: add your deployed URL, then uncomment
[![Live Demo](https://img.shields.io/badge/Live_Demo-00F7FF?style=for-the-badge&labelColor=04040A)](https://YOUR-DEPLOYMENT-URL)
-->

<img src="assets/divider.gif" width="100%" alt=""/>

</div>

## ⚡ Overview

**Kataksh Cybertech** is an interactive cybersecurity platform that takes learners from absolute beginner to advanced practitioner. It combines structured roadmaps, deep domain explorations, a role mind map, a curated resource vault and a virtual cyber range, all in a dark, keyboard-first interface.

<div align="center">
<img src="assets/roadmap.gif" width="100%" alt="Animated five-phase learning roadmap"/>
</div>

<!-- Add a real screenshot or GIF here once available:
<div align="center"><img src="docs/hub.png" width="90%" alt="Hub view"/></div>
-->

## ✨ Core Features

| Module | Description |
|:--|:--|
| 🏠 **Hub** | Central dashboard with quick access to every module |
| 🗺️ **Roadmaps** | Interactive learning paths from beginner to elite, with mode switching |
| 🎯 **Domains** | Deep dives into Red Team, Blue Team, DFIR, GRC and more |
| 🧠 **Mind Map** | Visual role taxonomy and skill relationship explorer |
| 🗄️ **Vault** | Curated, high-signal resources and tools |
| ⚔️ **Cyber Range** | Interactive virtual practice environment with audio feedback |
| ⌨️ **Command Palette** | Instant navigation with `Ctrl/Cmd + K` |
| 🔊 **Tactical Audio** | Optional synthesized sound effects for interactions |

<img src="assets/divider.gif" width="100%" alt=""/>

## 🛠️ Tech Stack

<!-- VERIFY: confirm versions against package.json -->
<details open>
<summary><b>Frontend</b></summary>

<br/>

- React 19 and TypeScript
- Vite
- Tailwind CSS
- Motion for animations and page transitions
- Lucide React icons

</details>

<details>
<summary><b>AI &amp; Backend</b></summary>

<br/>

- Google Gemini API (`@google/genai`)
- Express (optional server layer)
- `dotenv` for environment variables

</details>

<details>
<summary><b>Design System</b></summary>

<br/>

- Custom dark cyber theme with cyan, emerald and crimson accents
- JetBrains Mono, Plus Jakarta Sans and Syne fonts
- Material Symbols
- Responsive layout and keyboard accessibility

</details>

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ and npm (or pnpm). A Google Gemini API key is optional and only needed for AI features.

```bash
# Clone the repository
git clone https://github.com/gowdavikas253-png/Master-Cybersecurity-From-Zero-To-Elite.git
cd Master-Cybersecurity-From-Zero-To-Elite

# Install dependencies
npm install

# Configure environment (VERIFY: .env.example must exist)
cp .env.example .env
# then set GEMINI_API_KEY for AI features
```

```bash
npm run dev        # start the dev server (VERIFY: port in vite.config.ts)
npm run build      # production build
npm run preview    # preview the production build
```

> [!NOTE]
> Never commit your `.env` file or API keys. Make sure `.env` is listed in `.gitignore`.

## ⌨️ Keyboard Shortcuts

<!-- VERIFY: confirm each shortcut against the app -->
| Shortcut | Action |
|:--|:--|
| `Ctrl/Cmd + K` | Open the command palette |
| `Ctrl/Cmd + M` | Toggle tactical audio |
| `Esc` | Close modals and the palette |

## 📂 Project Structure

<!-- VERIFY: compare against your actual src/ tree -->
```text
├── design/                 # Design assets and references
├── src/
│   ├── components/         # Shared UI (Header, Footer, Command Palette)
│   ├── pages/
│   │   ├── HubView.tsx
│   │   ├── RoadmapsView.tsx
│   │   ├── DomainsView.tsx
│   │   ├── MindMapView.tsx
│   │   ├── VaultView.tsx
│   │   └── CyberRangeView.tsx
│   ├── data/               # Static content and roadmaps
│   ├── types/              # TypeScript definitions
│   ├── utils/              # Sound engine and helpers
│   ├── App.tsx
│   └── main.tsx
├── assets/                 # Animated README banners
├── index.html
├── package.json
├── vite.config.ts
└── .env.example
```

## ⚖️ Ethics & Legal

This project is for **education and authorised security testing only**. Test only systems you own or have written permission to assess, and follow responsible disclosure. The author accepts no responsibility for misuse.

## 🤝 Contributing

Contributions, issues and feature requests are welcome.

1. Fork the project
2. Create a branch: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m "Add amazing feature"`
4. Push: `git push origin feature/amazing-feature`
5. Open a pull request

## 📄 License

<!-- VERIFY: add a LICENSE file (e.g. MIT) and keep this line, or remove this section -->
See the [LICENSE](LICENSE) file for details.

<img src="assets/divider.gif" width="100%" alt=""/>

<div align="center">

Built by **[@gowdavikas253-png](https://github.com/gowdavikas253-png)**

<sub>*"The best way to learn security is to break things (ethically)."*</sub>

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,20,24&height=110&section=footer" width="100%" alt=""/>

</div>

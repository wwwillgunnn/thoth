# Thoth — Compliance & International Standards Chatbot

> Your compliance copilot for policies, controls and risk.

## Preview
<img width="1683" height="975" alt="image" src="https://github.com/user-attachments/assets/635277c1-968a-400f-a07a-299bb123bda4" />

## What the project is

Thoth is a conversational AI assistant that helps organisations navigate the complex landscape of compliance regulations and international standards. It provides instant, plain-language answers about policies, controls, and risk frameworks.

## Why it was built

Compliance documentation is dense, fragmented, and time-consuming to interpret. We built Thoth to give compliance officers, auditors, and business teams a single interface to ask questions in natural language and get accurate, context-aware answers — without digging through hundreds of pages of policy documents.

## How it works / features

- **Natural language Q&A** — Ask questions like "What regulations apply to my business?" or "Summarise this policy"
- **Policy comparison** — Compare frameworks such as GDPR and SOC 2 side by side
- **Risk checklists** — Generate vendor risk assessment templates on demand
- **Glass-ui chat interface** — Responsive, dark-themed UI with Egyptian-inspired design language

## Tech used

- [SolidJS](https://solidjs.com) — Reactive UI framework
- [SolidStart](https://start.solidjs.com) — Meta-framework for routing and SSR
- [Vite](https://vitejs.dev) — Build tool
- [TypeScript](https://typescriptlang.org) — Type safety
- [Cinzel](https://fonts.google.com/specimen/Cinzel) — Display font (Egyptian-inspired)
- [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) — Body font

---

## How to run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building

Solid apps are built with _presets_, which optimise your project for deployment to different environments.

By default, `npm run build` will generate a Node app that you can run with `npm start`. To use a different preset, add it to the `devDependencies` in `package.json` and specify in your `app.config.js`.

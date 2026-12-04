# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler
# Electron + React + TypeScript Desktop App

A desktop application built with **React**, **TypeScript**, **Vite**, and **Electron**.

## Tech Stack
- **Frontend:** React, TypeScript, Vite
- **Desktop Runtime:** Electron
- **Build & Transpilation:** Vite (`dist-react`), TypeScript Compiler (`dist-electron`)

## Project Structure
```text
├── dist-electron/         # Compiled Electron JS files (main.js, preload.cjs)
├── dist-react/            # Compiled React/Vite frontend bundle
├── public/                # Static public assets
├── src/
│   ├── electron/          # Electron main process, preload scripts & tsconfig.json
│   └── UI/                # React frontend components & styles
├── .env                   # Environment variables (ignored by Git)
└── package.json
```

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Create a `.env` file in the root directory and add your required keys:
```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

## Build & Run Workflow

### Step 1: Build the Frontend & Electron Files
Compile the React + TypeScript frontend (`dist-react`) and transpile the Electron TypeScript files (`dist-electron`):
```bash
npm run build:react
npm run build:electron
```
*(Note: Whenever you make changes inside `src/electron/`, re-run `npm run build:electron` before starting Electron.)*

### Step 2: Run in Development Mode
Open two separate terminals and run Vite and Electron in parallel:

**Terminal 1 — Start the Vite dev server:**
```bash
npm run dev:vite
```

**Terminal 2 — Launch the Electron window:**
```bash
npm run dev:electron
```

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run build:react` | Builds the React + TypeScript UI into `dist-react/` |
| `npm run build:electron` | Compiles `src/electron/` TypeScript files into `dist-electron/` |
| `npm run dev:vite` | Starts the local Vite development server |
| `npm run dev:electron` | Launches the Electron desktop application |

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

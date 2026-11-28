# PortHydro

A modern web application built with TypeScript and Node.js.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Project Structure](#project-structure)
- [Scripts](#scripts)
- [Environment Variables](#environment-variables)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**PortHydro** is a TypeScript-based Node.js project designed for modern, scalable web development. It provides a clean foundation for building production-ready applications with strong typing, modular architecture, and developer-friendly tooling.

---

## Features

- TypeScript for type-safe development
- Node.js backend with modern JavaScript patterns
- Modular, scalable project structure
- ESLint support for code quality
- Environment-based configuration
- Ready for CI/CD integration

---

## Tech Stack

| Layer        | Technology              |
|--------------|-------------------------|
| Language     | TypeScript              |
| Runtime      | Node.js (v18+)          |
| Package Mgr  | npm                     |
| Linting      | ESLint + TSLint         |
| IDE          | WebStorm / VS Code      |

---

## Getting Started

### Prerequisites

Make sure you have the following installed on your system:

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher
- [Git](https://git-scm.com/)

Verify installations:

```bash
node --version
npm --version
git --version
```

### Installation

1. **Clone the repository:**

```bash
git clone https://github.com/girishlade111/porthydro.git
cd porthydro
```

2. **Install dependencies:**

```bash
npm install
```

3. **Set up environment variables:**

```bash
cp .env.example .env
```

Edit `.env` and fill in the required values (see [Environment Variables](#environment-variables)).

### Running the App

**Development mode** (with hot reload):

```bash
npm run dev
```

**Production build:**

```bash
npm run build
npm start
```

---

## Project Structure

```
porthydro/
├── src/                  # Source TypeScript files
│   ├── index.ts          # Application entry point
│   ├── routes/           # Route definitions
│   ├── controllers/      # Request handlers
│   ├── services/         # Business logic
│   ├── models/           # Data models
│   └── utils/            # Utility functions
├── dist/                 # Compiled JavaScript output (auto-generated)
├── tests/                # Unit and integration tests
├── .env                  # Environment variables (not committed)
├── .env.example          # Example environment file
├── .gitignore            # Git ignore rules
├── package.json          # Project manifest
├── tsconfig.json         # TypeScript configuration
└── README.md             # Project documentation
```

---

## Scripts

| Command         | Description                                |
|-----------------|--------------------------------------------|
| `npm run dev`   | Start development server with hot reload   |
| `npm run build` | Compile TypeScript to JavaScript           |
| `npm start`     | Run compiled production build              |
| `npm test`      | Run test suite                             |
| `npm run lint`  | Run ESLint on source files                 |

---

## Environment Variables

Create a `.env` file in the root directory. Use `.env.example` as a template:

| Variable        | Description                     | Default       |
|-----------------|---------------------------------|---------------|
| `PORT`          | Port the server listens on      | `3000`        |
| `NODE_ENV`      | Application environment         | `development` |
| `DATABASE_URL`  | Database connection string      | -             |
| `API_KEY`       | External API key (if needed)    | -             |

---

## Contributing

Contributions are welcome! Follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please follow the [Conventional Commits](https://www.conventionalcommits.org/) specification for commit messages.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

> Built with TypeScript and Node.js by [girishlade111](https://github.com/girishlade111)

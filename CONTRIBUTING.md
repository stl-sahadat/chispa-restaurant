# Contributing to Chispa

Thank you for your interest in contributing to the Chispa codebase.

## Contents

- [Contributing to Chispa](#contributing-to-chispa)
  - [Contents](#contents)
  - [Code of Conduct](#code-of-conduct)
  - [Directory Structure](#directory-structure)
  - [Development Setup](#development-setup)
    - [Prerequisites](#prerequisites)
    - [Install & Run](#install--run)
    - [Verification](#verification)
  - [Pull Request Guidelines](#pull-request-guidelines)
  - [Documentation Standards](#documentation-standards)

## Code of Conduct

All contributors are expected to uphold the project standards defined in [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Directory Structure

```text
├── .github/           # Issue forms, PR template, and CI workflow
├── app/               # Next.js App Router pages and global styles
├── assets/            # README visual previews
├── components/        # Storefront UI sections and CRM studio components
├── data/              # Default restaurant catalog, hours, and schema helpers
├── docs/              # Technical architecture, data schema, and deploy docs
├── functions/api/     # Cloudflare Pages Functions REST handlers
├── lib/               # Shared client utilities and CRM telemetry client
└── public/            # Static WebP food photography, fonts, and loader layers
```

## Development Setup

### Prerequisites

- **Node.js**: v20 or v22 LTS
- **npm**: v10+

### Install & Run

```bash
git clone https://github.com/stl-sahadat/chispa-restaurant.git
cd chispa-restaurant
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification

Before opening a pull request, run both typechecking and static bundle export:

```bash
npm run typecheck
npm run build
```

## Pull Request Guidelines

1. Keep changes focused and modular; match existing Tailwind CSS v4 tokens and TypeScript interfaces.
2. Describe the problem, implementation, and manual verification steps in the PR template.
3. Include desktop and mobile screenshots for any visible UI update.
4. Never commit `.env` files, personal credentials, API tokens, or build artifacts (`out/`, `.next/`).

## Documentation Standards

- All project documentation and code comments follow clean, emoji-free technical formatting.
- Architectural or schema updates should update the corresponding files inside `docs/`.

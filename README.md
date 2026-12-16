# Developer Portfolio

A responsive developer portfolio for Huzaifa Mohammedsalih Ligsu, built with React, Vite, and Tailwind CSS v4.

## Overview

The portfolio presents professional profile information, technical skills, projects, achievements, education, and contact links in a modern single-page interface.

## Features

- Responsive layout for mobile, tablet, and desktop
- Profile, about, skills, projects, achievements, and education sections
- Social and CV download links
- Reusable React components
- Tailwind CSS v4 styling
- Optimized production builds with Vite

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS 4
- JavaScript (ES modules)
- Lucide React

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Customization

Portfolio content is managed in `src/data/content.js`.

- Update profile details, social links, and the CV path in `profile`
- Edit section content in `about`, `skillGroups`, `interests`, `projects`, `achievements`, and `education`
- Replace `public/cv.pdf` with your own CV if needed

The current CV is available at `public/cv.pdf`.

## Project Structure

```text
portfolio/
├── public/
│   └── cv.pdf
├── src/
│   ├── components/
│   ├── data/
│   │   └── content.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Production Build

Create the deployable build:

```bash
npm run build
```

The generated files are stored in `dist/`.

Preview the build locally:

```bash
npm run preview
```

## Deployment

This project can be deployed to Vercel, Netlify, GitHub Pages, or any static web host.

Use the following build configuration:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |

For GitHub Pages, configure the Vite `base` option if the site is hosted from a repository subpath.

## Author

**Huzaifa Mohammedsalih Ligsu**

- Email: [huzaifamaeruf@gmail.com](mailto:huzaifamaeruf@gmail.com)
- GitHub: [github.com/hu-maeruf](https://github.com/hu-maeruf)
- LinkedIn: [Huzaifa Mohammedsalih Ligsu](https://www.linkedin.com/in/huzaifa-mohammedsalih-ligsu-7189ba42b)

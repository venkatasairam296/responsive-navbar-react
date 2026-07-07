
# Responsive Navbar

[![React](https://img.shields.io/badge/React-19.2.7-61dafb?style=for-the-badge&logo=react&logoColor=ffffff)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.1.1-646cff?style=for-the-badge&logo=vite&logoColor=ffffff)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.2-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=ffffff)](https://tailwindcss.com/)

A minimal, reusable `Navbar` component built with React, Vite, and Tailwind CSS. This project demonstrates component composition, utility-first styling, and a responsive navigation layout with mobile and desktop states.

## Project Overview

This repository contains a small `Navbar` component that renders navigation links and a brand title. It includes example screenshots for desktop and mobile states and is designed as a starting point for building a responsive navigation bar in larger projects.

## Features

- Reusable `Navbar` component (`src/components/Navbar.jsx`)
- Navigation links rendered from an array
- Tailwind CSS utility classes for layout, spacing, and hover states
- Example screenshots for desktop and mobile states (open/closed mobile menu)

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- JavaScript

## How It Works

- The `Navbar` component maps an array of labels to anchor elements and uses Tailwind classes for styling.
- The project imports Tailwind in `src/index.css` and uses `@tailwindcss/vite` in `vite.config.js` for integration.
- The component is intentionally minimal so it can be extended with a mobile menu toggle or additional accessibility features.

## Screenshots

Desktop view:

![Desktop view](src/assets/desktop-view.png)

Mobile view (menu closed):

![Mobile closed](src/assets/mobile-closed-menu.png)

Mobile view (menu open):

![Mobile open](src/assets/mobile-open-menu.png)

> Note: screenshots are included in `src/assets`. Replace them with your own screenshots if you customize the component.

## Project Structure

```txt
responsive-navbar/
|-- index.html
|-- package.json
|-- README.md
|-- vite.config.js
|-- src/
	|-- main.jsx
	|-- index.css
	|-- components/
		|-- Navbar.jsx
	|-- assets/
		|-- desktop-view.png
		|-- mobile-closed-menu.png
		|-- mobile-open-menu.png
```

## How to Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the URL shown in the terminal.

## What I Learned

- How to structure a small, reusable React component
- Using Tailwind utility classes for rapid layout and styling
- How an invalid `className` token can affect editor tooling (and how to debug it)

## Future Improvements

- Add a mobile menu toggle and hamburger icon with keyboard accessibility
- Add ARIA attributes for improved screen-reader support
- Add unit or visual tests for the component
- Make the component configurable (active link, logo slot, link props)

---
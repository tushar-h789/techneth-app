# TechNeth CRM

A CRM dashboard with contact profiles, analytics, and productivity widgets.

## Features

- **Contact management:** Browse a contact list and view the selected contact's profile and analytics.
- **Productivity widgets:** Create, complete, and delete tasks, and use the chat widget.
- **Authentication:** Sign-in and sign-up pages using Supabase.
- **Responsive layout:** Multi-column desktop dashboard with separate mobile drawers for navigation and widgets.
- **Centralized state:** Redux Toolkit store with typed hooks.

## Tech stack

Redux Toolkit · Supabase · Next.js · React · Recharts · Tailwind CSS · TypeScript

## Getting started

```bash
git clone https://github.com/tushar-h789/techneth-app.git
cd techneth-app
npm install
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |

## Project Structure

```text
techneth-app/
├── app/  # Next.js App Router pages and layouts
├── components/  # Reusable UI components
├── data/  # Static and demo data
├── lib/  # Shared utilities and libraries
├── public/  # Static assets
├── services/  # API and application services
└── types/  # Shared TypeScript types
```

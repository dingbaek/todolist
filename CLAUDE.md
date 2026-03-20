# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

**Docker (Primary Environment)**
The project follows a "Docker First" philosophy for running the application.
- Start the development container: `docker-compose up`
- Rebuild the container after adding dependencies: `docker-compose up --build`

**Local Development**
- Start the development server (if avoiding Docker): `npm run dev`
- Build the production bundle: `npm run build`
- Run linting: `npm run lint`

**Prisma & Database Operations**
- Apply schema changes to the local SQLite database: `npx prisma db push`
- Generate Prisma Client after schema changes: `npx prisma generate`
- View the database GUI: `npx prisma studio`

## High-Level Architecture

This is a responsive personal productivity Web App built around Next.js App Router with an emphasis on mobile-first Tailwind CSS.

### Core Stack
- **Frontend**: Next.js (App Router), React, Tailwind CSS, Lucide-React for icons.
- **Backend**: Next.js Server Actions.
- **Database**: Prisma ORM with SQLite (locally persisting to `prisma/dev.db`). The singleton Prisma client resides in `lib/prisma.ts`.
- **AI Integration**: The `@google/generative-ai` SDK is leveraged for automatically generating weekly reports from work logs and tasks.

### Directory Structure & Responsibilities
- **`app/`**: Contains all Next.js App Router pages and features.
  - **`app/page.tsx`**: The main dashboard handling ToDos and Work Logs.
  - **`app/weekly-report/`**: The dedicated route/page for the AI-assisted weekly report generation.
  - **`app/components/`**: Reusable Next.js UI components. Code splitting encourages small, single-responsibility components.
  - **`app/actions/` & `app/actions.ts`**: The hub for Next.js Server Actions. All CRUD operations for Tasks and WorkLogs, along with AI interactions, must be implemented here.

### Architectural Rules (from GEMINI.md)
- **Server Actions Over APIs**: Prioritize Next.js Server Actions for processing backend logic instead of traditional API routes.
- **AI Operations**: The AI generation step connects to Gemini APIs (`GEMINI_API_KEY` stored in `.env.local`). The application integrates models such as `gemini-2.0-flash` corresponding to different complexity thresholds. Ensure adequate error handling around AI calls to prevent site disruption during network failure.
- **UI Responsiveness**: Design interfaces that stack vertically on mobile screens and expand into columns on PC displays.

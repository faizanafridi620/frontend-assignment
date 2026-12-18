# All Work – Production Dashboard

A redesigned production tracking dashboard built with React, Vite, and Tailwind CSS. The goal was to make important production information easier to understand and help users identify priorities quickly.

## Design Decisions

### 1. What I Removed

- Removed the search field to keep the filtering interface focused and less cluttered.
- Removed unnecessary visual elements and excessive decoration that competed with important job information.
- Avoided giving every job equal visual importance, since blocked, overdue, and urgent jobs need more attention.

**Why:** To reduce visual noise and help users focus on the information that matters most.

### 2. What I Grouped

- Grouped key production metrics into summary cards: Needs Attention, Due Today, In Progress, and Completed.
- Grouped blocked, overdue, and urgent unfinished jobs into a dedicated Attention section.
- Grouped related job information into a structured table, including job ID, title, client, brand, type, status, priority, owners, and due date.
- Grouped jobs by their current status and priority through dedicated filters.

**Why:** To make related information easier to scan, compare, and understand without searching through the entire job list.

### 3. What I Moved

- Moved important production metrics to the top of the dashboard.
- Moved blocked, overdue, and urgent jobs into a prominent Attention section below the overview.
- Kept the complete production list below the priority section so users can access detailed information when needed.
- Adapted the desktop table into mobile-friendly job cards on smaller screens.

**Why:** To establish a clear information hierarchy, allowing users to identify urgent work first and explore the complete production list when needed.

## Key Features

- Production overview with summary metrics.
- Attention section for blocked, overdue, and urgent jobs.
- Status and priority filters.
- Responsive desktop table and mobile card layouts.
- Light and dark theme support.
- Empty-state handling.
- Tested with normal (50 jobs), empty (0 jobs), and overloaded (250 jobs) datasets.
- Reads real data from the supplied JSON files.

## Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS
- Lucide React

## AI Usage

- **GitHub Copilot:** Used for inline code suggestions during development.
- **ChatGPT:** Used for guidance on project structure and component organization, as well as assistance with frontend styling and responsiveness.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/faizanafridi620/frontend-assignment.git
```

Navigate into the project:

```bash
cd workspace-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```
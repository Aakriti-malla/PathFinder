# PathFinder

A graph-powered career exploration application built with Next.js and CognoDB.

PathFinder helps users explore career roles, understand the skills required for those roles, discover prerequisite skills, and find relevant learning resources and projects.

---

## Demo

Live Demo: https://path-finder-puce.vercel.app/

## Features

- Explore career paths
- Search careers and skills
- View skills required for a career
- Discover prerequisite skill relationships
- Explore multi-hop learning paths
- View recommended learning resources
- Discover relevant projects
- Interactive graph visualization
- Responsive UI
- Loading, empty and error states
- CognoDB-backed graph queries

---

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- CognoDB
- Neo4j JavaScript Driver
- openCypher
- pnpm

---

## Why a Graph Database?

The core problem in PathFinder is understanding relationships between careers, skills, prerequisites, resources and projects.

A relational model could store these entities using multiple tables and junction tables, but traversing prerequisite relationships becomes increasingly complex as the number of hops increases.

For example:

```text
Frontend Engineer
        ↓
     Next.js
        ↓
      React
        ↓
   JavaScript

```

# Application Architecture

```
┌──────────────────────┐
│      Next.js UI      │
│                      │
│ Dashboard            │
│ Career Details       │
│ Explore Path         │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│     API Routes       │
│                      │
│ /api/roles           │
│ /api/explore         │
│ /api/search          │
│ /api/health          │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│     Query Layer      │
│      queries.ts      │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│    Neo4j Driver      │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│       CognoDB        │
└──────────────────────┘
```

Database credentials are kept server-side through environment variables and are never exposed to the client.

## Key Graph Query

The Explore Path screen uses a multi-hop traversal to discover prerequisite skills:

```cypher
MATCH (r:Role {id: $roleId})
      -[:REQUIRES]->(required:Skill)

OPTIONAL MATCH path =
  (prerequisite:Skill)
  -[:PREREQUISITE_OF*1..3]->
  (required)

RETURN ...
```

The:

```cypher
[:PREREQUISITE_OF*1..3]
```

pattern allows traversal across one to three prerequisite relationships.

For example:

```
JavaScript
     ↓
   React
     ↓
  Next.js
     ↓
Frontend Engineer
```

This is the core graph traversal powering the learning-path experience.

All dynamic values are passed as Cypher parameters rather than concatenated into query strings.

## Project Structure

```
app/
├── api/
│   ├── explore/
│   ├── health/
│   ├── roles/
│   │   └── [id]/
│   └── search/
│
├── components/
│   ├── GraphView.tsx
│   ├── Header.tsx
│   ├── RoleCard.tsx
│   └── SearchBar.tsx
│
├── explore/
├── roles/
│   └── [id]/
│
├── lib/
│   ├── db.ts
│   └── queries.ts
│
├── error.tsx
├── loading.tsx
├── layout.tsx
└── page.tsx


scripts/
└── seed.ts
```

## Getting Started

### Prerequisites

- Node.js
- pnpm
- CognoDB instance

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure CognoDB

Create a CognoDB instance and obtain the connection credentials.

Create a `.env.local` file in the project root:

```
COGNODB_URI=<your-cognodb-uri>
COGNODB_USERNAME=<your-cognodb-username>
COGNODB_PASSWORD=<your-cognodb-password>
```

Do not commit `.env.local`.

### 3. Seed the database

```bash
pnpm seed
```

The seed script creates:

- Roles
- Skills
- Resources
- Projects
- Skill prerequisites
- Role-skill relationships
- Project relationships
- Resource relationships

### 4. Start the development server

```bash
pnpm dev
```

Open:

```
http://localhost:3000
```

## Application Routes

| Route | Purpose |
|---|---|
| `/` | Career dashboard |
| `/roles/[id]` | Career details |
| `/explore?roleId=[id]` | Explore skill dependencies |
| `/api/roles` | Fetch career roles |
| `/api/roles/[id]` | Fetch career details |
| `/api/explore` | Multi-hop prerequisite traversal |
| `/api/search?q=[query]` | Search careers and skills |
| `/api/health` | Verify CognoDB connectivity |

## Screenshots

Dashboard

Career Details

Explore Path

## Production Validation

Run the following before deployment:

```bash
pnpm lint
pnpm build
```

The project successfully builds as a production Next.js application.

## Environment Variables

| Variable | Description |
|---|---|
| `COGNODB_URI` | CognoDB connection URI |
| `COGNODB_USERNAME` | CognoDB username |
| `COGNODB_PASSWORD` | CognoDB password |

## Security

- Database credentials are stored in `.env.local`
- Credentials are not exposed to client-side code
- Cypher queries use parameters for dynamic values
- Database access is handled server-side

## Screenshots

### Dashboard
<img width="1000" height="500" alt="Dashboard" src="https://github.com/user-attachments/assets/05d9be74-2ca5-425a-babb-442c14abda89" />

### Explore Role
<img width="700" height="1000" alt="Explore frontend engineering" src="https://github.com/user-attachments/assets/ef838789-2216-47ef-97b9-f1fcffa2dca7" />

### Explore Career path
<img width="700" height="1000" alt="Explore career path frontend-engineer" src="https://github.com/user-attachments/assets/f13f63e5-48db-44ed-bbd9-3c8138238215" />

---

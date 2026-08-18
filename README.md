# PathFinder

A graph-powered career exploration application built with Next.js and CognoDB.

PathFinder helps users explore career roles, understand the skills required for those roles, discover prerequisite skills, and find relevant learning resources and projects.

---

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
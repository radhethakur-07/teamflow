# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Software engineers, product managers, technical leads, and small studio teams coordinating multi-project delivery, task pipelines, sprint deadlines, and real-time team communication in a shared web workspace.

## Product Purpose

TeamFlow is a real-time multi-tenant workspace and Kanban execution platform built on a decoupled React/Vite frontend and Express/MongoDB Atlas backend with Socket.IO synchronization. Success means teams can authenticate securely, organize projects, move tasks across workflow stages in real time, inspect database-derived analytics, exchange direct and channel messages, track deadlines, and manage workspace roles with zero friction.

## Positioning

A direct, no-nonsense Brutalist execution system engineered for daily technical work: high-contrast unbleached paper canvas, sharp ink structural framing, zero bloated decorative chrome, and live database-backed telemetry instead of synthetic dashboards.

## Operating Context

Used primarily during active daytime engineering and operations sessions across desktop and mobile web browsers hosted via Vercel frontend and Render backend API/Socket.IO infrastructure.

## Capabilities and Constraints

- Strictly frontend-only visual redesign: all REST endpoints (`/api/v1/*`, `/api/health`), Socket.IO events, Redux state slices, Context APIs, Brevo OTP authentication, and Cloudinary attachment flows remain untouched on the backend.
- Supported routes: `/`, `/login`, `/register`, `/forgot-password`, `/onboarding`, `/dashboard`, `/projects`, `/projects/:id`, `/board`, `/chat`, `/my-tasks`, `/members`, `/calendar`, `/notifications`, `/settings/profile`, `/settings/workspace`, `/status`.
- 4-tier RBAC role boundaries (`workspace_owner`, `admin`, `project_manager`, `team_member`) and strict workspace isolation are preserved.

## Brand Commitments

- **Theme:** Raw Paper & Signal Vermilion Neo-Brutalist Utilitarian system (`#F4F1EA` drafting paper ground, `#FFFFFF` stark ledger cards, `2px` `#111111` ink borders, `0px` sharp corners, hard offset shadows).
- **Explicit Refusals:** Zero neon colors, zero purple or violet gradients, zero glassmorphism/blur chrome, zero unnecessary rounded pills, zero generic AI fonts (`Inter`, `Plus Jakarta Sans`, `DM Sans`, `Space Grotesk`, `Space Mono`), and zero milestone preview banners.

## Product Principles

1. **Function Reads First:** Dense operational grids prioritize scanability, crisp borders, and clear interactive targets over ornamental chrome.
2. **Sharp Structural Containment:** Every interactive surface owns an unmistakable ink boundary and tactile mechanical response.
3. **Truth Over Decoration:** Every counter, status bar, and activity log derives from live MongoDB aggregations and Socket.IO state.
4. **Speed in Flow:** Zero slow choreography on operational screens; instant state transitions and portal-isolated overlays.

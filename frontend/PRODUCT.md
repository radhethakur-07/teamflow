# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Software engineers, product managers, technical leads, and small studio teams coordinating multi-project delivery, task pipelines, sprint deadlines, and real-time team communication in a shared web workspace.

## Product Purpose

TeamFlow is a real-time multi-tenant workspace and Kanban execution platform built on a decoupled React/Vite frontend and Express/MongoDB Atlas backend with Socket.IO synchronization. Success means teams can authenticate securely, organize projects, move tasks across workflow stages in real time, inspect database-derived analytics, exchange direct and channel messages, track deadlines, and manage workspace roles with zero friction.

## Positioning

A vivid, tactile Clay-Brutalist Maximalist execution environment: expressive matte ceramic modules bounded by espresso-ink geometry, playful tilted stamps, and sculptural depth backed by live database telemetry and real-time WebSockets.

## Operating Context

Used primarily during active daytime engineering and operations sessions across desktop and mobile web browsers hosted via Vercel frontend and Render backend API/Socket.IO infrastructure.

## Capabilities and Constraints

- Strictly frontend-only visual redesign: all REST endpoints (`/api/v1/*`, `/api/health`), Socket.IO events, Redux state slices, Context APIs, Brevo OTP authentication, and Cloudinary attachment flows remain untouched on the backend.
- Supported routes: `/`, `/login`, `/register`, `/forgot-password`, `/onboarding`, `/dashboard`, `/projects`, `/projects/:id`, `/board`, `/chat`, `/my-tasks`, `/members`, `/calendar`, `/notifications`, `/settings/profile`, `/settings/workspace`, `/status`.
- 4-tier RBAC role boundaries (`workspace_owner`, `admin`, `project_manager`, `team_member`) and strict workspace isolation are preserved.

## Brand Commitments

- **Theme:** Sculpted Clay-Brutalist Maximalism (`#F4EFE6` putty canvas, `#FFFFFF` ceramic cards, `#FFD23F`/`#FFE0D6`/`#C4ECD9`/`#CFE2FF` matte color blocks, `2px` `#141210` espresso ink strokes, squircle radii, layered bevel shadows).
- **Explicit Refusals:** Zero neon colors, zero purple or violet gradients, zero glassmorphism/blur chrome, zero unnecessary `rounded-full` floating pill clutter, zero generic AI fonts (`Inter`, `Plus Jakarta Sans`, `DM Sans`, `Space Grotesk`, `Space Mono`), and zero milestone preview banners.

## Product Principles

1. **Function Reads First:** Expressive color-blocked panels still preserve clean information hierarchy, crisp `2px` ink borders, and readable contrast (`>= 4.5:1`).
2. **Tactile Clay Physics:** Interactive cards and buttons lift cleanly and depress on click; inputs and tracks sit recessed inside ceramic wells.
3. **Truth Over Decoration:** Every counter, status bar, and activity log derives from live MongoDB aggregations and Socket.IO state.
4. **Speed in Flow:** Zero slow transitions on operational screens; portal-isolated overlays stay above sticky headers.

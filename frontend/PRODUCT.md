# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Software engineers, product managers, technical leads, and small studio teams coordinating multi-project delivery, task pipelines, sprint deadlines, and real-time team communication in a shared web workspace.

## Product Purpose

TeamFlow is a real-time multi-tenant workspace and Kanban execution platform built on a decoupled React/Vite frontend and Express/MongoDB Atlas backend with Socket.IO synchronization.

## Positioning

An editorial maximalist SaaS workspace fusing an enchanted lush forest canopy (`#163D32`, `#236B50`, `#748C65`, `#A8BFA5`), sakura cherry blossoms (`#F2B8C6`, `#D98FA5`, `#F9E5E9`), and warm sunset peach on cream (`#FAF3E7`, `#EFC3A4`) across live Kanban pipelines, scoped team chat, and MongoDB Atlas analytics.

## Capabilities and Constraints

- Strictly frontend-only UI system: all REST endpoints (`/api/v1/*`, `/api/health`), Socket.IO events, Redux state slices, Context APIs, Brevo OTP authentication, and Cloudinary attachment flows remain untouched on the backend.
- Supported routes: `/`, `/login`, `/register`, `/forgot-password`, `/onboarding`, `/dashboard`, `/projects`, `/projects/:id`, `/board`, `/chat`, `/my-tasks`, `/members`, `/calendar`, `/notifications`, `/settings/profile`, `/settings/workspace`, `/status`.

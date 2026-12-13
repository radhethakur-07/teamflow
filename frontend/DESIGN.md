---
name: TeamFlow Warm Editorial Workspace
description: Clean, calm, high-legibility warm ivory and terracotta SaaS design system for real-time project management and team collaboration.
colors:
  paper-50: "#FAF8F5"
  paper-100: "#F3EFE8"
  paper-200: "#E7E1D6"
  paper-300: "#D6CEC0"
  paper-400: "#AFA595"
  surface: "#FFFFFF"
  ink: "#1C1917"
  ink-700: "#44403C"
  ink-600: "#57534E"
  ink-500: "#78716C"
  signal: "#CA4D2B"
  signal-600: "#B23E1F"
  forest-500: "#1F7A54"
  forest-50: "#ECF7F1"
  ochre-500: "#D97706"
  ochre-400: "#F59E0B"
  ochre-50: "#FFFBEB"
  cobalt-500: "#1D706B"
  cobalt-50: "#EEF7F6"
  crimson-500: "#DC2626"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
  caption:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
  micro:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.625rem"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  md: "8px"
  lg: "12px"
  xl: "16px"
  "2xl": "20px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

# Design System: TeamFlow Warm Editorial Workspace

## Overview

TeamFlow uses a clean, modern, inviting daylight SaaS aesthetic built on warm ivory surfaces (`#FAF8F5`), crisp white cards (`#FFFFFF`), subtle stone borders (`#E7E1D6`), and a refined warm terracotta primary accent (`#CA4D2B`) supported by botanical sage (`#1F7A54`), honey amber (`#D97706`), and coastal slate-teal (`#1D706B`).

## Key Principles

- **Clean & Realistic SaaS Craft:** Crisp `1px` borders, soft elevation shadows (`shadow-xs`, `shadow-soft`, `shadow-elevated`), and generous whitespace replace heavy dark borders, hard drop shadows, or exaggerated visual gimmicks.
- **Warm, Harmonious Palette:** Warm alabaster canvas + espresso charcoal text (`#1C1917`) paired with warm terracotta coral, sage green, amber, and coastal teal — zero dark-theme default, zero neon glows, zero purple gradients.
- **Typography:** `Plus Jakarta Sans` for headings and UI controls, `DM Sans` for comfortable long-form legibility, and `JetBrains Mono` with `tabular-nums` for metrics, timestamps, and verification codes.

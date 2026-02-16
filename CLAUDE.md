# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — run dev server (localhost:3000)
- `npm run build` — production build
- `npm run lint` — run ESLint

## Architecture

Next.js 15 project with TypeScript, Tailwind CSS v4, and App Router. Wedding gift website for Thijs & Sieta's honeymoon.

### File Structure

- `app/` — Next.js App Router (layout, page, globals.css)
- `components/` — React components (HomePage, Navbar, TravelMap, Modal, CountryModal, InfoModal)
- `lib/` — Data modules (countries.ts, modals.ts)
- `types/` — TypeScript declarations (react-simple-maps.d.ts)

### Key Components

**HomePage** (`components/HomePage.tsx`) — Client orchestrator with `"use client"`. Manages modal state as discriminated union. Renders Navbar, TravelMap, Modal system, and wedding date badge.

**TravelMap** (`components/TravelMap.tsx`) — Interactive world map using `react-simple-maps` (ComposableMap/Geographies/Geography/Marker). Highlights Japan (blush), Indonesia (sage), Australia (gold). Map data from CDN (world-atlas TopoJSON).

**Navbar** (`components/Navbar.tsx`) — Responsive navigation. Desktop: vertical left sidebar (w-64). Mobile: horizontal top bar.

**Modal** (`components/Modal.tsx`) — Reusable overlay with backdrop blur, close on X/backdrop/Escape.

**CountryModal** (`components/CountryModal.tsx`) — Country details with QR codes (PayPal + iDEAL) via `qrcode.react`.

**InfoModal** (`components/InfoModal.tsx`) — Renders info content from `lib/modals.ts`.

### Styling

Tailwind CSS v4 with custom wedding color palette defined in `app/globals.css` via `@theme inline`. Colors: wedding-cream, wedding-gold, wedding-blush, wedding-sage, wedding-charcoal, wedding-warm. Fonts: Playfair Display (serif headings), Inter (sans body) via `next/font/google`.

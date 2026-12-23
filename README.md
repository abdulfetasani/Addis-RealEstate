# Addis-RealEstate

A full-stack real estate platform built as a monorepo with **Next.js**, **NestJS**, **PostgreSQL**, and **Prisma**.

## Overview

Addis-RealEstate connects property **Buyers**, **Sellers**, and **Admins** on a single platform:

- **Buyers:** Browse and filter published listings, view property details, save favorites, send inquiries or tour requests, and submit/withdraw offers.
- **Sellers:** Manage agency profile and verification status, create/edit/archive listings (`DRAFT` -> `PENDING_REVIEW`), upload and organize property photos, respond to inquiries/tours, and review offers.
- **Admins:** Approve or reject submitted listings, verify seller accounts, manage users and master data (amenities, featured flags, takedowns), view KPIs, and inspect audit logs.

Default currency: **ETB** (Ethiopian Birr).

## Tech Stack

- **Monorepo:** `pnpm` workspaces
- **Frontend (`apps/web`):** Next.js (App Router, TypeScript, Tailwind CSS)
- **Backend (`apps/api`):** NestJS (Node.js, TypeScript, Swagger at `/api/docs`)
- **Database & ORM:** Local PostgreSQL + Prisma (`apps/api/prisma/`)
- **Image Storage (Local Dev):** Local disk (`apps/api/uploads/`) behind a swappable `StorageService` (ready for S3 / MinIO / Cloudflare R2 later)
- **Docker:** Optional — skipped during local dev to keep RAM usage low; architecture stays Docker-ready.

## Project Structure

```text
Addis-RealEstate/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # NestJS backend + Prisma
├── packages/
│   └── shared/       # Optional shared types/enums/schemas
├── .gitignore
└── README.md
```

## Build Roadmap

1. **Step 1:** Folders & Git setup *(done)*
2. **Step 2:** Monorepo config (`pnpm-workspace.yaml`, root `package.json`, `.env.example`)
3. **Step 3:** NestJS API & Prisma database (local PostgreSQL + migrations + seed)
4. **Step 4:** Authentication & role guards (`JwtAuthGuard`, `RolesGuard`, `@Roles`)
5. **Step 5:** Core API modules (properties, local media upload, favorites, inquiries, offers, admin)
6. **Step 6:** Next.js frontend & end-to-end testing

## Note on Secrets & Uploads

- Never commit `.env` files — only `.env.example` belongs in Git.
- Local property uploads in `apps/api/uploads/` are ignored by Git.

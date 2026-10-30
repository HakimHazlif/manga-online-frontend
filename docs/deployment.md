# Deployment & CI/CD Guide

This document outlines the intended deployment pipeline and CI/CD strategy for the Manga Online Frontend. 

**Current Status**: ⚠️ *Planned/Not yet implemented.*

## 🏗️ Deployment Architecture

The application is built using **Next.js**, which is designed for deployment on platforms like **Vercel** or as a **Dockerized Node.js application**.

### Target Environment
- **Frontend Host**: Vercel (Recommended) or AWS/DigitalOcean.
- **Build Command**: `npm run build`
- **Runtime**: Node.js (latest LTS).

---

## 🔄 Proposed CI/CD Pipeline

The goal is to implement a fully automated pipeline using **GitHub Actions**.

### 1. Continuous Integration (CI)
Every Pull Request (PR) to the `main` or `develop` branch should trigger the following checks:
- **Linting**: `npm run lint` to ensure code style consistency.
- **Formatting**: `npm run format` check to ensure Prettier is followed.
- **Unit Tests**: `npm test` to validate core logic and components.
- **Type Check**: `npm run build` (or `tsc`) to verify TypeScript integrity.

### 2. Continuous Deployment (CD)
Once a PR is merged into the `main` branch:
- **Build**: The application is built into a production bundle.
- **Deploy**: The build is pushed to the production environment.
- **Smoke Test**: A basic check to ensure the production URL is reachable.

---

## ⚙️ Production Configuration

### Environment Variables
The following variables must be configured in the production environment (e.g., Vercel Project Settings):

| Variable | Purpose | Example |
| :--- | :--- | :--- |
| `SERVER_URL` | Production backend URL for image rewrites. | `https://api.onma.me` |
| `SERVER_API_BASE` | Production API base endpoint. | `https://api.onma.me/api/v4` |
| `NEXT_PUBLIC_SITE_URL` | The public URL of the frontend. | `https://www.onma.me` |

### Production Optimization
- **Caching**: Use Next.js `Incremental Static Regeneration (ISR)` for manga details and chapter lists to reduce server load.
- **Image Optimization**: Leverage `next/image` and the configured `remotePatterns` in `next.config.ts` for optimized image delivery.

---

## 🛠️ Manual Deployment (Current Method)

Until the CI/CD pipeline is active, deployment is performed manually:
1. Ensure all tests pass locally: `npm test`.
2. Run `npm run build` to verify the production build.
3. Push changes to the remote repository.
4. Trigger the deployment on the hosting platform.

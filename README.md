# Tourify Client — Editorial Travel Marketplace & Trip Planner

Next.js 16 (App Router + Turbopack) + TypeScript + Tailwind CSS frontend for **Tourify**, designed with an editorial travel aesthetic and server-side authenticated proxy/fetch architecture.

## Implemented Features

- **Public Marketplace:**
  - Editorial homepage powered by live database destinations, active tours, and verified local guides.
  - Tour discovery (`/explore`) with search, category/price filters, and interactive map coordinates.
  - Curated destination pages (`/destinations`, `/destinations/[slug]`), tour details (`/tours/[id]`), public guide profiles (`/guides/[id]`), and contact support (`/contact`).
  - **Grounded Trip Planner (`/planner`):** Editable day-by-day itinerary builder backed by live Tourify listings with transparent `AI-Suggested Draft` vs `Rule-Based Fallback` labeling.
- **Role-Based Dashboards:**
  - **Traveler (`/dashboard/tourist`):** Upcoming trips, booking history, saved wishlist (`/dashboard/tourist/wishlist`), Stripe payment history, receipts, and reviews.
  - **Guide (`/dashboard/guide`):** Listing management, booking status controls, real pending vs. released payout tracking (`/dashboard/guide/payouts`), and availability blocking (`/dashboard/guide/availability`).
  - **Admin (`/dashboard/admin`):** Platform revenue/metrics via `/meta`, user role/status & guide verification controls, listing moderation, Stripe refund triggers (`/dashboard/admin/payments`), and security audit logs (`/dashboard/admin/audit-logs`).
- **Security Architecture:**
  - HTTP-only cookie forwarding via `src/proxy.ts` and `src/lib/server-fetch.ts`.
  - No `accessToken` props leaked to client components; sensitive mutations run through Next.js Server Actions.

## Local Development Setup

1. Copy `.env.example` to `.env` and set `NEXT_PUBLIC_BASE_API_URL` (e.g. `http://localhost:5000`) and `JWT_SECRET`.
2. Install dependencies and start the dev server:
   ```bash
   npm ci
   npm run dev
   ```

## Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

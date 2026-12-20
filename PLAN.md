# Tuma: product roadmap

Tuma is a Zambia-wide "send a runner for anything" platform. Customers choose a service under one umbrella: passenger rides, shop-and-deliver, parcels, school and airport pickups, car-servicing runs, and general errands. The same accounts, runner network, matching, tracking and pricing foundation support the service catalogue, plus store accounts with product catalogues.

Each milestone is a small, self-contained piece of work. Continue from the first unchecked milestone.

## Milestone 1: Product surface ✅
- Landing page with quick-book, services, the matching explainer, a store strip and runner/store CTAs.
- `/request` booking flow: choose a service, pickup and drop-off, notes, time and payment, see runners ranked by distance to the **pickup point**, book, then watch the tracking timeline.
- `/stores` directory (search, category, town) and `/stores/$storeId` catalogue with a basket that hands off to `/request`.
- `/runners` job board for runners, sorted by distance from their current area, with online toggle and accept.
- `/business` store account creation with live preview.
- All data is stubbed in `src/data/fixtures.ts`. Matching and pricing live in `src/lib/matching.ts`.

## Milestone 2: Data model (Supabase + PostgreSQL)
- Existing Supabase foundation: `profiles`, `runner_profiles`, `jobs`, `job_offers`, `job_events`, `job_tracking`, notifications, chat and attachments. Add stores/products and configurable pricing tables through reviewed migrations. Runner locations are stored as PostGIS geography.
- Seed from `fixtures.ts`, then replace fixture imports with route loaders and server functions.

## Milestone 3: Accounts & roles (Netlify Identity)
- Sign up and log in for three roles: **client**, **runner**, **store owner**.
- Protect `/runners` (runner only) and store management (store owner only).
- Runner onboarding: NRC, selfie and vehicle documents (uploaded to Netlify Blobs), plus a review queue.

## Milestone 4: Real booking & matching API
- Supabase RPC creates a job and offers it to eligible nearby runners using live runner locations. Passenger rides are a distinct service in the unified catalogue and require a verified car-based runner.
- Runners send location updates. Jobs move through `requested → assigned → at_pickup → in_progress → delivered`.
- Client tracking page reads real job events (polling first, then live updates).

## Milestone 5: Store management
- Store owner dashboard: edit profile, add and edit products with photos (Blobs plus Image CDN), mark items out of stock, see incoming orders.
- Persist `/business` submissions. Admin approval before a store goes public.

## Milestone 6: Pricing & payments
- Fare calculator uses road distance and estimated duration, with service-specific base fares, included distance, per-kilometre/per-minute rates and minimum fares.
- Add live demand counts to enable a capped demand multiplier; show the complete fare breakdown before confirmation. Pilot rates must be calibrated against local route samples and runner operating costs.
- Payments
- Mobile money (Airtel Money, MTN MoMo) and cards through a Zambian-capable provider (e.g. Flutterwave), plus cash on delivery.
- Runner wallet and daily payouts. Platform commission configuration.

## Milestone 7: Trust & safety for people services
- School pickups: guardian-approved runner list, pickup PIN, photo check-in at the gate.
- Airport runs: flight number capture and a meet-and-greet name board.
- Ratings, reviews, SOS button, and trip sharing with family.

## Milestone 8: Maps, chat & notifications
- Replace the stylised `MiniMap` with a real map (Mapbox or Google Maps), with address autocomplete and pin-drop.
- In-app chat between client and runner (photo substitutions for shopping), masked calling.
- SMS/WhatsApp notifications for job status.

## Milestone 9: Operations
- Admin console: live jobs, runner verification, disputes and refunds, pricing per town.
- Expand areas beyond Lusaka, Kitwe, Ndola and Livingstone.

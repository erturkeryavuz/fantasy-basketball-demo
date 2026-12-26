# Fantasy Basketball

[![Fantasy Basketball — SwiftUI iOS and Django REST basketball card and roster application](media/fantasy-basketball-readme-hero.png)](https://erturkeryavuz.github.io/fantasy-basketball-demo/)

## In 30 Seconds

- **Problem:** A card-collecting game needs credits, random pack results, and card ownership to stay correct on the server, not only on the phone.
- **What it does:** Lets you open card packs with weighted odds, flip and collect player cards, browse club rosters, and see which API request belongs to each screen.
- **What I built:** A B.Sc. Computer Engineering graduation project at Maltepe University: the SwiftUI app and Django REST backend (private repository), and this browser preview with an API inspector and guided tutorial.
- **Evidence:** The inspector shows the endpoint, access rule, and payload behind each screen. The preview has 18 offline tests in this repository.
- **Main limit:** The league features exist only in the backend and are not connected to the mobile screens. The preview simulates the API, and its tests do not cover the iOS app or the backend.

**Live demo:** [https://erturkeryavuz.github.io/fantasy-basketball-demo/](https://erturkeryavuz.github.io/fantasy-basketball-demo/)

## Core Features

- **Collectible Player Cards & 3D Flip:** Six rarity tiers (`Gold`, `Ruby`, `Amethyst`, `Diamond`, `Pink Diamond`, `Dark Blue Diamond`) with tier-specific gradients and a 180° tap-to-flip card detail view revealing best skill and physical attributes.
- **PackMarket & Weighted Drops:** Purchase `Gold` (`500`), `Amethyst` (`800`), or `Diamond` (`1,000`) packs using session credits, triggering a pack-opening animation and weighted rarity roll (`POST /api/open-pack/`).
- **Club Rosters & Multi-Filter Directory:** Browse four basketball clubs, inspect club rosters, and filter players by position, nationality, team, and minimum overall rating.
- **Personal Collection (`My Cards`):** View acquired cards in an owned collection screen synced with `/api/my-cards/`.
- **Backend League Engine (REST API):** Implements relational models (`League`, `UserLeague`, `UserLeaguePlayer`, `Match`, `PlayerStats`, `TeamStats`) and REST endpoints for joining 10-player leagues, generating round-robin schedules, recording match results, and computing standings. These endpoints are not connected to the SwiftUI screens.

## Technology Stack

- **Original iOS Client:** Native SwiftUI (`NavigationStack`), token-authenticated `APIService`
- **Original Backend:** Django 5, Django REST Framework, `django-filter`, SQLite
- **Browser Preview:** Vanilla HTML, CSS, and ES Modules (`docs/`) with zero external runtime dependencies

## Architecture & Engineering Notes

- **Authorization Boundaries:** Enforces `IsAdminOrReadOnly` on club and player catalogs, `IsAuthenticated` on user profiles, card collections, and pack openings, and `IsAdminUser` on league schedule generation and match result recording.
- **Atomic Pack Openings:** `OpenCardPackView` validates credits, deducts balance, rolls weighted rarity odds, and creates `UserCard` records atomically.
- **Backend Configuration:** Uses environment-only `DJANGO_SECRET_KEY` (failing closed when `DEBUG=False`) and an explicit CORS allowlist. Under SQLite, conditional atomic updates protect balances under the database write lock; PostgreSQL is recommended for multi-worker concurrency.

## Exploring the Browser Preview

- **Direct Mobile Navigation:** Interact directly with the iOS phone frame or jump between views using the eight screen shortcuts above the workspace.
- **Watch Tutorial:** Launch the optional 10-stage guided walkthrough with play/pause, previous/next stepping, restart, responsive viewport fitting, keyboard support, and reduced-motion handling.
- **Technical Inspector:** Switch between **Live API Trace**, **Backend-Only League Engine**, and **Architecture & Security** to inspect simulated DRF requests, serializer payloads, and backend-only league endpoints.

## Data Provenance & Preview Scope

- **Source Availability:** This public repository contains the standalone static browser preview (`docs/`), media attribution notices, and offline verification checks.
- **Offline Simulation:** The browser preview runs completely client-side with no live backend, no database connection, no real user accounts, no credentials, and no external network requests.
- **Player Dataset:** The four clubs and eight players are **fictional**, and the player portraits are original illustrations. Names, measurements, bios, and ratings are invented demo values aligned to the `PlayerSerializer` choices and rarity thresholds of the original project — **not** statistics of any real athlete or league.
- **Affiliation:** Fantasy Basketball is an independent, unmonetized academic and portfolio project and is not affiliated with, endorsed by, or sponsored by any league, basketball club, or athlete.

## Media Licensing & Attribution

The 14 visual assets in `docs/assets/` are original vector graphics (5 SVGs: app emblem and 4 geometric club badges), original illustrated portraits (8 JPEGs, generated locally with an open image model and without photo references), and one cropped photograph for the login background ("Basketball going into a basketball hoop with sunset in background" by Shixart1985, `CC BY 2.0`, Wikimedia Commons). Two Home screen glyphs come from Google Material Icons (`Apache-2.0`). Repository cover artwork in `media/` and editable vector sources in `media/src/` are original vector graphics with no photographs, athlete likenesses, or league/club trademarks.

No open-source licence is granted for the original work in this repository; all rights reserved. The photograph and icons keep their own licences.

- Full attribution table: [docs/THIRD-PARTY-NOTICES.md](docs/THIRD-PARTY-NOTICES.md)
- Live notices page: [https://erturkeryavuz.github.io/fantasy-basketball-demo/notices.html](https://erturkeryavuz.github.io/fantasy-basketball-demo/notices.html)

## Local Preview & Verification

```bash
# Run offline safety, asset, tutorial, and page metadata checks
python3 tests/verify_demo.py
python3 -m unittest discover -s tests -v

# Serve the static preview locally
python3 -m http.server 8080 --directory docs
# Open http://127.0.0.1:8080/
```

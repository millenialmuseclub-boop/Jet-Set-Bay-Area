# Jet Set Bay Area iOS app: handoff to Finch (Dec 13, 2026)

Owner: Jordann. Finch now owns this build. Duet built version 0.1.0 and stops here.

## What this is
A separate, free iPhone app for the Jet Set Bay Area section of thebrunchmanifesto.blog.
React 19 + Vite + TypeScript + Tailwind 4 + Capacitor 8. Bundle id `com.jetsetbayarea.app`.
It does not change the Jet Set LatAM app or repo, or the website.

## State of the code
- Source: this zip (59 files, git history commits a2987bc and 1b2a175 are not included in the zip).
- Screens built: Today, nine Regions, What's On, weekend Planner, Saved places and trips, The Latin Connection, Story (opens the site page in an in-app Safari view so ads, affiliates and tracking stay intact), About.
- Content: bundled snapshot of 110 published Bay Area stories (`src/data/snapshot.json`); on device it refreshes read-only from the public WordPress.com API.
- Tests: 21 of 21 vitest tests passed; lint and type check clean; web build works.
- iOS project in `ios/` (Swift Package Manager, no CocoaPods).

## GitHub
Repo: https://github.com/millenialmuseclub-boop/Jet-Set-Bay-Area (public). It holds only GitHub's starter README.
Duet's pushes were refused because Claude's GitHub app is not linked to that repo. Push this code there yourself (it has its own README; replace GitHub's).

## Not done yet
- Bay Area app icon and splash screen (still Capacitor defaults).
- iOS binary build: needs a Mac with Xcode or a CI Mac. No paid build service has been used.
- Saved "places" are saved per story; per-place saving needs structured place data.
- App Store listing and submission.

## Jordann's limits
No purchases, paid build credits, new program enrolments or App Store publishing without her yes.
Keep the website's design, URLs, ads, affiliates and tracking as they are. Keep Pinterest, PR and research work separate.

## Commands
    npm install
    npm test
    npm run lint
    npm run build
    npx cap sync ios

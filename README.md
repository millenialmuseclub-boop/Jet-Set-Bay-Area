# Jet Set Bay Area (iOS app)

A separate, free iPhone app for the Jet Set Bay Area section of
thebrunchmanifesto.blog. Same stack as Jet Set LatAm (React 19, Vite,
TypeScript, Tailwind 4, Capacitor 8) with its own bundle id
(`com.jetsetbayarea.app`), name, colours and web build. The Jet Set LatAm
repository is not changed.

## Screens
- **Today**: masthead, lead story, This weekend, What's On, nine regions,
  The Latin Connection, departments, latest.
- **Regions**: all nine regions; each filters by department.
- **What's On**: this season, coming up, exhibitions and culture.
- **Plan**: weekend planner (regions, interests, day or weekend, pace) that
  builds a morning/afternoon/evening plan from the guides and saves it.
- **Saved**: saved places and guides, saved trips (rename, remove stops,
  delete, add from any guide). Stored on the device only.
- **The Latin Connection**: the series plus links to the Jet Set LatAm cities.
- **Story**: summary, then "Read the full story" opens the website page in an
  in-app Safari view, so the site's ads, affiliates and analytics are untouched.

## Content
`src/data/snapshot.json` is a bundled edition (works offline on first launch),
built from the site's published posts with `npm run content:snapshot -- <dir>`.
On device the app refreshes from the public WordPress.com API
(`category=jet-set-bay-area`), read only, and adds featured photos.

## Commands
    npm install
    npm test            # vitest
    npm run lint
    npm run build       # web build in dist/
    npx cap sync ios    # copy into ios/ (Xcode project, Swift Package Manager)
    npm run build:preview   # single-file preview in dist-preview/

Building the iOS binary needs a Mac with Xcode (or a CI Mac). Nothing here
uses paid build services, and nothing is submitted to the App Store.

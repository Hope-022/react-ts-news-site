# Naija Wire
[![CI](https://github.com/Hope-022/react-ts-news-site/actions/workflows/ci.yml/badge.svg)](https://github.com/Hope-022/react-ts-news-site/actions/workflows/ci.yml)


A news and live-radio web app for Nigeria, built with React and TypeScript. Naija Wire is inspired by the structure of major Nigerian news websites (breaking news, a long list of categories, search, saved stories) and adds a searchable radio station directory with a player that keeps playing while you browse for your news. 

**Live demo:** [https://naija-wire.netlify.app/]
**Status:** portfolio project in active development. Articles and most radio stations are sample data.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Homepage on desktop](docs/screenshots/home-desktop.png) | ![Homepage on mobile](docs/screenshots/home-mobile.png) |
| ![Radio page on desktop](docs/screenshots/radio-desktop.png) | ![Radio page on mobile](docs/screenshots/radio-mobile.png) |

## Features

**News**
- Homepage with a breaking-news strip, a lead story, a "Latest" list and category sections
- Config-driven category navigation: a full row on desktop and a swipeable strip on mobile
- Category pages with a "Load more" button
- Article pages with save/bookmark
- Live search with debounce; the search text is kept in the URL so results can be shared
- Saved stories, remembered between visits (localStorage)
- Friendly loading, error, empty and "not found" states throughout

**Radio**
- Directory of real Nigerian stations from the community-run Radio Browser database, cleaned (https streams only, duplicates removed, states tidied) and cached
- Search by name, frequency (for example `94.1`), state or genre
- Favourite stations and recently played
- Persistent player with Play/Pause, Favourite and Close that keeps playing while you browse
- Falls back to featured stations if the directory is unreachable

**Experience**
- Responsive layout with a mobile bottom navigation bar
- Semantic HTML and ARIA attributes (landmarks, `aria-current`, `aria-live`, accessible button names)
- Hamburger side menu with every category
- Brand palette of bottle green, bone and vermilion with a bold display wordmark
## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Data fetching and caching | TanStack Query |
| Icons | lucide-react |
| Testing | Vitest, React Testing Library, user-event |
| Hosting | Netlify |

## Architecture highlights

**One swap point for data.** `src/data/source.ts` is the only file that knows where data comes from. Hooks call it, and components call hooks. Replacing the mock JSON with a real news API means editing this one file.

**Config-driven categories.** Categories live in `src/config/categories.ts` as an array. Adding or removing one (including seasonal categories such as BBNaija) never requires touching a component. The site name and tagline live in one config file too.

**URL as state.** The search text lives in the URL (`/search?q=flood`), so searches survive a refresh, work with the back button and can be shared.

**Debounced search.** A small `useDebouncedValue` hook waits for a pause in typing before searching, which avoids a request per keystroke once a real API is connected.

**Persistent radio player with React Context.** The "what is playing" state lives in a provider that wraps the whole app, and the player is rendered outside the routed pages, so changing page never interrupts the audio.

**Defensive storage.** Saved stories are read from `localStorage` with validation and a safe fallback, because stored data can be missing, corrupted or blocked.

## Testing

Every component, hook, page and utility has a test next to it. Tests find elements the way a user or a screen reader would (by role and accessible name) instead of relying on implementation details. Shared helpers in `src/test/` wrap components in the router, query client and radio provider.

```bash
npm run test              # watch mode
npm run test -- --run     # run once
```

## Getting started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/Hope-022/react-ts-news-site
cd react-ts-news-site
npm install
npm run dev
```

Then open http://localhost:5173.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run the tests |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  components/
    article/     ArticleCard, HeroStory, ArticleListItem, CategorySection, BookmarkButton
    layout/      TopBar, Header, CategoryNav, BreakingTicker, Footer, BottomNav
    radio/       StationCard, RadioPlayer, GlobalRadioPlayer
  config/        site.ts, categories.ts
  context/       RadioProvider, radioContext
  data/          source.ts (the swap point), mock/
  hooks/         data hooks, useDebouncedValue, useUrlQuery, useBookmarks
  pages/         Home, Category, Article, Search, Radio, Saved
  test/          shared test setup and helpers
  types/         Article, RadioStation
  utils/         timeAgo, sortNewestFirst, search matching, paths
```

## Data and content notes

- Articles are sample data in `src/data/mock/articles.json`. The headlines are placeholders, not real reporting.
- Radio stations in `src/data/mock/radioStations.json` are sample listings. A station plays only if it has a `streamUrl`; otherwise its button shows as unavailable. Add real streams only with the station's permission, and use `https` URLs (browsers block `http` audio on `https` sites).
- No secrets or API keys are stored in this repository. `.env` files are git-ignored.

## Deployment

Deployed on Netlify. `netlify.toml` sets the build command and a redirect rule so client-side routes such as `/radio` work when refreshed or opened from a shared link.

## Roadmap

- [x] Radio: favourites, recently played, custom player controls and a real station directory
- [ ] Station profile pages and region filters (Southeast first)
- [ ] Recommend relevant radio stations alongside news stories
- [ ] Share buttons (WhatsApp, copy link)
- [ ] Trust features: news / opinion / sponsored labels, author pages, corrections policy
- [ ] Southeast Nigeria coverage with state pages (Anambra, Enugu, Ebonyi, Imo, Abia)
- [ ] "Naija Explained" section for simple explanations of national issues
- [ ] Dark mode
- [ ] Reading history and personalised preferences
- [ ] Real news data source behind `src/data/source.ts`
- [ ] Server-side or static rendering for SEO and link previews
- [ ] Breaking-news notifications

## What I learned building this

- Installing a testing library is not the same as registering it: Vitest needed a setup file before the jest-dom matchers worked.
- Components that contain links need a router in their tests, so one shared `renderWithProviders` helper beats patching every test.
- Debouncing is a small hook with a clean-up function, and testing it is easiest with fake timers.
- Lifting state into a React Context, and placing the player outside the routed pages, is what makes audio survive navigation.
- Running the production build (`npm run build`) catches type errors that the test runner does not.

## Author

**Idenyi Chibudom Hope** - [LinkedIn](https://www.linkedin.com/in/chibudom-idenyi-021a19383) - [GitHub](https://github.com/Hope-022)

## Disclaimer

Naija Wire is an independent portfolio project. Sample articles and listings are placeholders and are not real news. It is not affiliated with any news organisation or radio station.
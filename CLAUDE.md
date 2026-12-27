# LinkUp UI

Frontend of LinkUp, a geo-social network: a feed of posts with photos and a location, comments,
likes, follows, people search, posts around a place, a heatmap and clusters, and user routes on a map.

Next.js 16 (App Router) with React 19 and TypeScript 6. TanStack Query, MUI 9 (Emotion), react-hook-form + zod, axios, Leaflet / react-leaflet with
OpenStreetMap tiles. Tests: Vitest + Testing Library (jsdom).

## Commands

```bash
npm run dev           # http://localhost:3000; needs API_URL (see .env.example)
npm run lint          # ESLint (flat config), also sorts imports with --fix
npm run typecheck     # generates the route types first
npm test              # Vitest
npm run build         # also checks types; npm start serves the result
npm run format        # Prettier, default settings
```

Run `format:check`, `lint`, `typecheck`, `test` and `build` before pushing.

## Layout

```
src/api         axios client and interceptors, one module per API area, queryKeys.ts, session refresh
src/app         pages: page.tsx (server: title, params) renders <Name>Page.tsx (client) next to it.
                (protected)/ needs a login, (guest)/ is for visitors
src/server      code that runs only on the server
src/components  <feature>/ folders (posts, profile, people, maps, auth, ...) and common/ for generic UI
src/hooks       data hooks (TanStack Query): queries, mutations, optimistic updates
src/contexts    AuthProvider (current user, logIn / logOut)
src/types       types that mirror the API's DTOs
src/schemas     zod schemas for forms and URL search params
src/utils       pure helpers (error messages, post payloads, toasts, image URLs)
```

## Conventions

- **Keep features loosely coupled.** Features evolve independently. Share only generic leaves
  (API client, query keys, pure utils, `common/` UI such as `StatusPage` or `ConfirmDialog`).
  Don't merge flows that only look alike today (create and edit post stay separate). Components get
  data through props; don't reach into another route's params.
- Leaf components own their actions: `PostCard`, `PostCommentCard` and `FollowButton` call their
  mutation hooks themselves.
- Shared data hooks (likes, follows, comments, queries) hold no UI: no toasts, navigation or theme.
  Callers pass `onSuccess` / `onError` to `mutate`. Page-level hooks that drive one page's flow
  (`useCreatePost`, `useEditPost`) may toast and navigate.
- Every query key comes from `src/api/queryKeys.ts`. Post lists and post details have different
  prefixes, so invalidating feeds doesn't touch a post page.
- Types in `src/types` match the backend DTOs. Change them with the API, not around it.
- Show API errors with `extractApiErrorMessage` (or `showApiError`). Errors are RFC 7807
  ProblemDetails; validation errors carry per-field messages in `errors`.
- Read search params with `useSearch(schema)` (zod, with defaults and `.catch()`) and change them with
  `replaceSearch`, which doesn't ask the server.
- Page titles come from `metadata` / `generateMetadata` in `page.tsx`. Links use the wrappers in
  `common/RouterLinks.tsx`; addresses with parameters come from `src/utils/links.ts`.
- A `page.tsx` or `loading.tsx` that renders MUI components itself needs `"use client"`: our styles hold
  functions, which can't be passed from server to client components.
- Public pages arrive filled in: on a first load `page.tsx` or `layout.tsx` fetches with `src/server/api.ts` and
  passes the data to the query cache through `ServerData`. Inside the app (`isFirstLoad()` is false) the
  browser loads the data itself. The keys must match the ones the client hooks use.
- `posts/[postId]` and `users/[userId]` load in `layout.tsx`, because `loading.tsx` would turn a 404 into a 200.
  Their `loading.tsx` renders the real page component, so it opens at once from the cache.
- A reload starts from the top; going back keeps the place. A small inline script in `app/layout.tsx` does this,
  because browsers restore the position before React runs.
- The server's HTML must match the first browser render: no `window`, time zone or `Date.now()` in render
  without `useStarted` (see `TimeAgo`).
- Leaflet breaks on the server: load maps with `dynamic(..., { ssr: false })` or `lazy` after a click.
- Every image, icon or font added to the app gets a row in `ASSETS.md` with its source and license.
  Only use assets with a clear permissive license.

## Design

- Colours, type and radii live in `src/theme.ts`. Three radii only: `RADIUS.surface` (24 px: feeds,
  cards, dialogs), `RADIUS.control` (12 px: buttons, fields, photos, menus), `RADIUS.pill` (filters).
  In `sx`, `borderRadius: 1` is 12 px and `2` is 24 px.
- In a rounded corner, content sits 24 px from both edges (`Sheet` and cards handle this), so avatars
  follow the curve. List rows use 16 px vertical and 24 px horizontal padding.
- Surfaces are flat: a 1 px `divider` border, no shadows. Spacing steps are 4, 8, 12, 16 and 24 px.
- Hover is `action.hover` and selection is `action.selected`, on compact rows only (people, places,
  menus), never on post cards, and only under `@media (hover: hover)`.
- Pages use `PageColumn` (640 px). Lists sit in a `Sheet` after a `TopBar`; on phones they run
  edge to edge with square corners. Pages opened from a list start with a `BackBar`.
- Filters, tabs, back buttons and search fields sit in a `TopBar`. It scrolls away with the page: only the header
  stays in view.
- Check new UI from 320 px up, with a keyboard and with reduced motion.

## Auth and the proxy

- The browser calls only our own server: `app/api/[...path]` passes allowed paths on to the API
  (`src/server/apiProxy.ts`). Keep business logic out of it. Pages call the API directly (`src/server/api.ts`).
- Tokens live in http-only cookies, so scripts never see one. The proxy turns the access cookie into a
  bearer token, and tokens in the API's answers into cookies. `linkup_session` holds no secret: it
  says that this browser was logged in, and changes with every refresh so tabs notice each other's.
- Writes need an `Origin` header of this site.
- **Rendering a page never refreshes a token**: each refresh replaces it, and a page closed early would lose
  the new one. With an expired token the server renders for a visitor and the browser refreshes.
- `refreshSession` (`src/api/session.ts`) runs one refresh at a time across all tabs. The axios interceptor
  calls it on a 401 and repeats the request once. Only a 401 means "logged out"; being offline doesn't.
- Logged-in pages are guarded by `src/proxy.ts` (before rendering) and `RequireLogin` (when a session ends
  on the page), guest pages by `GuestOnly`. Login takes a `redirect` search param; pass it through
  `internalHref`, which refuses other sites. After a login `GuestOnly` navigates, so the page must not.
- Logging out loads the page anew, so the next user sees none of the previous user's data.
- Forms use `SubmitButton` and `method="post"`: a click before the scripts run must not put a password in the URL.

## Photos

Photos go from the browser straight to Cloudinary (`src/api/photos.ts`): the API signs a permit for each, and
the post carries Cloudinary's signed receipts. Files never pass through our server. Photos upload when the
post is sent, and a retry sends only the missing ones.

## Security headers

`src/proxy.ts` sends a Content-Security-Policy with a new nonce for every page
(`src/server/contentSecurityPolicy.ts`). A new outside address for images or requests must be added there.
Other headers are in `next.config.ts`.

## PWA

The app can be installed (`public/manifest.json`). `public/sw.js` only shows `public/offline.html` when a page
is opened without a connection; change its cache name when that page changes. Don't cache API responses
(personal data) or map tiles (OpenStreetMap's tile policy forbids offline use).

## Commits

Commit messages are a single subject line with no body. Put the explanations in the PR description.

## Backend

The API is `linkup-api`, checked out next to this repo as `../linkup-api`. Its latest branch is the
source of truth for routes, parameter names and response shapes (`../linkup-api/CLAUDE.md`). Locally
it runs on `http://localhost:5000`. Its `UiServer:Secret` must equal our `API_PROXY_SECRET`.

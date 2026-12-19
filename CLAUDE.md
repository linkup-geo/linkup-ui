# LinkUp UI

Frontend of LinkUp, a geo-social network: a feed of posts with photos and a location, comments,
likes, follows, people search, posts around a place, a heatmap and clusters, and user routes on a map.

React 19 SPA with TypeScript 6 and Vite 8. TanStack Router (file routes, auto code splitting) and
TanStack Query, MUI 9 (Emotion), react-hook-form + zod, axios, Leaflet / react-leaflet with
OpenStreetMap tiles. Tests: Vitest + Testing Library (jsdom).

## Commands

```bash
npm run dev           # http://localhost:3000; needs VITE_API_URL (see .env.example)
npm run lint          # ESLint (flat config), also sorts imports with --fix
npm run typecheck
npm test              # Vitest
npm run build         # tsc --noEmit && vite build
npm run format        # Prettier, default settings
```

Run `format:check`, `lint`, `typecheck`, `test` and `build` before pushing.

## Layout

```
src/api         axios client and interceptors, one module per API area, queryKeys.ts, token store
src/routes      pages; _protected/ needs a login, _guest-only/ is for visitors. routeTree.gen.ts is generated
src/components  <feature>/ folders (posts, profile, people, maps, auth, ...) and common/ for generic UI
src/hooks       data hooks (TanStack Query): queries, mutations, optimistic updates
src/contexts    AuthProvider (session check, current user, logIn / logOut)
src/types       types that mirror the API's DTOs
src/schemas     zod schemas for forms and URL search params
src/utils       pure helpers (error messages, FormData builders, toasts, image URLs)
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
- Search params are validated with zod schemas in `validateSearch`, with defaults and `.catch()`.
- Page titles come from the route's `head`. Links use the typed wrappers in `common/RouterLinks.tsx`.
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
- Pages use `PageColumn` (640 px). Lists sit in a `Sheet` after a `StickyBar`; on phones they run
  edge to edge with square corners. Pages opened from a list start with a `BackBar`.
- Filters and tabs use `<StickyBar hideOnScroll>`; back buttons and search fields stay in view.
- Check new UI from 320 px up, with a keyboard and with reduced motion.

## Auth

- The access token lives in memory (`src/api/token.ts`); the refresh token is an http-only cookie
  that rotates on every use.
- `refreshAccessToken` (`src/api/refresh.ts`) shares one in-flight request between all callers and
  retries once on a 401, because another tab may have just rotated the cookie.
- The axios response interceptor refreshes once on a 401 and retries the request.
- Route guards are `beforeLoad` in `_protected.tsx` / `_guest-only.tsx` and `throw redirect`. Login
  takes a `redirect` search param. The router is invalidated when the token is cleared.
- `restoreSession` (`src/api/session.ts`) runs once per page load. A `localStorage` flag (no token)
  says whether to wait for it: visitors see public pages at once, protected routes always wait.
- A refresh that can't reach the server rejects; only a refusal (400, 401, 403) means "logged out".
- Logging out clears the whole query cache so the next user sees none of the previous user's data.

## PWA

`vite-plugin-pwa` precaches the app shell only. Don't cache API responses (personal data) or map
tiles (OpenStreetMap's tile policy forbids offline use). Updates wait for the user to press Reload.

## Commits

Commit messages are a single subject line with no body. Put the explanations in the PR description.

## Backend

The API is `linkup-api`, checked out next to this repo as `../linkup-api`. Its latest branch is the
source of truth for routes, parameter names and response shapes (`../linkup-api/CLAUDE.md`). Locally
it runs on `http://localhost:5000` and allows `http://localhost:3000` in CORS.

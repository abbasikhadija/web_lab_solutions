# Week 16 — useEffect and Data Fetching (solutions)

Project: `users-app/` → `npm install` → `npm run dev`. Use the tabs.

| Component | Activity / Task |
|-----------|-----------------|
| `TitleCounter.jsx` | A: `document.title` synced with `[n]` |
| `CartTotals.jsx` | B: bad effects deleted — `total` and `isEmpty` derived during render |
| `UserList.jsx` | Fetch with loading / error / empty / list + `res.ok` check + cleanup · **C**: search box · **Act 1**: Delete · **Act 2**: Favourite toggle |
| `UserDetails.jsx` | **Act 3**: select a user → fetch `/users/:id` with `[userId]` dependency |
| `MovieSearch.jsx` | HW: debounced search (500 ms), all four UI states, AbortController cleanup |

**Screenshots for submission:**
- *Loading*: DevTools → Network → throttling "Slow 3G", reload.
- *Error*: change `API_URL` to `https://api.mydummyapi.com/userzz` (gives 404) → error message shows.
- *Filtered*: type in the search box.

## Viva points
- **Side effect**: anything that reaches outside React's render (fetch, timers, `document.title`, localStorage). Goes in `useEffect`.
- **Dependency array**: none → after every render · `[]` → once on mount · `[x]` → on mount and whenever `x` changes.
- **Cleanup** (the function you return): runs before the effect re-runs and on unmount — clear timers, abort fetches, ignore stale responses.
- **`fetch` doesn't reject on 404/500** — check `res.ok` and throw yourself.
- **Don't use effects for derived state** (`fullName`, totals, filtered lists) — calculate during render.
- **Infinite loop**: `useEffect(() => setCount(count + 1))` with no array → sets state → re-render → runs again forever.
- **Debounce**: wait until typing stops (setTimeout + clearTimeout in cleanup) to avoid a request per keystroke.
- StrictMode runs effects twice in development to help you find missing cleanup.

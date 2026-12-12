# Week 01 — How the Web Works (solutions)

Code: `hello-web/index.html` — right-click → **Open with Live Server**.
The address bar must show `http://127.0.0.1:5500/...`, not `file://`.

---

## Activity A — Client/Server diagram

```
+------------------+     Request (HTTP GET /)      +------------------+
|  Client (Browser)| ----------------------------> |      Server      |
|  shows the page  | <---------------------------- |  sends the data  |
+------------------+     Response (200 OK + HTML)  +------------------+
                                                            |
                                                     +-------------+
                                                     |  Database   |
                                                     +-------------+
```
Client = shows the page. Server = sends the data.

## Activity B — URL teardown

Example URL (made by Live Server, contains all six parts):

`http://127.0.0.1:5500/hello-web/index.html?theme=dark#goals`

| Part     | Value                     | Meaning                              |
|----------|---------------------------|--------------------------------------|
| Protocol | `http`                    | how to talk (no encryption locally)  |
| Host     | `127.0.0.1`               | which computer (your own PC)         |
| Port     | `5500`                    | which door (Live Server)             |
| Path     | `/hello-web/index.html`   | which file/resource                  |
| Query    | `?theme=dark`             | extra options (key=value, `&` joins) |
| Fragment | `#goals`                  | spot on the page — never sent to server |

When you search for something different on a shopping site, the **query** changes.
When you open a different product, the **path** changes.

## Activity C — Status codes (one per family)

| Family | Example | Meaning | Where to find it |
|--------|---------|---------|------------------|
| 2xx | `200 OK` | Request succeeded | Any normal page load |
| 3xx | `301 Moved Permanently` / `304 Not Modified` | Redirect / use cached copy | Open `http://github.com` (redirects to https), or reload a page (304s) |
| 4xx | `404 Not Found` | Client asked for something that doesn't exist | Visit `https://github.com/this-page-does-not-exist-xyz` |
| 5xx | `500/502/503` | Server failed | Visit `https://httpstat.us/503` (a test site that returns any code) |

Rule: **4xx → fix the request. 5xx → fix the server.**

## Activity D — Tool checks

```bash
node -v          # v20.x or newer
npm -v           # 10.x or newer
git --version
git config --global user.name "Sultan"
git config --global user.email "you@example.com"
```
Prettier test: write `<p>   hi</p   >` messy on one line → Ctrl+S → it should reformat.
(Settings → "format on save" → enabled.)

## Activity F — DevTools drills

1. **Network**: reload → click `index.html` → Status `200`.
2. **Console**: type `document.title` → prints `"Hello Web"`.
3. **Elements**: double-click the `<h1>` text, change it, reload — it goes back.
   **Why?** DevTools edits the live DOM in memory, not the `.html` file on disk.
   Reloading downloads the file again.

## Lab — deliberate Console error (one sentence)

Uncomment the line in the `<script>`:
> `Cannot read properties of null (reading 'addEventListener')` — `getElementById`
> returned `null` because no element has that id, so there is nothing to attach a listener to.

## Homework

**Task 1** — paste output of `node -v`, `npm -v`, `git --version`.

**Task 2 — Network detective** (answer template):
- Number of requests: look at the bottom bar of the Network tab ("N requests").
- Largest file: click the **Size** column header to sort; usually a JS bundle or image.
- A non-200 request: often `304 Not Modified` (browser used its cached copy) or
  `204 No Content` (analytics ping that returns nothing).

## Checklist answers (viva-ready)
- **Client**: the browser that requests and displays pages. **Server**: the computer that receives requests and sends responses.
- **200** = OK, **404** = Not Found (client error), **500** = Internal Server Error.
- **Why not `file://`?** It isn't a real HTTP server; some features (fetch, modules) break.

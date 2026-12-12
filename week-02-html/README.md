# Week 02 — HTML Deep Dive (solutions)

| File | Covers |
|------|--------|
| `profile.html` | Activities A–F: skeleton, semantic bones, figure + links, contact form, table, ids/classes/comments |
| `contact.html` | Homework Task 3 (second page, navs link both ways, same footer) |
| `homework-rewrite.html` | Homework Task 2 (div soup → semantic HTML) |
| `images/me.svg` | Image used in the `<figure>` |

Open `profile.html` with Live Server.

## How to test each activity
- **B**: View Source → you see `header, nav, main, article, section, aside, footer`.
- **C / F**: click *Skills / About / Contact* in the nav → page jumps to that `id`.
- **D**: click each label → its input gets focus. Delete `for="phone"` → clicking "Phone" no longer focuses. Put it back. Submit empty → browser blocks it (`required`).
- **Validator**: paste each file into https://validator.w3.org/#validate_by_input

## Homework Task 1 — Semantic teardown (what to label on any homepage)
Top bar with logo = `header`, menu links = `nav`, big middle area = `main`,
each news/blog card = `article`, sidebar = `aside`, bottom links = `footer`.

## Homework Task 4 — Reflection (sample, write your own)
In the blog rewrite I almost used `<div class="date">` for the date, but I used
`<time datetime="...">` so browsers and search engines understand it is a date.
I also replaced the clickable `<span>` with a real `<a>`, because links work
with the keyboard and without JavaScript.

## Viva points
- **Semantic element**: a tag whose name describes its meaning (`<nav>`, `<article>`), not just its look.
- **`article` vs `section`**: article stands alone (a post); section is a themed part of something, usually with a heading.
- **`id` vs `class`**: id is unique on the page; class can be reused on many elements.
- **Void elements**: no closing tag — `img, br, hr, input, meta, link`.
- **`alt`**: text alternative for screen readers and when the image fails; `alt=""` for decoration.
- **`rel="noopener noreferrer"`**: with `target="_blank"`, stops the new tab from controlling the old one and hides the referrer.

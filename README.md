# Daksh Gupta · portfolio

Plain HTML, CSS and JavaScript. No frameworks, no build step, no outside
dependencies (fonts are self-hosted in `media/fonts/`). Hosted on GitHub Pages.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home (beige), with the chain-reaction machine and its four drawers |
| `research.html` | Research (beige, thermal accent) |
| `hobbies.html` | Rockets & planes ("launch pad" theme) |
| `music.html` | Music (dark purple) |
| `blog.html` | The thought lab, the list of posts ("lab notebook" theme) |
| `post-*.html` | One file per blog post |
| `post-template.html` | Copy this to start a new post |
| `404.html` | Page-not-found |
| `style.css` | All styling, one theme block per page |
| `main.js` | All behaviour; **your content lists are at the top** |
| `media/` | Photos, CV, fonts, favicon |

## Everyday edits

All in the **YOUR CONTENT** block at the top of `main.js`:

- **Add a music video:** add `{ id: "YOUTUBE_ID", title: "Song", kind: "cover", note: "Keyboard cover · 2026" }` to `VIDEOS`.
- **Add a publication:** add an entry to `PUBLICATIONS` (tag `cooling` or `turbulence`).
- **Add a blog post:** copy `post-template.html` to `post-your-idea.html`, write it, then add it to the top of `POSTS`.
- **Links:** fill in Scholar, LinkedIn, GitHub and YouTube in `LINKS`. Empty ones stay hidden.
- **Rocketry progress bar:** change `ROCKETRY_PROGRESS`.

## Photos to add in `media/`

| File | Where it shows |
| --- | --- |
| `portrait.jpg` | Home hero (portrait, about 4:5) |
| `rocketry-1.jpg` | Hobbies, rocketry card (16:9) |
| `aero-1.jpg` | Hobbies, aeromodelling card (16:9) |
| `gallery-1.jpg` … `gallery-6.jpg` | Hobbies gallery (4:3) |
| `CV.pdf` | "CV (PDF)" buttons |

Until a file exists, a labelled placeholder shows in its place.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Publish

Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root.

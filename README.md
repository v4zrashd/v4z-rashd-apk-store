# V4Z RASHD APK STORE

A premium **black + neon-red cyberpunk** Android app store, built as a fully static
responsive website. Recreates the V4Z RASHD reference design — red moon, hooded
hacker artwork, glowing borders and dark glass cards — on both desktop and mobile.

**Live:** https://v4zrashd.github.io/v4z-rashd-apk-store/

---

## ✨ Features

- 🖤 Premium black background with neon red glow, grid and scanline effects
- 🎯 Hero banner using the official `V4-Z-RASHD-store-background.png` artwork
- 🧭 Working navigation: Home · Apps · Categories · Premium · About · Contact
- 🔍 Live search across name, developer, description and package name
- 🏷️ 8 category filters: All, Games, Tools, Entertainment, Security,
  Personalization, Photography, Premium
- 🃏 App cards with logo, name, version, file size and a direct **Download** button
- 📱 Dedicated mobile layout with slide-down drawer **and** a bottom navigation
  bar that carries the RASHD profile logo
- 📄 App detail page: large icon, description, full metadata, screenshots,
  download button and related apps
- 🔐 Login + contact modals with client-side validation
- ⬇️ Every download button links to the **official** package (F-Droid or GitHub
  Releases) — nothing is re-hosted

## 📊 Data integrity

Nothing on this site is invented. Every figure was fetched and re-checked on
2026-12-29:

| Field | Source |
| --- | --- |
| Version / version code | F-Droid repository API |
| File size | `Content-Length` of the real APK (F-Droid) or GitHub release asset |
| Download counter | GitHub Releases API `download_count` |
| Updated date | `Last-Modified` header of the APK / release `published_at` |
| Icon | Official F-Droid listing icon, fastlane `icon.png`, or launcher icon extracted from the package |
| Screenshots | Official F-Droid listing or the project's own fastlane metadata |

There are **no fake ratings, install counts or "happy users" numbers** — the
sidebar only shows totals computed from the 22 real records in `js/data.js`.

## 🗂 Structure

```
v4z-rashd-apk-store/
├── index.html          # store home (hero, categories, grid, sidebar, about, contact)
├── app.html            # app detail page (?id=…)
├── css/style.css       # full cyberpunk theme + responsive rules
├── js/
│   ├── data.js         # the verified application catalogue
│   ├── ui.js           # shared header / drawer / modal / search behaviour
│   ├── main.js         # home page rendering and filtering
│   └── app.js          # detail page rendering
└── assets/
    ├── logo.png        # V4Z RASHD wordmark (cropped from the official artwork)
    ├── avatar.png      # RASHD profile logo (header, drawer, footer, bottom nav)
    ├── icons/          # 22 official app icons
    └── shots/          # 49 official listing screenshots
```

## 🚀 Run locally

```bash
git clone https://github.com/v4zrashd/v4z-rashd-apk-store.git
cd v4z-rashd-apk-store
python3 -m http.server 8000
# open http://localhost:8000
```

No build step, no framework, no dependencies — plain HTML, CSS and JavaScript.

## 📄 License

MIT — see [LICENSE](LICENSE).

App names, icons and screenshots remain the property of their respective
developers and are used here for identification and download purposes only.

# Zev Schachter BJJ

One-page pitch site for Brazilian Jiu Jitsu programs in English-speaking yeshivot in Israel.

## Stack

Static site (`index.html`, `styles.css`, `main.js`) served by a slim Deno Deploy entry (`main.ts`).

```bash
deno task start
```

## Assets (TODO from Zev)

Place photos in `img/`:

| File | Notes |
|------|--------|
| `hero.webp` / `hero.jpg` | From `zevnaftoli-hero.jpg` — hero under 350KB |
| `portrait.webp` | Who I Am (4:5) |
| `teaching.webp` | Optional / future |
| `og-image.jpg` | 1200×630 crop of hero with tagline |

Convert example:

```bash
cwebp -q 82 zevnaftoli-hero.jpg -o img/hero.webp
# also keep an optimized JPEG fallback as img/hero.jpg
```

## Open stubs (do not invent)

1. Portrait + teaching photos  
2. WhatsApp number (`wa.me`) and email (`mailto:`)  
3. Insurance/liability sentence in Safety  
4. Domain (canonical + absolute `og:image`)  
5. Belt rank — only if Zev wants it listed  

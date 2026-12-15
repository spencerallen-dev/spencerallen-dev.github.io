# spencerallen-dev.github.io

Personal site for Spencer Allen: https://spencerallen.me/

Plain HTML, CSS and JavaScript. No build step. Hosted on Netlify (DNS via Cloudflare).

## Structure

```
├── css/style.css        # All shared styles (colours are CSS variables at the top)
├── js/main.js           # Shared script: visitor logging, reveal-on-scroll, particle background
├── js/blog.js           # Blog list and single-post view
├── index.html           # Home
├── about/index.html     # About
├── tech/index.html      # Tech overview
├── projects/index.html  # Projects
├── blog/                # Blog (index.html + posts.json)
├── trustablesource/     # Unlisted page (noindex, disallowed in robots.txt)
├── 404.html
├── netlify/functions/log-ip.js  # Logs visits to a Discord webhook (needs WEBHOOK_URL env var)
├── netlify.toml         # Netlify build settings and security headers
├── robots.txt, sitemap.xml, llms.txt
└── CNAME
```

## Notes

- Colours and fonts live in `:root` in `css/style.css`.
- The visitor logger needs a `WEBHOOK_URL` environment variable set in Netlify (Site settings → Environment variables). Never commit the webhook URL.
- Blog posts go in `blog/posts.json`; see `BLOG_GUIDE.md`.

# Purslane Queen

Flower garden journal and photo gallery. Live at https://purslanequeen.com

Built with Next.js, deployed on Cloudflare, photos hosted on Cloudflare R2.

## Adding content
- New gallery: copy `templates/gallery-template.md` to `content/gallery/`, fill it out, push.
- New blog post: copy `templates/blog-template.md` to `content/blog/`, fill it out, push.
- Push to GitHub and Cloudflare rebuilds the site automatically.

## Local preview
```
npm install
npm run dev
```

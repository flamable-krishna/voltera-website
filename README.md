# Gokul's Blog

A personal blog built with Jekyll and published automatically with GitHub Pages at https://flamable-krishna.github.io/voltera-website/

## Write a new post

**Easiest (in your browser):** click **+ Write post** in the site header — it opens GitHub's file editor with a pre-filled `_posts/` filename.

**In VS Code:**
1. Copy `post-template.md` into `_posts/` and rename it `YYYY-MM-DD-your-title.md` (e.g. `2026-12-27-my-first-post.md`).
2. Edit the `title`, `date`, and `tags` in the YAML header, then write your post in Markdown below it.
3. Save and push: `git add -A && git commit -m "New post" && git push` (or use Source Control → Sync Changes).

GitHub Pages rebuilds the site automatically; your post appears within a minute or two.

## Customize

- Site title, description, and author: `_config.yml`
- Colors and layout: `assets/css/style.css`
- Header and footer: `_layouts/default.html`

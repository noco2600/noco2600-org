# NoCo 2600 Site Usage Guide

## Adding a post

Copy `_posts/_template.md` to a new file in `_posts/` named `YYYY-MM-DD-your-title.md`, then fill it in. The template has the front matter, a details table, an agenda, and a formatting cheat sheet; it is never published itself. The date in the filename controls the order posts appear on the home page.

**Front matter** (the block between the `---` lines at the top):

```yaml
---
title: "Your Post Title"
date: 2026-06-01
author: "Your Name or Handle"
category: announcement
---

Your content here in Markdown.
```

`author` is optional. If set, it shows as a byline next to the date; leave the line out for no byline.

### Categories

| Category       | Badge color | Use for |
|----------------|-------------|---------|
| `announcement` | Yellow        | Upcoming meeting details, venue, agenda |
| `news`         | Periwinkle  | Security news roundups, CVE highlights, research links |
| `meeting`      | Gold        | Recaps and notes from a past meeting |
| `blog`         | White       | Blogs |
| `spotlight`    | Radical Red | Elevating projects of our community and members |

Each category renders as a neon-outlined badge on the home page and post header.

### Content formatting

Posts are written in standard Markdown:

```markdown
## Section heading

Regular paragraph text. **Bold**, _italic_, `inline code`.

- Bullet list item
- Another item

[Link text](https://example.com)
```

Code blocks with syntax highlighting:

````markdown
```python
print("hello")
```
````

---

## Cold Storage (archive)

[`/cold-storage/`](https://noco2600.org/cold-storage/) holds posts from the old site (2012–2022). Those files live in `_cold-storage/` and are frozen: please don't edit them. New posts always go in `_posts/`.

---

## Publishing

Once your post file is committed and pushed to `main`, GitHub Actions automatically builds and deploys the site. No other steps are needed.

**No tools needed:** you can also do all of this on github.com. Open the `_posts` folder, click **Add file → Create new file**, paste your post, and commit. Editing an existing post works the same way (open it, click the pencil). Every commit to `main` rebuilds and deploys the site.

If you are not pushing directly to `main`, open a pull request — the site deploys once the PR is merged.

**Typical workflow:**

```bash
# 1. Create your post file
# 2. Stage and commit
git add _posts/2026-06-01-your-title.md
git commit -m "Add June meeting announcement"

# 3. Push
git push origin main
```

The site is usually live within a couple of minutes of pushing.

---

## Updating an existing post

Edit the file in `_posts/` and push. The deploy triggers automatically, same as adding a new post.

Do not change the filename — the filename slug becomes part of the post's URL. Changing it will break any existing links to that post.

---

## Local preview

Requires Docker Desktop running.

```powershell
# Start the local dev server
docker compose up -d

# Open http://localhost:4000 in a browser
# The site auto-refreshes when you save a file

# Stop when done
docker compose down
```

Logs (useful if something looks wrong):

```powershell
docker compose logs -f eleventy
```

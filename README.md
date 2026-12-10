# Reilly Birkett — Portfolio

A static, single-page portfolio (plain HTML, CSS, and a little JavaScript). No build step, no frameworks, so it deploys to Vercel as-is and is easy to edit.

## Files

```
index.html        All page content, including each project's pop-up details (the <template> blocks near the bottom)
styles.css        Colors, fonts, layout (colors are the CSS variables at the top)
script.js         Mobile menu, project pop-ups, scroll fade-ins, Tally form loader
vercel.json       Clean URLs + image caching
favicon.ico/.png  RCB logo favicon
img/              Photos, logos, and work samples
  work/           Project images shown inside the pop-ups
  logos/          Client logos
```

## Deploy on Vercel (Hobby plan)

1. Create a new GitHub repository (e.g. `rcb-portfolio`) and upload everything in this folder to it (GitHub → Add file → Upload files, or `git push`).
2. In Vercel, click **Add New → Project**, import the repo, keep **Framework Preset: Other**, leave the build command empty, and click **Deploy**.
3. Every time you commit a change to GitHub, Vercel redeploys automatically.

## Common edits

- **Text:** search `index.html` for the sentence and change it.
- **A project's pop-up:** find `<template id="p-...">` (e.g. `p-tvbc`, `p-tt`) and edit the text, links, or images inside it.
- **Add a project:** copy one `<button class="card" data-project="...">` card and one matching `<template id="p-...">`, and give both the same new key.
- **Swap an image:** replace the file in `img/` with one of the same name, or update the `src` path.
- **Contact form:** the Tally form ID is `vXybNv` in the `#contact` section. Edit the form's questions in Tally; changes show up here automatically.
- **Colors:** change the variables at the top of `styles.css` (`--butter`, `--navy`, `--periwinkle`, etc.).
- **Resume download (optional):** add `resume.pdf` to this folder and a button like `<a class="btn btn-ghost" href="/resume.pdf">Resume ↓</a>` in the hero.

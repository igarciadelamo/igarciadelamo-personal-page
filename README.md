# Hi, I'm Isidro 👋

This is the repo behind [igarciadelamo.es](https://www.igarciadelamo.es): my personal page, my online CV, and a good excuse to show a few projects.

## What's inside

It's a one-pager. Everything you see lives in `index.html`:

- **Home** — the elevator pitch, kept short.
- **About** — who I am and what I enjoy building.
- **Resume** — jobs in reverse chronological order, as the internet intended.
- **Projects** — a few things I've built, with screenshots and modals.
- **Contact** — social links and email.

Around it:

- `css/` — base styles, layout, media queries and fonts.
- `js/` — vintage jQuery for smooth scrolling, modals and sliders. It works; we don't touch it.
- `images/` — profile picture, background and project screenshots.

No bundler, no `node_modules`, no 47 dependencies. Just files a browser understands.

## Run it locally

It's a static site, so any server will do:

```sh
python3 -m http.server 8765
```

Then open <http://127.0.0.1:8765>. Opening `index.html` directly mostly works too, but a server keeps fonts and relative paths happy.

## Editing it

- Text and sections: `index.html`.
- Colours, spacing and typography: `css/default.css` and `css/layout.css`.
- New project: copy one `.portfolio-item` block and its matching popup modal.

If you spot a typo or something broken, an issue or PR is very welcome.

## Credits

Built on the [CeeVee](https://www.styleshout.com/) template by Styleshout, with Font Awesome icons and Open Sans. The career, the projects and the opinions are mine.

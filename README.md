# DigiPen Singapore OIP Guide

The unofficial wiki for the DigiPen Singapore OIP (Overseas Immersion Program). The goal is to make sure all students have a safe, successful, and memorable OIP experience.

## 👉 Read the guide: [tshhhhh.github.io/DP-OIP-Guide](https://tshhhhh.github.io/DP-OIP-Guide/)

| Campus | Link |
|---|---|
| :us: Redmond, USA | [Open the Redmond guide](https://tshhhhh.github.io/DP-OIP-Guide/redmond/) |
| :ceuta_melilla: Bilbao, Spain | [Open the Bilbao guide](https://tshhhhh.github.io/DP-OIP-Guide/bilbao/) (work in progress) |

The site works on phones, has search, and has a unit converter for imperial measurements.

This wiki is managed by the DigiPen Singapore SMC team. Content may become out of date. If something is wrong or missing, please help us correct it.

---

## How to contribute

You do not need to know how to code. All pages are Markdown files in the [`docs/`](docs/) folder.

### Option 1: Edit on GitHub (easiest)

1. Open the page on the site.
2. At the bottom of the page, click **Suggest a change to this page**.
3. Make your change in the GitHub editor.
4. Click **Commit changes** and then **Propose changes**. GitHub makes a fork and a pull request for you.

An SMC member reviews the pull request. After the merge, the site updates automatically in about one minute.

### Option 2: Edit on your computer

Use this option for bigger changes, such as new pages. You need [Node.js](https://nodejs.org/) 20 or newer.

1. Fork this repository and clone your fork.
2. Install the packages:
   ```sh
   npm install
   ```
3. Start the local site:
   ```sh
   npm run docs:dev
   ```
4. Open the URL that the command shows. The page reloads each time you save a file.
5. Before you open a pull request, make sure that the site builds:
   ```sh
   npm run docs:build
   ```
6. Commit your changes, push them to your fork, and open a pull request to `main`.

### Option 3: Message us

If you do not want to use GitHub, send your suggestion to any SMC member on Telegram.

### Where things are

```
docs/
├── index.md              Home page
├── redmond/              Redmond pages (one file for each topic)
├── bilbao/               Bilbao pages
└── .vitepress/
    ├── config.mts        Site title, top menu, and sidebar
    └── theme/            Colors and custom components (for example, the unit converter)
```

### Add a new page

1. Make a new `.md` file in the correct folder, for example `docs/redmond/healthcare.md`.
2. Start the file with a `# Title` line.
3. Add the page to the `sidebar` in [`docs/.vitepress/config.mts`](docs/.vitepress/config.mts), for example `{ text: 'Healthcare', link: '/redmond/healthcare' }`.

### Writing tips

- Write for a student who has never been overseas.
- Add the date for information that changes, for example prices, tax rates, or rules. Example: "10.3%, as of 7 Apr 2025".
- Use callout boxes for important notes:
  ```md
  ::: warning Late check-in fee
  Late check-in costs USD $100 per person.
  :::
  ```
  The available types are `tip`, `info`, `warning`, and `danger`.
- See the [VitePress Markdown guide](https://vitepress.dev/guide/markdown) for more features.

## Deployment

Each push to `main` starts the [deploy workflow](.github/workflows/deploy.yml). The workflow builds the site and publishes it to GitHub Pages. In the repository settings, **Settings → Pages → Source** must be set to **GitHub Actions**.

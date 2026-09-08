# Python Notebook Guide

A student-facing site with a homepage and three independent OS pages:

- /windows
- /macos
- /linux

Each page has isolated tabs for Google Colab, VS Code, JupyterLab / Notebook, Miniconda, and a text editor workflow. Windows includes Notepad++; macOS and Linux explain native alternatives.

## Run locally

Install Node.js 22.13 or newer, then run:

    npm ci
    npm run dev

Open the localhost address printed by the server. Build for deployment with `npm run build`.

## Edit the guide

- `app/page.tsx`: homepage
- `app/guide.tsx`: shared OS-specific instructions and resource links
- `app/windows/page.tsx`, `app/macos/page.tsx`, `app/linux/page.tsx`: OS routes and titles
- `app/globals.css`: responsive styles
- `app/layout.tsx`: navigation and shared metadata

This website teaches setup; it does not run Python in the page itself. Students run code in the selected notebook platform. No PowerPoint files are needed.

## Resource maintenance

Links point to official Python, Microsoft, Jupyter, Google, Anaconda, and Notepad++ resources. Python download guidance uses stable releases instead of pinning changing installer filenames. The conda example uses Python 3.12; change it if the course requires another version.

The supplied reference page could not be retrieved during development. The design follows the requested simple, text-first teaching style and does not copy its content.

## Hosting

The public GitHub repository is https://github.com/igargouri10/csci384-jupyter-tutorial.

GitHub Pages builds with `npm run build:pages` and publishes `dist/client` using `.github/workflows/pages.yml`. In repository Settings → Pages, set Source to GitHub Actions. The public site URL is https://igargouri10.github.io/csci384-jupyter-tutorial/ once the deployment succeeds.

The Pages build sets the repository base path and checks that all five pages are exported. `scripts/build-pages.mjs` applies a temporary compatibility fix for base paths and trailing slashes in the pinned Vinext static renderer, then restores the installed file. Revisit this fix when upgrading Vinext.

The default `npm run build` retains the separate Sites/Vinext hosting setup. `.openai/hosting.json` identifies that private preview; it contains no credentials.

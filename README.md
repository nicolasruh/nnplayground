[https://nnplayground.com](https://nnplayground.com)


### How to run

After cloning the repository, run:
- ``npm install``
- ``npm start``
- Then open ``http://localhost:8080`` in your browser

For active development with automatic rebuilds when files change, use:
- ``npm run dev``
- Then open ``http://localhost:8080``

If you only want to rebuild without a server, use ``npm run build``.

For cleanup checks (unused locals/parameters), use:
- ``npm run check:unused``

Run the focused regression tests with ``npm test`` after building.

The production bundle uses an external source map. The largest remaining
contribution is the bundled example data, especially QuickDraw; loading
projects on demand could reduce the initial download in a future change.

### Share a Prototype Online (GitHub Pages)

This repository includes a workflow at ``.github/workflows/deploy-gh-pages.yml`` that deploys the app to GitHub Pages on every push to ``main``.

Setup once:
- Push this repository to GitHub.
- In GitHub: ``Settings -> Pages``.
- Under ``Build and deployment``, set ``Source`` to ``GitHub Actions``.
- Push to ``main`` (or run the workflow manually under ``Actions``).

Your prototype will then be available at:
- ``https://<your-user>.github.io/<your-repo>/``

Notes:
- For private repositories, GitHub Pages availability depends on your GitHub plan.
- The deployment artifact includes ``index.html``, ``main.css``, ``favicon.ico``, ``dist/``, ``Projekts/`` and ``worksheets/`` (online worksheets, see ``worksheets/README.md``).
- ``data_resources/`` remains in the repository for future project generation but is intentionally not included in the prototype deployment.
- The Docker image serves the same app, example projects and worksheets as the Pages artifact.

### How to contribute
No rules, I'll accept any improvements. 

Weights can be edited through the JSON editor; a direct slider on individual
connections would be a possible future improvement.

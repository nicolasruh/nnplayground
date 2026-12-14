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

### Sharing a project link

**Share this project via link** creates a self-contained link and attempts to
copy it automatically. Recipients need access to the same website; a localhost
address only works on their own computer. Anyone with the link can see its
contents. The link opens the saved project state, not subsequent edits.

Links are limited to 8,000 characters to improve compatibility, although
individual apps and platforms may impose lower limits. The share button is
available only when the complete project, including all samples, fits. For
larger projects, share the project as a JSON file instead.

### Sharing and combining data

Under **Data**, use **save data via JSON** to select samples and save or copy
them without project settings or weights. Share the file through an existing
classroom channel. **Edit or load data via JSON** accepts one or several files
as a replacement preview. **Combine data** instead starts with the current
data and previews additions from data or project JSON files; nothing changes
until **set data**.

Imports check dimensions, target labels and numeric values in the 0–1 range.
Exact duplicates are skipped by default and can be included in **combine data**
when the train/test assignment matches. Conflicting targets are reported and can be
included explicitly only when train/test assignments agree; input overlap
across train and test is reported and imported overlaps are skipped. Existing
data is never silently removed. Missing labels are reported; matching sizes
and labels do not establish that the data has the same meaning. The current
architecture and weights remain unchanged when combined data is applied.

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

# One ProACT. A New Chapter.

A standalone, internal strategic vision experience. It has no backend, build step, paid services or package installation.

## Run locally

From this directory run `python3 -m http.server 4173`, then open `http://localhost:4173`. A local web server is required for JavaScript modules; opening the HTML file directly may not work.

## Present and explore

Choose **Presentation mode** for a full-screen scene-by-scene experience. Use the arrow keys, space bar, swipe gestures, on-screen arrows or chapter selector to navigate. Presenter notes include talking points, context, the next chapter and elapsed time. Each chapter is budgeted at approximately two minutes, for a 34-minute presentation. Fullscreen and hiding controls are optional. **Explore the vision** opens the same content as a scrollable story with expandable detail.

## Update content

Edit `content.js`: the `chapters`, `pillars`, `roadmap`, `metrics` and `journey` exports are the shared content source. Each chapter has a `status` field (currently `proposed`), and each metric has a nullable `value` for future approved data. Update both the data and its display when approved figures are ready; no numbers are currently displayed. Roadmap priorities are proposed and subject to leadership approval. The logo and skyline image are local assets. The optional web fonts fall back to local serif and sans-serif fonts if unavailable.

## Deployment

Serve these static files behind your organisation's authenticated access control. This site contains internal strategic material and has no authentication of its own; do not deploy it publicly. A future strategy hub can add structured updates alongside the existing content model without introducing a backend for this release.
# proact-2027
# proact-2027
# proact-2027

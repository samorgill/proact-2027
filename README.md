# A New Frontier. Living & working abroad.

ProACT Partnership’s internal 2027 strategy website. The site uses static HTML, CSS and JavaScript without a build step or backend.

## Run locally

From this directory run `python3 -m http.server 4173 --bind 127.0.0.1` and open `http://127.0.0.1:4173/`. Serve the files over HTTP so the browser can load the JavaScript modules.

## Present and explore

Use **Presentation mode** to walk through the 21 chapters. Navigate with arrow keys, space, swipe, the on-screen controls or the chapter selector. Presenter notes include speaking prompts, estimated time, the next chapter and an elapsed timer. **Explore the vision** opens the same chapters with expandable detail. The home page links directly to the overseas partner network, ProACT Events, the ProACT Way and Diamond Clients.

For rehearsal, open **Presenter notes** to read the suggested opening, key transitions and close in Sam’s voice. The notes distinguish suggested remarks from the sourced ProACT Sam Says lines shown in the presentation.

## Update content

`content.js` contains the vision, chapter text, presenter notes, strategy and interactive material. Edit the shared data there to update both modes. Chapter statuses, roadmap priorities and client tiers are proposed. Specific countries, seminar dates and launch arrangements can be added when agreed.

## Deployment

Serve the static files behind the organisation’s authenticated access control. This site contains internal strategy and has no authentication of its own. Publish the directory containing `index.html` as the site root.

# Rekala Studio Documentation

This folder contains the Rekala Studio documentation for Windows. Visitors can open the [online manual](https://senacand.github.io/rekala-web/docs/) or use the local build. The static files in `dist` include the search index, typeface, examples and videos. The website runs independently of the Windows app.

[Writing for Rekala Studio](WRITING.md) explains what belongs on the home page, in the manual, in the reference and in a tutorial.

## Building the site

Use Node.js 20 or later. Run the commands from the folder that contains `package.json`.

~~~sh
npm ci --ignore-scripts
npm test
npm run dev
~~~

`npm test` builds the site and checks its contents. `npm run build` only builds it. `npm run dev` opens a server on [127.0.0.1:4350](http://127.0.0.1:4350/). Set `PORT` to use a different port.

Edit Markdown, examples, images, style sheets, browser scripts or `data/mcp.txt` and reload the page. Restart the server after changing a generator module or a JSON reference file. The server accepts requests from this computer only. Use the generated static files for hosting.

## Finding the source of a page

| To change | Edit |
|---|---|
| The introduction on the front page | `content/index.md` |
| Home sections, the editor tour or a directory | `topics.mjs` |
| Navigation order, labels or alternate search terms | `book.mjs` |
| An article | `content/<id>.md` |
| Page layout and navigation | `components.mjs` and `manual.css` |
| Screenshots, players and comparisons | `figures.mjs` and `figures.css` |
| Interactive explanations | `demos.mjs` and `interactive.js` |
| Tables, catalogue entries and previews | `library.mjs`, `descriptions.mjs`, `reference.css` and `data` |
| Theme colors | `Palette.csv`, using the Rekala Studio dark and light tokens |
| Build, syntax coloring and local preview | `build.mjs` |
| Browser behavior and search | `manual.js` and `guide-search.js` |
| Checks for navigation, examples and common searches | `check.mjs` |

Each article has a permanent ID in `book.mjs`. For example, `views` uses `content/views.md` and generates `views.html`. Add a short title and a description to the section that owns the article. Use one `#` heading in the file. The first paragraph tells readers what the page covers. Headings with `##` become section links. To link to a section, use a relative URL such as `views.html#which-view-do-i-use`.

## Inserting an example

Put a directive on a line of its own, with a blank line on each side. Use the existing articles as working examples.

~~~text
::image|objects|The camera is selected on the Daybreak timeline.|The Inspector on the right shows the lens settings.
::source|Cue.rekalascene|json
::download|Cue.rekalascene|Right on cue|A two-second title
::fields|camera|x y z
::links|views|stack|camera-system
~~~

`::image` reads a PNG in `static/media`. The third field describes what the screenshot shows. The fourth is the visible caption. `::source` reads a file in `examples`. `::download` links to a file in `static/downloads`. `::fields` looks up numeric properties in `data/controls.json`. `::links` offers related pages by ID. To show a key on the keyboard, put `key:Space` between backticks.

To compare the same shot in all three views, use `::views`. For a specific interaction, see `::layerDemo` in [How layers combine](content/stack.md), `::curveDemo` in [Keyframes and curves](content/animation.md) and `::targets` in [Effects and their targets](content/effects.md).

## Updating the reference

Use a disposable project to verify each change in the editor. Inspect the actual menus and values. The documentation build has no connection to a running instance of Rekala Studio.

- `catalog-data.mjs` converts local MCP captures to the public effect, transition, pack, Inspector and tool lists. Run `node catalog-data.mjs <capture-folder>` with `fxparams.json`, `transitions.json`, `packs.json`, `pack-info.json`, `field-info.json` and `tools.json`. The normal build uses the checked-in results. Keep raw captures outside this site.
- Write the short explanation for each tool in `data/mcp.txt`. Keep its name identical to the MCP command. Confirm the list of read-only commands against the editor.
- For effects, capture the original frame and each change at the same tick. For picture transitions, use the same pair of scenes and center the change on the cut. `static/gallery` holds posters and silent previews. Keep the asset names in sync with the IDs in `library.mjs`.
- For a motion preset, start from `Orbit.rekalascene`, apply the preset, then read the actual keys into `data/motion.json`. The example movies run at 60 fps, with 18 ticks before the first key. Check the jump buttons at the beginning, middle and end of the motion.
- Check the [latest stable editor](https://github.com/senacand/rekala-studio/releases/latest). Compare the files in `Skills/rekala-studio` and `SDK` with the downloads under `static/downloads/`. Compare the SDK ZIP and Unity package with the released copies. Match quoted code to the editable download. Keep the shader, recipe and built Rekala Look together in `BigDots.zip`.
- Use only public examples. Check screenshots, labels, metadata and downloadable files for private names, file paths or project footage.

Keep product version numbers out of headings, instructions and download names. Update the manual when behavior changes. Check the inventory counts in `check.mjs` against the editor when adding or removing features.

## Verifying and distributing

Run `npm test`. Open `dist/index.html` from disk and repeat the same checks with the local server. Switch themes, narrow the window to a phone width and navigate using only the keyboard. Follow a search result directly into an effect or transition. Test a video seek, a comparison, a local file path and a hosted download.

Distribute the contents of a freshly built `dist` folder, including subfolders, licenses and `SHA256SUMS.txt`. Leave the source tree and `node_modules` out of the download. Extract a copy to another folder and open `index.html` there before shipping. The server needs to support byte ranges for video seeking. The local copy needs no server.

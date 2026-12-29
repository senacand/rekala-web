# Rekala Studio website

[Website](https://www.rekala.app/) · [Documentation](https://www.rekala.app/docs/) · [Editor source](https://github.com/senacand/rekala-studio) · [Windows and Linux releases](https://github.com/senacand/rekala-studio/releases)

This repository contains the Rekala Studio homepage, editor recordings, documentation, code examples and sample projects. The [editor repository](https://github.com/senacand/rekala-studio) builds the Windows and Linux packages and hosts their releases.

## Run locally

Use Node.js 22 or newer and npm. Run the following commands from this folder.

~~~sh
npm ci --ignore-scripts
npm --prefix docs ci --ignore-scripts
npm test
npm run dev
~~~

Open [127.0.0.1:4179](http://127.0.0.1:4179/). Set the `PORT` environment variable to use a different port. After you edit the source, run `npm run build` in another terminal and refresh the page. The static files in `dist/` also work from disk.

| To change | Edit |
| --- | --- |
| Homepage, demos and navigation | `src/index.html`, `src/app.js`, `src/style.css` |
| Link previews | `scripts/social.cjs` uses the homepage description and the topic summaries in `docs/book.mjs`. The public URL comes from `site.json`. |
| Recorded video, images and project downloads | `src/media/`, `src/presets/`, `src/samples/` |
| Manual, tutorials and reference | [Docs source](docs/README.md) and [writing conventions](docs/WRITING.md) |
| Skill, example files and Unity SDK | `docs/static/downloads/` |
| Windows release selection | [Release contract](src/release.js) and [manifest checks](scripts/published.cjs) |

The docs generator also builds a standalone manual under `docs/dist/`. The website build adds home and download links to a copy of that manual. Both output folders are generated.

## How downloads update

Publish a stable [editor release](https://github.com/senacand/rekala-studio/blob/master/docs/releases.md) with the tag format `vMAJOR.MINOR.PATCH`. Make it the latest release on GitHub. The [editor workflow](https://github.com/senacand/rekala-studio/actions/workflows/website.yml) verifies the installer, portable ZIP, FFmpeg source and checksum manifest. It copies the signed [stable feed](src/updates/v1/stable.json) to `master`. That push starts [Check and publish the website](https://github.com/senacand/rekala-web/actions/workflows/pages.yml). The Linux installation instructions link to the same verified release for the AppImage, Flatpak and native Arch package. Drafts, prereleases and duplicate notifications leave the site alone.

The site build verifies the Ed25519 signature and checks the public checksum file against the feed before generating download links. Visitors can still download the installer if JavaScript is disabled. A browser with an older page can read the same [signed feed](https://www.rekala.app/updates/v1/stable.json) as the Windows app and refresh all the links together. Neither uses the GitHub API. The signing key stays in the editor repository’s protected release environment.

If the editor workflow fails, check that all four files are public and the tag is marked **Latest**. Run **Refresh website downloads** on the editor’s `master` branch with the tag field empty. If the download settings already changed but deployment failed, rerun **Check and publish the website** here. The previous site stays online during a failed build.

For local builds and pull requests, `npm test` uses the checked-in download settings. Run `npm run build:release` to check the public release. Keep installer binaries and generated archives out of Git.

The manual and SDK download links stay the same across releases. When an editor feature changes, check the examples, skill and SDK against the published editor. Update the signing notice if the Windows signing status changes.

## Verify and deploy

A push to `master` tests and publishes the site through GitHub Pages. Pull requests run checks without deploying. Use **Settings → Pages → GitHub Actions** as the publishing source. The workflow uploads only `dist/`.

- `npm test` checks release selection, the docs, downloads, anchors and asset paths.
- `node scripts/pages-smoke.cjs` checks the public URL, share tags and release links with JavaScript disabled, an offline or tampered feed and a stale HTML page. Add `--live` to check the published site.
- `npm run test:browser` exercises the editor tour, player, presets, examples and responsive layouts.
- `npm run test:a11y` runs automated accessibility checks. Review reported uncertainties manually.

The browser checks use Chrome or Edge. Set `PW_CHROME` to the executable path if Playwright cannot find a local browser. Run the build before the browser checks.

## Credits

Keep the [media credits](src/licenses/Media-credits.txt), [typeface license](src/licenses/PlusJakartaSans-LICENSE.txt), [icon license](src/licenses/Lucide-LICENSE.txt) and license files in the documentation and examples with their assets. The editor and its components are covered by the [editor license and notices](https://github.com/senacand/rekala-studio/blob/master/NOTICE.md).

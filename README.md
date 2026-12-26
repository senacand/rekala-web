# Rekala Studio website

[Website](https://senacand.github.io/rekala-web/) · [Documentation](https://senacand.github.io/rekala-web/docs/) · [Editor source](https://github.com/senacand/rekala-studio) · [Windows releases](https://github.com/senacand/rekala-studio/releases)

This repository contains the Rekala Studio homepage, editor recordings, documentation, code examples and sample projects. The [editor repository](https://github.com/senacand/rekala-studio) builds the Windows application and hosts its releases.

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
| Recorded video, images and project downloads | `src/media/`, `src/presets/`, `src/samples/` |
| Manual, tutorials and reference | [Docs source](docs/README.md) and [writing conventions](docs/WRITING.md) |
| Skill, example files and Unity SDK | `docs/static/downloads/` |
| Windows release selection | [Release contract](src/release.js) and [manifest checks](scripts/published.cjs) |

The docs generator also builds a standalone manual under `docs/dist/`. The website build adds home and download links to a copy of that manual. Both output folders are generated.

## How Windows downloads update

1. Build the Windows editor through [Build and release](https://github.com/senacand/rekala-studio/actions/workflows/windows.yml). Follow the [release instructions](https://github.com/senacand/rekala-studio/blob/master/docs/releases.md) to test the installer and publish a stable release. Use the tag format `vMAJOR.MINOR.PATCH`.
2. The published site checks GitHub's latest stable release on the homepage and installation page. A new stable release updates the homepage version and the links to the installer, release notes, checksums and matching FFmpeg source. The manual keeps the same address and shows no version number. Builds, drafts and prereleases leave the current links in place. Visitors do not need a GitHub account.
3. Run [Check and publish the website](https://github.com/senacand/rekala-web/actions/workflows/pages.yml) on `master` to refresh the static HTML immediately. Every deployment checks the SHA-256 manifest against GitHub's asset digests. If those checks fail, the previous site stays online.

The page requests only public release metadata from GitHub, without credentials. The links embedded at deployment still work if JavaScript is off or GitHub rate-limits the request. No personal token or access to the editor repository's private settings is required.

The local build and pull request tests use the versions in [site.json](site.json) without network access after dependency installation. Update those versions when retiring an old download. Run `npm run build:release` to verify the current public release before deploying. Keep installer binaries and generated archives out of Git.

The manual and SDK download links stay the same across releases. When an editor feature changes, check the examples, skill and SDK against the published editor. Update the signing notice if the Windows signing status changes.

## Verify and deploy

A push to `master` tests and publishes the site through GitHub Pages. Pull requests run checks without deploying. Use **Settings → Pages → GitHub Actions** as the publishing source. The workflow uploads only `dist/`.

- `npm test` checks release selection, the docs, downloads, anchors and asset paths.
- `node scripts/pages-smoke.cjs` checks the project subpath with JavaScript disabled, a rate-limited API and a newer release. Add `--live` to check the published site.
- `npm run test:browser` exercises the editor tour, player, presets, examples and responsive layouts.
- `npm run test:a11y` runs automated accessibility checks. Review reported uncertainties manually.

The browser checks use Chrome or Edge. Set `PW_CHROME` to the executable path if Playwright cannot find a local browser. Run the build before the browser checks.

## Credits

Keep the [media credits](src/licenses/Media-credits.txt), [typeface license](src/licenses/PlusJakartaSans-LICENSE.txt), [icon license](src/licenses/Lucide-LICENSE.txt) and license files in the documentation and examples with their assets. The editor and its components are covered by the [editor license and notices](https://github.com/senacand/rekala-studio/blob/master/NOTICE.md).

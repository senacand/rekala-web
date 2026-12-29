# Project packages

A **package** copies editable Scenes, Sets or assets from one project to another. Rekala Studio saves your selection and the files it needs in one `.rekalapackage` file.

An imported copy is independent of the original project. To keep edits linked within the **same** project, place the same [Set](sets.html) or [Scene](scenes.html) on each timeline.

## Decide what to take

| What you want | What to select |
| --- | --- |
| A reusable 3D environment | The environment in **Sets** |
| A complete edit with cameras, overlays and sound | The source in **Scenes** |
| Several Scenes that share a Set | Select the Scenes together to keep the shared Set linked after import. |
| A few images, a model or an imported font | The individual files in **Assets** |
| A selection of layers with their animation | Create a [Scene from the selection](scenes.html#make-a-scene-from-a-selection), then select that Scene. |

## Export a package

1. Choose **File → Export package…**. To start with a specific Set, right-click it in **Sets** and choose **Export package…**.
2. Check the selection under **Scenes**, **Sets** and **Assets**. Search by name if the list is long.
3. Look at the count and media size above **Save package…**. Hover over **Required** to see which Scene or Set needs that item.
4. Choose **Save package…** and pick a location. The bar below the viewer shows the transfer progress. You can cancel it there.

::image|package-contents|In the Export package window, Petals appears in Assets with the label Required · image.|The selected Scene needs Petals. To leave that image out, remove the Scene from your selection or change the image it uses first.

Rekala Studio includes linked Scenes and Sets, even when they’re nested. For example, if you export a Scene that uses a Set, the package includes that Set and the media it uses.

### Check before sharing

- **Linked videos.** A package includes a copy of each linked video it needs. [Locate missing files](projects.html#missing-or-changed-files) before packaging. Check that you can share the original recordings.
- **Clips.** Even a trimmed clip can include the entire recording. A nested Scene includes its full timeline too. Check the source files for anything private.
- **Fonts.** An imported font can travel with your titles. A typeface installed on your computer stays there. If you have permission to share the file, import it and use it on the text before exporting.
- **Scripts.** Rekala Studio includes scripts attached to the selection. If a script looks up extra images or data by name, check what it needs and include those assets yourself. You may need to update the script’s paths in the other project.

## Import into a second project

1. Open the destination project. Choose **File → Import package…** and select the `.rekalapackage` file.
2. Keep the entire selection, or hover over an item and choose **Only this**. You can also select it with the arrow keys and press **Shift+Enter**. Rekala Studio keeps all required items selected.
3. Choose **Import**. The new items appear in their respective library tabs. If the project was empty, the first selected Scene can open as its main Scene.
4. To use a Set, open the destination Scene, then drag the imported Set from **Sets** into the 3D view. To use a Scene as a clip, drag it from **Scenes** onto the timeline.
5. Check the shot and save the project. Review any imported Python in **Scripts** before you decide whether to enable it.

If the imported Scene becomes the main Scene in a blank project, it keeps its music guide. An existing project keeps its own guide.

Rekala Studio adds a number to duplicate names and leaves existing Scenes unchanged. Matching media can reuse a file already in the project. If you imported the wrong items, press **Ctrl+Z** immediately after import to undo the whole transfer.

::alias|try-a-package
## Example package

The sample package below contains an animated drawing. You can edit the drawing’s movement after import.

::download|Wildflowers.rekalapackage|Wildflowers|One Scene, a transparent drawing and four animated pin controls · 4 seconds

Import the file and open the Scene named **Sway**. In this example, **Petals** is the image in **Assets**. The layer named **Dancing daisies** contains the animation. [Move a flower with Puppet pins](puppet.html).

## Transfer through MCP

An agent can inspect a selection with `export_package` and list which sources need each file through `usedBy`. For import, put the package inside the destination project and use `import_package` with its relative path. Both tools accept `action="inspect"`. Pass the inspection digest to the import so Rekala Studio can check that the package hasn’t changed. Follow the ticket with `package_status` and read the new IDs before editing.

::links|sets|scenes|files|mcp-tools

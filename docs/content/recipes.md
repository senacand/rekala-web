# Create an editable scene file

A `.rekalascene` file describes the layers and keyframes Rekala Studio should create when you import it. You can use one to share an animated title or turn a list of song cues into editable text layers. The file uses JSON, so you can also write one in a text editor.

## Make a title disappear for half a second

The example file below creates a two-second Scene named **Right on cue**. You’ll edit a keyframe to change how long the title stays hidden.

::download|Cue.rekalascene|Download the example Scene|Right on cue · 2 seconds

1. In a new project, choose **File → Import scenes**. Select `Cue.rekalascene`.
2. Open **Right on cue** and press `key:Space`. The words slide to the center, disappear briefly and return.
3. Expand the **Cue** layer on the timeline. Find **Visible**. Its last diamond turns the words back on at **00:01:12**.
4. Drag that diamond to **00:01:30**. Leave the diamond at **00:01:00** in place.
5. Play from the start. The title should now disappear for half a second.

To make that change in the file instead, replace `[72, 1]` with `[90, 1]` in `visible`. Save the file under a new name and import it into a fresh project to check the result.

## Read the original file

In the example file, **Cue** is a text layer. It sits above a dark blue rectangle named **Night**. Read the two lines under `keys` first. Each pair is `[time, value]`.

::source|Cue.rekalascene|json

The [timeline clock](timeline.html#read-the-clock-and-mark-a-range) counts 60 ticks per second. A duration of `120` covers ticks 0 through 119.

| Tick | What the original file does |
| --- | --- |
| `0` | Shows the title half a unit left of center. |
| `24` | Finishes moving the title to the center. |
| `60` | Sets `visible` to `0`. The text disappears. |
| `72` | Sets `visible` to `1`. The text returns after 12 ticks, or 0.2 seconds. |

Editing an imported layer changes your project. Editing the original file affects the next import. Use **Save** to keep your project, including edits you made on the timeline.

## Set timing and motion

| Field | How to use it |
| --- | --- |
| `start` | Place the beginning of a layer at this tick in its scene. |
| `duration` | On a scene, set its full length. On a layer, set how long the layer appears. |
| `sourceIn` | Skip this many ticks at the beginning of a video or nested scene. |
| `values` | Set a property that stays constant, such as the background color. |
| `keys` | Give each animated property a list of values at increasing whole ticks within the scene. |
| `curves` | Set how values change between keys. Use `smooth`, `linear`, `cubic` or `hold`. Switches such as `visible` use `hold`. |

The times in `keys` belong to the containing scene. If a layer begins at tick 60 and you want it to move immediately, put its first movement key at tick 60. Keys can stay outside a trimmed layer as long as they fall within the scene.

For a cubic curve with explicit slopes, write `[tick, value, inSlope, outSlope]`. See [Change the speed between keyframes](keyframes.html#change-the-speed-between-keyframes).

## Place layers and link scenes

List the layers from front to back. A 2D canvas is two units high. Its center is `(0, 0)` and Y increases upward. Camera output rectangles use fractions of the picture, with the center at `(0.5, 0.5)`. In 3D, distances are in meters.

- To show a camera twice, give it an `id`. Use that ID as the `source` of a `feed` layer in the same scene.
- To [reuse a scene](scenes.html), give a `scene` layer the other scene’s ID as its `source`. Set `"libraryOnly": true` on the source scene if you only want it in the library and in the places where you use it.
- For a transparent background, set `output.values.backgroundAlpha` to `0` in the child scene.
- To [put the picture on a 3D screen](screens.html), set `"plane": true` on the layer. Include a camera that can see the screen.

## Animate a Rekala Look on a camera

This example uses **Midnight**, a Rekala Look that draws a moving clock hand. [Download and extract the effect](looks.html#try-an-animated-rekala-look). Copy the code below into a file named `Clock-test.rekalascene` and save it beside `Midnight.rekalalook`. Import `Clock-test.rekalascene` into a new project.

::source|Clock-test.rekalascene|json

Open the imported Scene, **Clock test**. Expand the camera named **Front** and select its **Midnight** effect. At one second, the **Sweep** control should read `180°`. At two seconds it reaches `360°`. This scene lasts 121 ticks so you can see the last key at tick 120.

The `assets` list gives the file a short name, `Clock`. The effect uses that name in `asset`. For a model, use `asset` for the mesh and `material` for its Rekala Look. Keep referenced files in the same folder as the scene file or in subfolders. Use relative paths.

## If the import fails

- **Unknown property.** Check the [property ID](scene-format.html#property-ids) for the type of layer you’re editing. For example, an effect uses `param_sweep` for the slider labeled **Sweep**.
- **Invalid timing.** Check for two keys at the same tick. If you need a key at tick 120, the scene duration must be at least 121.
- **Value outside the range.** Check the limits in the Inspector. A calculated opacity can fall just below zero.

Undoing an import removes the edit. Files Rekala Studio copied into the project can remain in the project folder.

::links|scene-format|animation|files

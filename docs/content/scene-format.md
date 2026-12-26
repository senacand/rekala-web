# Scene file format

A `.rekalascene` file contains a list of scenes to import. It uses ordinary UTF-8 JSON. Rekala Studio builds editable layers, effects and keys from the file when you choose **File → Import scenes**. After import, you save your work in a [project folder](projects.html).

To share a finished Scene or Set with its files, [export a package](packages.html) from the editor.

To revise an existing scene over MCP, use a [scene document](scene-documents.html). Importing a `.rekalascene` again creates new copies.

## A complete file

This two-second title has two layers. The text draws first in the layer list, placing it in front of the solid background. Its X position changes for the first 24 ticks. The visibility switch turns off at tick 60 and back on at tick 72.

::source|Cue.rekalascene|json

::download|Cue.rekalascene|Download the example|Right on cue · 2 seconds

## File and scene fields

| Field | Type | Meaning |
|---|---|---|
| `version` | Integer | Use `1`. |
| `assets` | Object | Optional map of short names to files in the package folder. |
| `scenes` | Array | One or more scenes, in the order they enter the edit. |

Each entry in `scenes` has its own source clock. A scene can refer to another scene in the same file by ID.

| Scene field | Meaning |
|---|---|
| `id` | Required, unique within this file. Use a short name such as `intro`. |
| `name` | Display name. Defaults to the ID. |
| `duration` | Required length in ticks. A duration of 60 includes ticks 0 through 59. |
| `width`, `height` | Omit both to follow the project. Supply both as even pixel dimensions from 64 through 4096 to fix the shape. |
| `libraryOnly` | Set to `true` to add the source to **Scenes** without placing another copy of it on the timeline. |
| `output` | Settings and effects for Scene Output. It already exists, so omit `kind`. |
| `layers` | Layer objects ordered from front to back. Omit for an empty scene. |

## Layer fields

Give each layer a `kind`. Use `name` for the label in the editor and `id` for references inside the file. A camera with the ID `wide` can supply a feed or take a graphic inside its picture. Repeated `folder` names group rows for organization.

| Kind | Additional fields |
|---|---|
| `text` | `text` supplies the words. `font` can name a font in the asset map. |
| `solid`, `ellipse` | Shape, color and size come from numeric properties. |
| `image`, `video`, `model`, `script` | `asset` names a file in the asset map. |
| `scene` | `source` is another scene’s ID. A scene cannot contain itself, even through another scene. |
| `camera`, `directional`, `point` | Set position, lens or light properties using `values` or `keys`. |
| `cube`, `sphere`, `cylinder`, `floor` | Basic geometry. `material` can reference a compatible Rekala Look. |
| `feed` | `source` is a camera ID from this scene. |

A scene file cannot declare a standalone `audio` layer. To add a soundtrack, import the scene, open it and use [File → Add audio](sound.html).

Set `plane` to `true` on a flat layer to place it in 3D. To draw it in a camera instead, set `inside` to the camera ID and use `afterLayer` to choose the [drawing order](stack.html#put-a-graphic-between-3d-objects). A feed is already a camera picture and cannot become a plane.

## Time and animation

**Scene time** starts at zero and runs at 60 ticks per second. A flat layer’s `start` and `duration` set the part of the scene where it appears. `sourceIn` skips time at the beginning of a video or nested scene. Use visibility keys to time a 3D object.

| Property map | Example | Meaning |
|---|---|---|
| `values` | `{"x": 0.25}` | A fixed value, keyed by property ID. |
| `keys` | `{"x": [[60, 0], [90, 1]]}` | Position X changes from 0 to 1 between seconds 1 and 1.5. |
| `curves` | `{"x": "linear"}` | Change the value at a constant rate between keys. |

A key uses `[tick, value]`. For explicit cubic slopes, use `[tick, value, inSlope, outSlope]`. Ticks must be whole numbers in increasing order, within the scene. They keep their scene time even if the layer starts later.

Numeric curves accept `linear`, `smooth`, `cubic` and `hold`. Switches and choices use `hold`. For example, a layer beginning at tick 60 needs its first motion key at 60 if you want the move to start when it appears.

## Property IDs

The Inspector uses readable labels. Scene files use the shorter IDs below. Pick a layer type to see its built-in controls. Imported rigs, materials and scripts can add their own properties. An assistant can read the exact controls on an existing object with [list_properties](mcp-tools.html#tool-list_properties).

::propertyIds

## Assets and effects

For a file named `sky.png` in a `pictures` subfolder, put `"assets": {"sky": "pictures/sky.png"}` at the top level. Use `{"kind": "image", "asset": "sky"}` in a scene’s `layers`. Keep the files together when you share the package.

The `effects` array belongs on a layer, camera or output. Each entry names a built-in `kind` or an imported effect `asset`. It accepts the same `values`, `keys` and `curves` maps. An effect cannot contain more effects. The [animated Rekala Look example](recipes.html#animate-a-rekala-look-on-a-camera) shows how to set the amount on a camera.

## Import limits

Use a local file up to 128 MB. A file can declare up to 8,192 assets and 2,000 scenes. The timeline can span up to six hours. Keep the project within 4,096 objects, including outputs and effects. Unknown fields and out-of-range values stop the import. Check the scene and property named in the error first.

::links|recipes|files|shader

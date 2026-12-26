# Scene documents

A scene document describes one Scene or [Set](sets.html) in JSON. An MCP client can use it to change layers, keyframes and effects together. You can [compare the proposal with the current edit](review.html#review-a-scene-proposal) before putting it on your timeline.

See [Document structure](declarative-reference.html) for the fields shared by Scenes and Sets. To import media or edit several Scenes together, use a [project document](project-documents.html).

If you’re writing a file for **File → Import scenes**, use the [`.rekalascene` file format](scene-format.html). Importing creates new copies. A scene document can change the original layers in place.

## Read a scene

Call `get_context` to check the project and revision. A player that supports this format reports `sceneDocumentVersion` as `2`. Call `read_scene` without arguments to read the open scene.

| What you need | Arguments for `read_scene` |
|---|---|
| The order of the layers and the names of animated properties | `{"mode":"structure"}` |
| Values and animation keys for the main scene | `{"source":"main"}` |
| Available choices and limits for a layer | `{"group":"LAYER_ID","mode":"schema"}` |
| A new, empty scene | `{"source":"new"}` |
| A JSON file you can open in a text editor | `{"mode":"full","file":true}` |

Replace `LAYER_ID` with the `id` on a layer. For the file option, Rekala Studio returns a path inside the project’s **Scene Edits** folder. Each request creates a new file. Editing the copy leaves the timeline alone.

A scene can appear several times. The response tells you how many placements share the source in `uses`. When you read a placement, `document` still contains the complete source. For example, if a clip starts 15 ticks into its source, the first visible frame uses source tick 15. See [Parent time and source time](timing.html#parent-time-and-source-time).

## Create or change a Set

Read the Set by its source ID. The reply includes `isSet=true` and `reviewTool="review_set"`. To create one, read `source="new"`, keep `version`, `base` and `source`, and add `"isSet": true`, a name, duration and layers. A Set uses `preview` for the work light. Put camera and canvas settings in a parent Scene.

Use `propose_scene` to stage the change. Pass its `review` to `review_set`. Choose a [specific angle](mcp-tools.html#inspect-a-3d-scene-or-set) or let Rekala Studio fit the objects. Call `apply_scene` with the returned revision and proposal ID to keep it. To add the location to several shots at once, use a [project document](project-documents.html#share-a-3d-set).

## Move a title

To change the timing of a text layer, find it in `document.layers` and keep its ID. In the example below, the title starts below the center of the canvas and rises to the center over 35 ticks. The easing on the first key lets the title move a little past its destination before settling.

```json
{
  "id": "TITLE_ID",
  "keys": {
    "y": [[0, -0.5, "back"], [35, 0]]
  }
}
```

Replace `TITLE_ID` with the actual ID. Put this object in `layers` and keep the document’s original `version`, `base` and `source`. Other layers can be omitted. If you want to keep later Y keys, include them in the same array. Each array replaces the complete animation of that one property.

1. Call `propose_scene` with the `revision` returned by the read and the edited `document`. If you edited a file, send its relative `path` in place of `document`.
2. Check the change list in `diff`. Pass the `review` object to the tool named by `reviewTool`, which is `review_scene` for this title. For a side-by-side comparison, add `"take":"compare"`. Use a separate preview for a new scene or a different canvas shape.
3. If the entrance needs another adjustment, use the returned `proposal` with `read_scene`. Edit that document, then send it back to `propose_scene` with the same proposal ID. The response gives you a new ID. Check the same frames again.
4. Call `apply_scene` with the latest `revision` and `proposal`. To drop the proposal, include `"action":"discard"`. You can also decide in the editor under **Edit → Review scene proposal**.

The list compares your latest proposal with the live scene. A revised title appears once, even if you changed it several times. If you reverse every proposed change, Rekala Studio clears the proposal. The response includes `reverted: true`.

The edit appears as one step in Undo. Saving is a separate action. A project edit made in the meantime invalidates an older proposal. Read the scene again and compare the changes before submitting another version.

## Layers and references

Each entry in `layers` or `effects` identifies one object. Keep the original `id` to revise it in place. When you need a different kind, asset or nested source, create a new layer and update any references to the original.

| Object field | How it works |
| --- | --- |
| `id` | Identifies an existing object. Renaming the object leaves its ID unchanged. |
| `new`, `kind` | Create an object with a temporary name. The response maps each name to a permanent ID in `created`. |
| `name` | Label in the editor. Use `id` for references even when the label is unique. |
| `asset` | An imported file ID. A [project document](project-documents.html) can import files and create their layers in one request. |
| `source` | The Scene or Set to place. A camera feed uses `values.source` instead. |
| `material` | A compatible Rekala Look asset on a mesh, model or Scene Output. Use `null` to remove it. |
| `plane` | Set to `true` to place a supported 2D layer in the 3D world. |
| `pins` | [Puppet pin definitions](#animate-a-drawing) for the layer. |
| `values`, `keys`, `curves` | Static values, animation tracks and interpolation. See [Properties and keyframes](document-properties.html). |

Put `order`, `remove`, `folders` and `transitions` on the [Scene document](declarative-reference.html#scene-and-set-fields), outside the individual layer entries.

For example, these two fields add a camera and attach a monochrome effect to it in the same request. The temporary name `lens` lets the effect refer to the camera before Rekala Studio assigns an ID.

```json
{
  "layers": [
    {"new":"lens","kind":"camera","name":"Close-up","values":{"fov":34}}
  ],
  "effects": [
    {"new":"wash","kind":"mono","values":{"scope":"@lens"}}
  ]
}
```

Use `@output` to apply the effect to the finished composition. To use an existing camera, set `scope` to its ID. Assets and extensions must already be available in the project or the built-in library. Python extensions still require approval in Rekala Studio.

## Clip timing, sound and transitions

A Scene or Set uses 60 ticks per second. For example, `"start": 30, "duration": 60` makes a clip active from tick 30 through tick 89. A key at tick 30 is at the start of that clip.

| Layer field | What it controls |
| --- | --- |
| `start`, `duration` | Placement and length for a layer that supports trimming. Use `read_project` with a `kind` and check `timing.trim`. If false, animate the property in `timing.gate` to turn the layer on and off. |
| `sourceIn` | First tick to play in the media file or nested Scene. A Set placement uses `values.phase` for its loop offset. |
| `speed`, `loop`, `ramp` | [Playback speed](video.html#timing-and-speed), repetition and speed changes for timed media. Negative speed reverses playback. |
| `audio` | Sound settings, including `stream`, `solo`, `guide` and [audio fades](audio-controls.html#fades-and-crossfades). Use `fadeIn` and `fadeOut` for durations in ticks and `inCurve` and `outCurve` for their shapes. |
| `values` or `keys` | Use `gainDb` for volume in decibels and `pan` for left or right placement. |

A picture transition connects two 2D layers that touch or overlap on the same canvas or camera layer. For example, if the outgoing and incoming layers have the aliases `a` and `b`, a 16-tick dissolve can use `{"from": "@a", "to": "@b", "kind": "mix", "duration": 16}` in the Scene’s `transitions` array. Omit one side for an edge fade. Include any other transitions you want to keep.

Use [`list_transitions`](mcp-tools.html#tool-list_transitions) to check the available styles. For a sound crossfade, set `next`, `duration` and `curve` in the outgoing layer’s `audio` object.

## Animate a drawing

An agent can define [Puppet pins](puppet.html) and animate them in one request. In this example, one pin holds a flowerpot in place while another bends a flower to the left. The image comes from the [sample package](downloads/Wildflowers.rekalapackage).

The JSON below describes one image layer. The Scene must last at least 61 ticks, and the `assets` entry named `flower` must point to the image file.

~~~json
{
  "new": "plant",
  "kind": "image",
  "asset": "@flower",
  "pins": [
    {"id": "base", "name": "Pot", "bind": [0.5, 0.82]},
    {"id": "tip", "name": "Daisy", "bind": [0.34, 0.24]}
  ],
  "values": {"pin_base_stiff": 1, "pin_tip_radius": 0.21},
  "keys": {
    "pin_tip_x": [[0, 0.34], [24, 0.2], [60, 0.34]],
    "pin_tip_angle": [[0, 0], [29, -15], [60, 0]]
  }
}
~~~

Each `bind` is a point in the original artwork. The top left is `[0,0]`. The pin named **Daisy** reaches its leftmost position at tick 24 and finishes turning five ticks later. **Pot** stays in place. The values in the keys are absolute positions and angles.

For an existing layer, use its `id` and send only the channels you want to change. Leave `pins` out when adjusting timing. Sending a new `pins` list replaces the whole set of pins. Keep the same IDs to preserve animation. An empty list removes the rig and all its pin keys.

The property names for Daisy are `pin_tip_x`, `pin_tip_y`, `pin_tip_angle`, `pin_tip_scale`, `pin_tip_radius` (Reach), `pin_tip_stiff` (Stiffness) and `pin_tip_depth` (Overlap). `puppetMix` affects the entire layer. Read the layer schema for limits and use `edit_puppet` for a single pose on the open timeline.

Use `review_scene` to compare the starting frame, the bend and the return before applying the proposal. For a [3D Set](sets.html), check `review_set` and the Scene where the drawing appears.

## Work with someone else

A project holds one proposal at a time. You can both inspect it. Use `get_context` to find the current `sceneProposal` ID. A second proposal won’t replace the first one by accident. Revise that proposal by ID, or finish reviewing it before starting another.

If you want to see the full animation of a changed property, read the proposal with `group` set to the layer ID. The change list shows the first key that differs. It shows up to 60 changes in all.

## Diagnose an error

An error such as `layers[1].values.scale` points to the scale on the **second** submitted layer. Count from zero. Request schema mode for that object and check its range. A rejected proposal leaves your last valid proposal intact.

If a request is too large, send just the changed objects or use a JSON file up to 16 MiB. If a proposal has expired, read the current project again. A revision number alone cannot recover the previous scene.

::links|document-properties|project-documents|mcp-tools

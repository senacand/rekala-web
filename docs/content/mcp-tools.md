# MCP tool index

An AI assistant connects to the open editor through the **Model Context Protocol** (MCP). These are the commands the editor makes available. You can use this index to check what a command does before allowing your assistant to run it.

For edits that span multiple layers or Scenes, see the [declarative editing reference](declarative-reference.html). For examples, see [posing a drawing](scene-documents.html#animate-a-drawing) and [moving a Set to another project](packages.html#transfer-through-mcp).

## Reading and changing a project

Start with `get_context` to see which project, scene and moment the assistant can see. `scene_overview` with `mode="outline"` gives the timing of the scene’s video clips and nested scenes. For a scene made entirely of layers it lists changes over time. The assistant can inspect an individual object with `list_controls` and `read_control`. `review_scene` shows the picture. `review_audio` lets the assistant hear a short part of the mix. None of these commands moves the playhead.

For an entire video, `read_project` gives the assistant a map of the project. `compose_project` can [build the timeline and all its scenes](project-documents.html) in one edit. It can also prepare a proposal for you to compare.

For a change across several layers, `read_scene` gives the assistant an [editable scene document](scene-documents.html). `propose_scene` checks the change on a copy. You can review the result in the editor or ask the assistant to show you pictures. `apply_scene` can keep or discard the proposal.

`propose_text` and `propose_keys` prepare smaller drafts. Most other editing tools change the open project immediately. A direct edit shares the same undo history as a manual edit. `save_project` saves both. [Reviewing an edit](review.html) explains what you can compare before you keep it.

The editor can change while an assistant works. For an edit, use the current session and revision and check the playhead when the command requires it. If a check fails, read the current state again before trying another edit.

See [Run a project example through MCP](project-documents.html#run-a-project-example-through-mcp) for an example that an agent or automation can run. To inspect a Set use `review_set`. To inspect a Scene use `review_scene`. The default is the composed picture. With `view="3d"` the assistant can look around the 3D world from a viewpoint it chooses.

## Find a tool

Search by command or by a word such as *crop*, *mix* or *draft*. Enter *read only* to see the tools that the editor marks as read-only. Select a name to link to that entry. Your MCP client has the complete argument list for the version you’re connected to.

::mcp

## Review missing or changed media

`list_assets` shows whether each file is available (`ready`), missing (`offline`) or different from the version used in the edit (`changed`). If the original is outside the project, use [Media issues](projects.html#missing-or-changed-files) to locate it. Assistants can select files inside the project folder.

1. The assistant starts a search with `edit_asset` and the `find_missing` action, or selects a single file with `relink`. It can also use `review_video` to inspect a video that changed at the same path.
2. The returned `group` identifies the job. Check that `get_context` returns the same `importTicket` before acting on its results.
3. When `importState` is `confirm`, the assistant can show you what will change. The `replacement` field compares the two files, counts affected clips and warns how many could lose audio. Only confirm a different file after reviewing it. You can cancel with `cancel_import`.
4. When the job finishes, `importResults` lists the matched asset IDs. Brief responses include up to eight. For a larger `importResultCount`, request `get_context(mode="full")`. Check `importUnmatched` for files that still need attention.

Replacing a Python script leaves the new code disabled until you approve it in the editor.

## Time in MCP requests

Many commands use `frame` for an editing tick. The first tick is 0. One second is 60 ticks even if the export is 24 fps. A source scene uses its own clock. A placement path identifies one copy at a particular time in a parent edit. See [Parent time and source time](timing.html#parent-time-and-source-time).

For a read-only check of a cut at three seconds, ask the assistant to call `review_scene` with `frames` set to `[179, 180, 181]`. The three pictures show the last tick before the cut, the cut itself and the next tick. To see an entire performance, use **storyboard** for evenly spaced frames, then **motion** for a closer look at a gesture.

For the sound around that cut, use `review_audio` with `first` set to `120` and `last` set to `239`. You get two seconds of audio, starting one second before the cut. The first and last ticks both count. Each request can cover up to eight seconds.

By default the assistant hears the mix for the open timeline. It can request just one clip by its `group` ID. A host that accepts audio can play the WAV directly. Other clients can ask for `delivery="file"` and read the temporary file at `path`, or request `delivery="levels"` for a list of loudness readings.

## Inspect a 3D Scene or Set

Proposals and overviews tell you which MCP tool to call in `reviewTool`. Pass it the arguments in `review`. Inspect the returned image. To see a specific moment or angle, use the same source ID and choose new arguments.

| What you want to see | What to request |
| --- | --- |
| The picture the audience will see | `review_scene` with the Scene ID and a `frame` or list of `frames` |
| The same shot with caption and button areas marked | `review_scene` with `guide="shorts"`, `"reels"` or `"tiktok"` |
| The 3D objects in that Scene from another angle | `review_scene` with `view="3d"` |
| A Set by itself | `review_set` with the Set ID |
| A lyric or beat against the edit | `review_audio` for the same interval in the parent Scene |

For example, the images below show the same frame of the [bouncing ball animation](sets.html#example-of-linked-placements) from two viewpoints.

::image|duet-views|On the left the camera sees one ball near its pad and the other in the air. On the right both pads appear round from above.|Both images show the same moment. The left image uses the Scene camera. The overhead view on the right leaves the Scene camera and your editor view unchanged.

To reproduce the overhead view above, send these arguments to `review_scene`. Replace `WIDE_ID` with the source ID for the sample Scene named **Wide**. If you [created the example through MCP](project-documents.html#run-a-project-example-through-mcp), look for the ID in `created.sources["@wide"]`.

```json
{
  "source": "WIDE_ID",
  "view": "3d",
  "eye": [0, 6, 0],
  "aim": [0, 0, 0],
  "fov": 42,
  "roll": 0,
  "frame": 0
}
```

`eye` is the viewing position and `aim` is the point to look at. Both use XYZ coordinates with Y up. `fov` is the vertical field of view in degrees, from 1 to 170. The default is 44. `roll` rotates the view in degrees. For a Set, call `review_set` with the same arguments without `view` and provide the Set ID.

Leave out all four camera parameters to fit the sampled poses. The response includes the angle Rekala Studio used. For a comparison after an edit, pass the previous `reviewId` as `baseline` to the same tool. It reuses the angle and sample times.

If the 3D view looks empty, check which Scene contains the objects. A nested Scene appears in its parent as a flat picture. In the example above, request the 3D view of **Wide** or **Detail** to see the objects.

## Request a guide on a review

`review_scene`, `review_set` and `preview_frame` accept a `guide` argument. The first two return review images. Use `preview_frame` to save a PNG. Request the composed Scene when you need to check how a title fits the final picture.

For example, pass these arguments to `review_scene`. Replace `SCENE_ID` with the Scene’s source ID. The reply shows three frames with the YouTube Shorts guide.

```json
{
  "source": "SCENE_ID",
  "frames": [0, 12, 25],
  "guide": "shorts"
}
```

| Value of `guide` | Overlay |
| --- | --- |
| Omitted or `off` on a new review | Clean picture |
| `current` | The last guide chosen in **2D canvas**, even if it’s hidden |
| `safe`, `action` | Safe margins or the outer 5% margin alone |
| `thirds`, `center`, `golden`, `grid` | Composition lines |
| `square`, `portrait`, `vertical`, `cinema` | A centered crop in 1:1, 4:5, 9:16 or 2.39:1 |
| `tiktok`, `reels`, `shorts`, `combined` | Estimated caption and control areas for one platform or all three |

`get_context` lists the guide IDs in `reviewGuides`. Read `canvasGuide` for the selected guide and `canvasGuides` for its visibility. A review leaves both settings alone. Video exports stay clean.

The reply identifies the chosen `guide`. When the guide outlines an area, `guidePolygon` gives the corners in clockwise order. Coordinates run from `[0, 0]` at the top left to `[1, 1]` at the bottom right of the source frame. For `safe`, the corners mark the inner 10% margin. For a social guide, check the inset beside the buttons as well as the bottom edge. `guideEstimated` flags approximate layouts.

When comparing against a `baseline` or polling with `reviewId`, omit `guide` to reuse the original overlay. See [a title before and after a framing change](review.html#check-a-title-against-a-guide).

::links|collaboration|assistant|review

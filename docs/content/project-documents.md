# Project documents

A **project document** is a JSON description of Scenes, shared 3D Sets and their media. AI agents and automations can use it to create an entire edit or update several Scenes at once. You can change the resulting clips and keyframes by hand. See [Declarative editing](declarative.html) for an introduction.

The [document structure](declarative-reference.html) and [property IDs](document-properties.html) are shared with Scene documents. The project format adds output settings, asset imports and links between sources.

## Start with the open project

Call `get_context`. Check the project path, identity and revision. A compatible player reports `projectDocumentVersion` as `2`. Then call [`read_project`](mcp-tools.html#tool-read_project).

| What you want to know | How to ask |
| --- | --- |
| Which scenes and media exist? | Leave the arguments empty. Look in `index` and `assets`. |
| Which camera, title or light can I animate? | Send `{"kind":"camera"}`, `{"kind":"text"}` or `{"kind":"spot"}`. You can look up controls even when the timeline is empty. |
| Which blendshapes does a model have? | Set `kind` to `model`, `asset` to its imported ID and `query` to part of a blendshape name. Pass `next` as `offset` for more results until it returns −1. |
| How are the scenes connected? | Set `mode` to `structure`. Follow each scene layer’s `source`. |
| Where are the keys? | Set `mode` to `compact`. Choose `full` for every value or `schema` to include control descriptions. |

For a large edit, add `"file":true`. Load the JSON at `path` from the project folder. If you get a `metadataPath`, read it separately for control notes, the scene index or the asset list. Keep that information out of your edit. The skill’s `Session.read` helper loads both files.

## Fields in a project document

Before submitting a change, check the project identity, pending work and revision with `get_context` on the same connection. Keep the `version` and `base` from the document you read. Add the fields you need.

| Field | How to use it |
| --- | --- |
| `format` | Set the output width, height and frame rate. The timeline still counts 60 ticks per second. |
| `assets` | Give each project-relative file a short name and use `@name`. Files inside the project stay in place. For a video outside the project, use its existing library ID from `list_assets`. |
| `scenes` | Define shots and their layers. The first Scene in a blank project becomes the main timeline. |
| `sets` | Define reusable 3D objects, lights and animation. You can create a Set before you make a Scene. |
| `layers` | List the objects inside a Scene or Set. Use `new` for a new layer or `id` for an existing one. |
| `values` and `keys` | Give a property a value or a series of `[tick, value]` pairs. A third item can specify easing. |

Keyframe times start at tick 0 in each source. For example, `"keys": {"y": [[0, 0.58], [30, 1.72], [59, 0.58]]}` describes a rise and fall in a one-second loop.

To check a sphere’s controls, call `read_project(kind="sphere")`. For a model, include its asset ID. After creating layers and Scenes, use the `created` map in the response to find their permanent IDs.

## Build a cut with two shots

The following example creates two Scenes in a blank project. **Card** contains an animated title. **Pair** uses that Scene twice on a four-second timeline, with the second clip enlarged. Editing the title in **Card** updates both clips.

Copy `version` and `base` from the document you just read. Keep those two fields and add the following `scenes` array.

```json
{
  "scenes": [
    {
      "new": "edit", "name": "Pair", "duration": 240,
      "layers": [
        {"new": "wide", "kind": "scene", "source": "@card", "duration": 120},
        {"new": "close", "kind": "scene", "source": "@card", "start": 120,
         "duration": 120, "values": {"scale": 1.25}}
      ]
    },
    {
      "new": "card", "name": "Card", "duration": 120,
      "layers": [
        {"new": "title", "kind": "text", "text": "SIDE A",
         "keys": {"y": [[0, -0.6], [24, 0], [119, 0]]}}
      ]
    }
  ]
}
```

The first new scene becomes the main timeline in an empty project. `@card` points to the scene declared farther down. A second is always 60 editing ticks. The first clip covers ticks 0 through 119. At tick 120, the second clip starts playing **Card** from its beginning. See [Scene documents](scene-documents.html#layers-and-references) for layer fields and [Properties and keyframes](document-properties.html#interpolation-and-easing) for easing and keyframe rules.

## Share a 3D Set

Define a Set in `sets` with a `new` alias, a name, a duration in ticks and its layers. For example, place it with `{"new":"room","kind":"set","source":"@location"}` if the definition uses `"new":"location"`. A placement can have its own transform and `values.phase`. Phase is the loop offset in ticks. The Set contributes geometry and lights. Its parent Scene supplies the cameras, canvas and sound.

The [example video](sets.html#example-of-linked-placements) uses one Set three times. In the [example project](#run-a-project-example-through-mcp), the Set has the alias `bounce`. This entry in `layers` creates its second placement.

```json
{
  "new": "right",
  "name": "Right",
  "kind": "set",
  "source": "@bounce",
  "values": {"x": 1.1, "phase": 30}
}
```

The `source` field links this placement to the Set. A `phase` of `30` starts it half a second into the one-second loop. The Set’s `duration` controls the loop length. Each placement’s `duration` controls how long that copy appears.

`read_project` lists the definitions separately in `scenes` and `sets`. You can create a Set before the first Scene exists.

## Apply the edit or compare it first

Call [`compose_project`](mcp-tools.html#tool-compose_project) with the current `revision`, the revised `document` and an `action`. For a large edit you can supply a project-relative `path` to the JSON instead. Each submitted document can be up to 16 MiB.

- `apply` validates the whole change and puts it on the timeline in one undo step. Saving is separate.
- `preview` checks a copy. Pass `review` to the named `reviewTool`. A Scene uses `review_scene` and a Set uses `review_set`. Check the Scene’s mix with `review_audio`. In Rekala Studio, choose [Edit → Review project proposal](review.html#review-a-project-proposal) if you want to see the proposal yourself.

A preview returns a `proposal` ID. Include it in reads and reviews to inspect the proposed version. To keep or discard that version, send only `revision`, `proposal` and `action` set to `apply` or `discard`. To revise it, pass the ID to both the next read and the next edit. Use the new ID that the editor returns.

If a preview was open when you connected, check `get_context.proposalScope`. Use `compose_project` to finish a `project` proposal and `apply_scene` for a `scene` or `set`. If the connection drops, check the project and pending proposal before trying again. Repeating a creation request can add a second copy.

## Revise a detail

Read the project again. To change an existing layer, supply its Scene’s permanent `source` ID and the layer’s `id`. Include only the fields you want to change. Repeating `new` creates another copy.

For example, to edit the title in the [two-shot example](#build-a-cut-with-two-shots), use the source ID for the Scene named **Card** and the ID of the text layer that reads **SIDE A**. Send the new text for that layer.

If someone changes the timeline while your program is working, the editor rejects the old revision. Read the latest version, keep the artist’s changes and reapply only the part you still intend to change.

## Run a project example through MCP

The [Rekala Studio skill](assistant.html#install-the-rekala-studio-skill) includes a Python program that sends a complete project document to the editor. It creates two shots of an animated Set and combines them into a four-second video. [Watch the result](sets.html#example-of-linked-placements) or [download the editable project](downloads/Duet.zip).

To create the same edit from scratch, use a **blank project** in a separate folder.

1. Extract the skill ZIP. Find `examples/duet/preview.py` and `examples/duet/duet.json` inside the skill folder.
2. Create and save a blank project. Connect it to [MCP](assistant.html) and leave it open with playback stopped.
3. In Windows PowerShell, replace the three paths below. Point `$studio` at the folder containing `Rekala Studio.exe`, `$skill` at the folder containing `SKILL.md` and `$project` at your blank project’s folder.

```powershell
$studio = "C:\Apps\Rekala Studio"
$skill = "C:\Tools\rekala-studio"
$project = "D:\Videos\Duet test"
& "$studio\Runtime\python.exe" -I -B -X utf8 "$skill\examples\duet\preview.py" $project --runtime "$studio\Runtime"
```

The command prints a path to a JPEG. Open it to see the two shots and the cut. **Your timeline stays empty during this preview.** Choose **Edit → Review project proposal** in Rekala Studio, then apply or discard it. If you apply it, press `key:Ctrl` + `key:S` to save.

For a direct edit, add `--apply` to the end of the command when starting with a blank project. The edit appears immediately. One Undo removes it.

To send the same edit from another MCP client, keep `version` and `base` from `read_project`. Add the fields from `examples/duet/duet.json` to that document. The [example project ZIP](downloads/Duet.zip) includes the same description in `Source/duet.json`. Follow [Apply the edit or compare it first](#apply-the-edit-or-compare-it-first).

::alias|what-goes-into-a-film
## Example project and source files

The example project below shows a turntable from several camera angles. Five Scene clips share one continuous audio track on a 12-second timeline. The level meter uses 25 rectangles, each with height keyframes calculated from the recording.

::image|side-a|The sample project open in the editor. Five scene clips and one continuous music track share the main timeline.|Double-click the opening scene to adjust the title, one of the meter bars or the turntable. To move a cut, stay on this timeline.

[Download the project](downloads.html#example-projects), extract the ZIP and open the **Side A** folder in Rekala Studio. To see how the edit was made, open `Source/Generator/examples/side_a`. The same three files come with the [Rekala Studio skill](assistant.html#install-the-rekala-studio-skill).

| File | What it does |
| --- | --- |
| `deck.py` | Builds three models. The player, record and tonearm can move separately. |
| `cut.py` | Makes the music and measures its level at each tick. |
| `direct.py` | Places the models, creates the shots, writes animation keys and assembles the film through MCP. |

The authoring program runs once. You can quit it and keep editing the film. A [Python object inside the project](scripts.html) works differently. Its code runs when the editor evaluates that object, and the artist chooses whether to allow it for the session.

::links|declarative-reference|scene-documents|mcp-tools

# Document structure

A **declarative edit** is a JSON document that an AI agent or automation sends to Rekala Studio through [MCP](mcp-tools.html). It can describe a new video or just the changes to an existing timeline. This reference covers version 2 of the document format.

If you’re directing an assistant in chat, the [Manual](declarative.html) explains how this works and what you can change afterward.

## Choose a document

| Scope | MCP tools |
| --- | --- |
| One [Scene or Set](scene-documents.html) | Read with `read_scene`. Submit a proposal with `propose_scene`. Use `apply_scene` to apply or discard it. |
| A [project](project-documents.html) | Read with `read_project`. Use `compose_project` to preview, apply or discard changes. |

Use a project document to import media, change the output format or arrange several shots on one timeline. For a first cut, `"action": "apply"` puts the edit on the timeline immediately. Use `"action": "preview"` to review the proposal first.

A [`.rekalascene` file](scene-format.html) is a separate import format. Importing one creates new objects. To update the layers already in a project, read their IDs through MCP.

## Request and document fields

Call `get_context` to confirm the connected project and check for a pending proposal. Read the document for the scope you need. The response includes the current revision and a document.

| MCP request field | What to send |
| --- | --- |
| `revision` | The project revision from the read. Rekala Studio rejects a stale edit. |
| `document` or `path` | The JSON object or a project-relative path to a UTF-8 JSON file. Supply one. The limit is 16 MiB. |
| `proposal` | The ID of a pending version. Include it when reading or revising that version. |

Inside `document`, keep `version` and `base` from the read. A Scene document also needs its original `source`. To create a new Scene, call `read_scene` with `source="new"` and keep those three fields from the response.

In a project document, each entry in `scenes` or `sets` uses `source` for an existing definition or `new` for a new one. The entries share the project document’s `version` and `base`. See [project fields and media](project-documents.html#fields-in-a-project-document).

## Scene and Set fields

| Field | What it describes |
| --- | --- |
| `name`, `duration` | Display name and length in ticks. Each source has its own clock at 60 ticks per second. |
| `layers` | Objects in the source. An entry with `id` edits an existing layer. An entry with `new` and `kind` creates one. |
| `width`, `height`, `output` | The Scene’s canvas dimensions and Scene Output settings. |
| `isSet`, `preview` | Use `"isSet": true` for a new Set in a Scene document. The preview light helps you edit the Set. Only lights you place in the Set affect the parent Scene. |
| `beats` | Beat grid and markers. `bpm` sets the tempo, `anchor` sets the grid origin and `ticks` lists marker times. |
| `effects` | Effect instances. `values.scope` targets `"@output"`, a camera or a 2D layer. `values.order` controls the order on that target. |
| `transitions` | Picture transitions between layers or at their edges. See [clip timing, sound and transitions](scene-documents.html#clip-timing-sound-and-transitions). |
| `order` | All remaining layer IDs, front to back. Exclude effects and Scene Output. |
| `folders` | Groups with `name` and `members`. Supply `id` to update an existing folder. Omit it for a new folder. |
| `remove` | Explicit IDs of layers or effects to delete. |

Omitted layers and properties keep their current values. A supplied `folders` or `transitions` list replaces the entire list. A supplied keyframe array replaces the animation of **one property**. See [properties and keyframes](document-properties.html).

## Layer types and links

| Content | `kind` and related fields |
| --- | --- |
| Text and shapes | `text`, `solid`, `ellipse`. A text layer takes `text`, a project `font` or system `family`, and an optional `caption` flag. |
| Media | `image`, `video`, `audio`. Supply an `asset` ID. An audio layer can also use a Scene’s `source` instead. |
| 3D objects | `model`, `imagePlane`, `cube`, `cylinder`, `sphere`, `floor`, `plane`. Models and image planes take an asset. Compatible meshes accept a `material`. |
| Cameras and lights | `camera`, `feed`, `directional`, `point`, `spot`. A feed uses `values.source` to identify its camera. |
| Other timelines | `scene` or `set` with a `source` ID. A Scene supplies an image and optional sound. A Set supplies 3D objects and lights. |
| Custom objects | `script` with the registered script’s `asset` ID. Its public controls appear in the property schema. |

For new objects, `new` assigns a temporary name. For example, a camera with `"new": "lens"` can be the target of an effect in the same Scene using `"scope": "@lens"` inside `values`. Use the permanent ID from `created` for later edits. See [a camera with an effect](scene-documents.html#layers-and-references).

A Set has no canvas, cameras, feeds or audio. Place flat artwork in its 3D space with `"plane": true`. Apply picture effects in a Scene that uses the Set.

## Generate an edit with a script

An external program can turn data into ordinary layers. For example, this Python function takes the `document` from `read_scene` and a list of subtitle cues. Each cue contains a start tick, an exclusive end tick and the words to show.

~~~python
def title_edit(document, cues):
    edit = {k: document[k] for k in ("version", "base", "source")}
    edit["layers"] = [
        {"new": f"line{i}", "kind": "text", "text": words,
         "start": start, "duration": end - start}
        for i, (start, end, words) in enumerate(cues)
    ]
    return edit
~~~

For example, `title_edit(document, [(60, 150, "Welcome")])` creates a description of one title. It appears at one second and lasts 90 ticks. Pass the returned object as `document` to `propose_scene` with the revision from the read. Applying the proposal creates one editable text layer per cue. The script runs only when generating the edit.

## Validate and review

Rekala Studio checks field names, references, timing and property values before applying the document. An error path such as `layers[1].values.scale` identifies the scale on the second submitted layer. Check [the property schema](document-properties.html#read-the-live-schema) for valid values.

Use `reviewTool` and `review` from the response to inspect the result. A proposal can be revised, applied or discarded. If the project changed, read it again and merge your intended changes with the latest edit. Applying one document creates one undo step. Saving is separate.

::links|document-properties|scene-documents|project-documents

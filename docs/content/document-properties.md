# Properties and keyframes

A property ID connects a setting in the Inspector to its value in a [declarative edit](declarative-reference.html). For example, the **Opacity** control on a text layer uses `opacity`. The opacity of a camera’s **2D Output** uses `outOpacity`.

## Property lookup

Choose a layer type or built-in effect, then filter by Inspector label or property ID. Property IDs are case-sensitive.

::documentProperties

This list covers common built-in controls. The [live schema](#read-the-live-schema) also includes controls that depend on the project, such as model joints, blendshapes, Puppet pins and script parameters.

## Read the live schema

The schema lists the controls available on one kind of object or on a specific instance. These queries leave the timeline unchanged.

| What you need | MCP tool and arguments |
| --- | --- |
| A new text layer | `read_project` with `kind="text"` |
| A model control | `read_project` with `kind="model"`, `asset=assetId` and `query="jaw"` |
| A named effect | `read_project` with `kind=effectId`. Get the ID from `list_effects`. |
| An existing layer or effect | `read_scene` with `source=sourceId`, `group=layerId` and `mode="schema"` |

Substitute IDs from the current project. With `read_project`, look for `properties` and `example`. The optional `query` matches part of a label or ID. Set `offset` to the returned `next` until it equals `-1`. A page can contain up to 128 properties.

With `read_scene`, look up the layer’s ID in `notes`. This also distinguishes objects that share a kind name. For example, a spot light and the Stage spot effect both use `spot`. The light belongs in `layers` and the effect in `effects`.

Each property lists its type and label. Numeric controls give limits and a default. Choices list their options. A reference such as a camera target uses an ID. Check `locked` and `recorded` in the Scene’s notes before editing a track.

## Values and animation

| Field | What it controls |
| --- | --- |
| `values` | Static settings. For example, `{"opacity": 0.8}` sets opacity to 80%. |
| `keys` | Timing and values. `{"opacity": [[0, 0], [60, 1]]}` changes opacity from 0% to 100% over one second. |
| `curves` | Default interpolation. `{"opacity": "linear"}` changes opacity at a constant rate between keys. |

Key times are whole [ticks](timing.html#reading-the-clock) measured from the start of the Scene or Set. There are 60 ticks per second at every export frame rate. The layer’s `start` controls when it appears. Moving that value alone leaves the key times unchanged.

Text content belongs in `text`. Use separate layers for different words or phrases. For a toggle you can use `true` or `false`. For a choice use an exact option label or its numeric index. Toggles and choices use `hold`.

## From a prompt to keyframes

For example, this request adds a title to a Scene that lasts at least two seconds.

~~~prompt
Add a text layer that says “HELLO” at the start of this Scene. Fade it in evenly over one second and leave it visible for the rest of the Scene.
~~~

The JSON below is one entry in `layers`. Each pair in `keys.opacity` gives a time and a value. In the one-second fade, `[0, 0]` makes the title invisible at the start and `[60, 1]` makes it fully visible after one second.

~~~json title-fade
{
  "new": "title",
  "kind": "text",
  "text": "HELLO",
  "curves": { "opacity": "linear" },
  "keys": {
    "opacity": [[0, 0], [60, 1]]
  }
}
~~~

## Change the timing

Each array in `keys` replaces all keyframes for that property. To preserve later keyframes, include them in the replacement array.

~~~prompt
Shorten the fade on “HELLO” to half a second. Keep the text, position and layer duration as they are.
~~~

For this revision, use the existing layer’s `id` in place of `TITLE_ID`. Moving the second key from tick 60 to tick 30 halves the fade duration. Omitted properties keep their values.

~~~json
{
  "id": "TITLE_ID",
  "keys": { "opacity": [[0, 0], [30, 1]] }
}
~~~

To remove animation, send an empty array and the value to keep. For example, `{"keys":{"opacity":[]},"values":{"opacity":1}}` leaves the layer fully visible. Supplying only a new static value cannot replace an existing animation.

## Interpolation and easing

Put the default interpolation for each property in `curves`. Valid modes are `linear`, `smooth`, `hold` and `cubic`. Key times must increase strictly. An easing on one key shapes the interval from that key to the next.

| Key format | Meaning |
| --- | --- |
| `[tick, value]` | Use the track’s default interpolation. |
| `[tick, value, "back"]` | Apply a named easing from [`list_curves`](mcp-tools.html#tool-list_curves). |
| `[tick, value, [x1, y1, x2, y2]]` | Supply the two control points for a custom Bézier curve. |
| `[tick, value, inSlope, outSlope]` | Specify the incoming and outgoing slopes for cubic interpolation. An optional fifth item specifies easing. |

For example, `"fov": [[0, 48, [0.25, 0.1, 0.25, 1]], [119, 38]]` in the `keys` of a camera narrows the field of view over 119 ticks. Use [camera controls](camera-controls.html) to check what the change does to the shot.

::links|declarative-reference|scene-documents|project-documents

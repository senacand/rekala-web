# Transitions

A **cut** switches from one picture to the next in a single frame. A **transition** spreads the change over time. During a cross dissolve, for example, the outgoing picture fades away as the incoming picture becomes visible.

## Edges and joins

A transition can change a single layer at its start or end. It can also join two pictures that touch or overlap. Only the selected layers take part. Any overlays above them stay visible.

A join has a **duration**, the time the change takes, and an **alignment**, where that interval falls around the cut. Changing alignment moves the transition relative to the cut.

[Preview the transitions](joins.html) to compare the same two pictures with different styles. Sound has its own [fades and crossfades](sound.html#fade-or-crossfade).

## Add a cross dissolve

1. Put two clips back to back. For example, select a second video in **Assets** and click **Append**.
2. Open **Effects → Transitions**. Drag **Cross dissolve** to the point where the first clip ends and the next starts.
3. Open the transition on the timeline. Choose **Duration and settings**, enter a duration in seconds and click **Apply**.
4. Play across the cut. You should see both shots at once in the middle of the dissolve.

You can also join overlapping clips. If several images meet at the same time, open the transition menu on the layer and choose the other picture by name. Only those two layers take part. A title on a higher row stays visible.

Drop a transition on a single clip edge to bring that layer in or take it out. Choose **Remove transition** to restore the cut and leave the clips in place.

## Time the change to a beat

Open the transition and choose **Alignment**. To sync the change to a beat, place the cut on that beat. Then choose whether the transition ends, reaches its midpoint or begins at the cut.

For example, the table below shows a half-second dissolve with the cut at three seconds.

| Alignment | Starts | Finishes | At the beat |
| --- | --- | --- | --- |
| **End at cut** | 2.50 s | 3.00 s | The new shot is fully visible. |
| **Center on cut** | 2.75 s | 3.25 s | You see both shots. |
| **Start at cut** | 3.00 s | 3.50 s | The new shot starts to appear. |

The sound has its own timing. Use **Effects → Audio** to [crossfade the recordings](sound.html#fade-or-crossfade) or keep a sharp audio cut while the pictures blend.

## Give the picture and sound different fades

Video and audio transitions have separate controls. Add a picture transition to the clip and an [audio fade](audio-controls.html#fades-and-crossfades) to its sound.

Drag the inside edge of the transition on the top half of the video row. Then drag the small square on the waveform below it farther left to start the audio fade earlier, or right to make it shorter. The outside edge of the bar trims the clip itself. Zoom in if the handles are close together.

## Why motion can freeze

A transition can require unused footage beyond a clip’s trimmed edges. Editors call this footage **handles**. For example, a centered half-second dissolve needs a quarter second of the first recording **after** the cut and a quarter second of the next recording **before** it.

If either recording runs out, Rekala Studio holds the last available picture. Try a shorter transition or change its alignment. If you can use a slightly different part of the recording, [slip the clip](timeline.html#adjust-a-cut-without-moving-later-shots) to leave more footage at the join.

## Find a transition by name

Open **Effects → Transitions**. For a gradual change, try **Cross dissolve**. For a hard accent on a beat, try **White flash**. If one side of the frame should reveal the next, try **Iris** or a wipe.

In the [transition library](joins.html), search by name or filter by category. Play an example to see the direction, speed and shape of the change. You can also [write a Python transition](scripting.html#transition) that works with both pictures.

::links|joins|timeline|sound

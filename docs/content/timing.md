# Time and playback

The orange vertical line on the timeline is the **playhead**. It marks the moment you see in the viewer. The clock above the timeline shows minutes, seconds and ticks.

## Reading the clock

Rekala Studio divides each second into **60 ticks**. The last two digits count from `00` to `59`, then return to `00` as the next second begins. For example, `00:03:15` means three seconds and fifteen ticks, or 3.25 seconds.

A tick is an editing position. The **frame rate** is how many pictures the exported file shows each second. Changing the export rate leaves the timing of clips, keyframes and audio unchanged.

A change shorter than one output frame can fall between frames and disappear from the export. For example, at 30 fps each frame spans two ticks. Keep a flash visible for at least two ticks to make sure it appears.

## Playback and scrubbing

Press `key:Space` to play or pause. Drag across the ruler to scrub through time. The [preview cache](playback.html) stores pictures that are ready to show again.

A **range** marks part of the timeline for playback or export. **Start range here** puts the left boundary at the playhead. The clips keep their positions and lengths. [Set both ends of a range](export.html#mark-an-exact-range) to check a single phrase or export an excerpt.

## Parent time and source time

A [nested Scene](scenes.html) has two time positions. **Parent time** is the position on the timeline that contains the clip. **Source time** is the position inside the Scene the clip uses.

At normal speed, subtract the clip’s start time from the parent time, then add the amount trimmed from the beginning of the source.

In the example below, the clip starts at 10 seconds in the parent and uses seconds 1 through 5 of the source. At 12 seconds in the parent, the source time is `12 − 10 + 1 = 3` seconds. Drag the slider to compare the clocks.

::timeDemo

## Which music plays inside a scene?

Double-click a Scene clip to hear the parent’s audio while you edit the nested Scene. To hear only the source Scene’s audio, right-click the clip and choose **Open on its own**.

::links|scenes|timeline|sound

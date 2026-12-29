# Clips and cuts

A **clip** is the part of a recording or scene you’ve placed on the timeline. The left edge is when it starts. The right edge is where it stops. The strip between those edges shows how long it plays.

Click a clip or its waveform to select it. The playhead stays where you left it. To move to another frame, click the ruler above the clips or an empty part of a track.

## Snap the playhead to a cut or marker

Turn on the magnet above the timeline or press `key:N` to switch snapping on or off. Drag the playhead along the ruler. As it approaches a marker, a beat or the edge of a clip, it snaps into place.

Hold `key:Alt` while dragging to stop between snap points. Release it to snap again.

## Source time and timeline position

A clip has a position in your edit and a starting point in its source. You can change either without altering the original recording.

| Edit | What changes |
|---|---|
| Move | When the clip plays. |
| Trim | Which part plays and how long it lasts. |
| Split | One clip becomes two pieces you can edit separately. |
| Slip | Which part of the recording plays, while the clip stays in place. |

Clips can overlap. Where their pictures overlap, [layer order](stack.html) decides which one covers the other. You hear both recordings unless you mute one.

## Move a clip before zero

Drag the middle of the clip toward the left edge. If you’ve zoomed in, hold the pointer near the edge to scroll back. You can keep dragging past zero. At least one frame stays visible.

For example, move a four-second clip one second before zero and the first picture you see comes from one second into the recording. The earlier picture and sound are still there. Drag the little arrow on the left edge to the right to bring them back.

A bar ends at the boundary **after** its last picture. At high zoom, the playhead marks the start of the current tick. Use `key:W` to keep that tick as the last one.

## Trim a clip

Drag the left edge of its bar to change the first picture, or the right edge to change the last one. Drag the edge back out to recover footage. If the entire clip moves, undo the change and grab closer to the edge.

To trim to an exact moment, select **2D canvas** and follow these steps.

1. Select the clip and click the ruler near the cut you want.
2. Use `key:←` or `key:→` to find the picture you want to keep.
3. Press `key:Q` to remove everything in the clip **before** that picture. Press `key:W` instead to remove everything **after** it.

The playhead stays on the picture you kept. You can also trim a title, camera or light to control when it appears. If a scene clip won’t extend any farther, [check the length of its source scene](scenes.html#change-the-length).

## Cut out a pause

1. Find the start of the pause. Select the video bar and press `key:Ctrl` + `key:B` to split it at the playhead.
2. Move to the end of the pause. Select the right-hand piece and press `key:Ctrl` + `key:B` again.
3. Click just the middle piece. Press `key:Delete` to remove it and leave a gap.
4. Drag the last piece left to meet the first. Play through the join and listen for a clipped word.

To cut with the mouse, press `key:C` and click the clip where you want the cut. The scissors leave the playhead where it was. Press `key:V` to return to selection.

## Cut or trim several layers

Hold `key:Ctrl` and click each clip you want to edit. To select a range of rows, click the first row, then hold `key:Shift` and click the last. Drag an edge to keep the time differences between clips. Trim to the playhead to align their edges.

| Goal | What to do |
|---|---|
| Trim by the same amount | Drag the left or right edge of any selected bar. The drag stops when a clip runs out of source material or reaches one frame in length. |
| Align starts or ends | In **2D canvas**, place the playhead inside the selected clips. Press `key:Q` to start them there or `key:W` to keep the current picture as their last. |
| Split at the same time | Press `key:Ctrl` + `key:B` at the playhead, or press `key:C` and click a selected bar where you want the cut. |

::image|split-selection|Three text clips start at different times. A vertical orange line marks the cut across all three. The three pieces to the right have teal outlines.|Each cut creates a new row above the original. The three pieces on the right stay selected. You can drag one of their edges to trim all three.

A cut or trim at the playhead skips clips outside that moment. Linked audio follows the picture, even if you selected both rows. Press `key:Ctrl` + `key:Z` once to undo the whole edit.

> `key:Ctrl` + `key:Shift` + `key:B` cuts every unlocked 2D, video and audio clip that crosses the playhead. Use it only when you want to include the other rows too.

## Close a gap or keep the timing

To preserve the timing of later clips, leave them in place. You can add another clip in the gap.

For a sequence of shots that play one after another, **Timeline → Close gaps between clips** moves the shots together. To remove a selected picture clip and close its gap in one step, press `key:Ctrl` + `key:Shift` + `key:D`. Editors call this a **ripple delete**. Check the timing against any separate music track afterward.

## Adjust a cut without moving later shots

- **Roll** moves the cut between two adjacent clips. Hold `key:Shift` and drag the edge where they meet. One clip grows by the same amount the other shrinks. Their combined duration stays the same.
- **Slip** changes which part of a recording plays. Hold `key:Alt` and drag the middle of a clip. Both edges stay in place.

Both edits need unused footage on the side you want to reveal. To trim past a nearby cut, hold `key:Alt` as you drag **the edge** to ignore snapping.

## Navigate the timeline

| To… | Use |
| --- | --- |
| See more detail at a cut | Scroll over the ruler, or hold `key:Ctrl` and scroll over the timeline |
| Move earlier or later | `key:Shift` + wheel, or drag with the middle mouse button |
| See more layers | Scroll over the layer rows |
| Fit the whole edit | Press `key:Home` with the pointer over the timeline |
| Go to an exact time | **Timeline → Go to time** |
| Move one tick or ten | `key:←` or `key:→`, with `key:Shift` for ten |

The table describes the default wheel setting, **Tracks & time**. Open **Timeline settings** at the bottom left to change it. **Horizontal** scrolls through time and uses `key:Ctrl` + wheel to scroll through layers. **Zoom** lets you zoom with the wheel over the clips.

You can also choose how the timeline follows playback.

| Setting | When the playhead moves |
|---|---|
| **Page scroll** | The timeline stays put until the playhead reaches the edge, then shows the next section. |
| **Smooth scroll** | The timeline moves to keep the playhead in the middle. |
| **No auto-scroll** | The timeline stays where you left it, even if the playhead moves out of view. |

**Center playhead** brings the current frame back into view once. Double-click the divider above the timeline to restore its original height.

## Read the clock and mark a range

The clock reads **minutes, seconds, ticks**. A tick is one sixtieth of a second. For example, **00:03:30** means three and a half seconds. The clock stays the same when you export at 30 fps.

Press `key:M` to pin a moment you want to find again. To preview or export a section, press `key:I` at its first picture and `key:O` at its last. **Start range here** sets the same starting point as `key:I`. These marks leave every clip intact. Press `key:Alt` + `key:X` to clear the range.

::links|timing|video|transitions

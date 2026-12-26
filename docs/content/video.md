# Video clips

A video clip plays part of an imported recording. Its position on the timeline determines when you see it. Its **Source in** value determines where the recording starts playing.

## A recording and its clips

Open **Clip tools → Timing** from the clip’s right-click menu. Rekala Studio measures the start, duration and source position in [ticks](timing.html), with 60 ticks per second. Speed is a multiplier.

| Setting | What it controls |
| --- | --- |
| **Scene start** | When the clip begins on the Scene timeline |
| **Duration** | How long the clip plays in the Scene |
| **Source in** | Where playback begins in the original recording |
| **Speed** | How fast the source plays. A value of `1` means normal speed. |

For example, a clip with **Scene start** `600`, **Duration** `180` and **Source in** `300` starts at ten seconds in the Scene. At normal speed it plays three seconds of footage, starting five seconds into the recording. It occupies ticks 600 through 779. Tick 780 is the first tick after the clip.

## Adding more footage

On the first video in an empty project, **Start with video** creates a timeline. Once you have a scene, you can add another clip after the first or place it at the playhead. Two clips can overlap. The one higher in the timeline covers the other wherever it is opaque.

Both audio tracks can play during an overlap. Muting a clip’s audio leaves its picture visible. To hear one recording gradually replace the other, use an [audio crossfade](sound.html#fade-or-crossfade).

## Timing and speed

Right-click the video strip and open **Clip tools** to change its timing.

| Command | Result |
| --- | --- |
| **Timing** | Enter the start, duration, source position and speed together. Layer keyframes keep their times. |
| **Speed** | Adjust the clip length to play the same material faster or slower, within the time available. Custom speeds run from 0.05× to 8×. |
| **Reverse** | Play the selected part of the recording backward. **Play forward** switches back. |
| **Loop to scene end** | Extend the clip and repeat the recording when it runs out. The next pass begins at the start of the file. |
| **Stop looping** | Stop repeating the file. The clip ends when the available material runs out. |

Slower playback needs more time on the timeline. For example, a four-second recording takes eight seconds to play at 0.5×. If the clip stops too early, [check the scene length](scenes.html#change-the-length).

## Slow down only the middle of a shot

**Clip tools → Speed curve…** varies playback speed within a clip while keeping its start and end times fixed. Choose **Slow center** to slow the middle and speed up the beginning and end.

::image|speed-curve|The Accent curve has a peak in the middle and a dip on either side.|Choose Accent for the opposite effect. The clip speeds up in the middle and slows down on either side to keep its duration.

Click in the graph to add a point. Drag it up to go faster, down to go slower, or sideways to change when it happens. The other speeds rebalance as you drag. Choose **Steady** for constant speed. Click **Apply** to keep the change.

The pitch of linked audio rises and falls with playback speed. [Separate the sound](sound.html#separate-picture-and-sound) before changing speed if you want to preserve a voice or music track at its original pitch.

## Hold one frame while the sound continues

Move to the picture you want. Right-click the video strip and choose **Clip tools → Freeze frame…**. Enter a duration in [ticks](timing.html), such as `30` for half a second. At the end of the hold the picture catches up to the sound.

To end the freeze early, move the playhead inside the hold and choose **Resume picture here**. You can also drag the final key on the timeline.

For a shaky shot or a title that needs to follow something in the picture, see [Tracking and stabilization](tracking.html).

## Using the image elsewhere

You can use the same video on the [2D canvas](canvas.html) or on a [3D plane](placements.html). Each placement has its own crop and position. [Separate the sound](sound.html#separate-picture-and-sound) to edit the audio independently.

For a still frame, pause at the picture you want and choose **File → Save frame as PNG**. The PNG contains the composed frame. Import it as an image to keep that picture on screen for longer.

::links|media|timeline|audio-controls

# Sync motion to music

Start with a Scene that contains a video and music. You can mark beats to time cuts and effects, or use changes in volume to animate a layer automatically.

## Put a cut on a beat

1. Play the song and press `key:M` when you hear the beat. This pins the current time.
2. Scroll over the ruler to zoom in. Find the start of the peak in the audio waveform near your pin.
3. Move the playhead there. Use `key:←` and `key:→` to adjust it one tick at a time.
4. Select the video and press `key:Ctrl` + `key:B` to split it. Play from just before the beat at normal speed.

If a Scene appears several times in the video, double-click the clip at the point you’re editing to hear the music in context. Edits inside a shared Scene affect every copy. To change one occurrence, [make that clip independent first](scenes.html#reuse-a-scene-or-make-an-independent-copy).

## Mark a verse or chorus

Set [In and Out](timeline.html#read-the-clock-and-mark-a-range) around the passage. Open **Timeline → Beat markers…**. Beat markers appear as small gold diamonds on the ruler. Click one to jump to it, or hold `key:Alt` and click to remove it.

| If you have… | Choose |
| --- | --- |
| A known tempo | Place the playhead on a clear downbeat and choose **Set tempo…**. Enter the BPM. |
| A finished song | **Detect beats in mix**. Listen at a few of the proposed times before editing the picture. |
| A drum track or a vocal on its own | Select the clip, then choose **Detect in selected clip**. |
| One accent between beats | **Mark beat here** at the playhead. |

After detection, choose a **BPM grid** for steady spacing or **detected hits** for the individual accents. A drum fill can produce several hits where you only need one cut. Remove the extras before generating animation.

## Punch in on the kick drum

1. Open **Effects** and search for **Bass punch**. Drag it onto the video or camera you want to move.
2. For a steady rhythm, set **Timing** to **Repeat**, enter **BPM** and choose **Interval**. Move to the first kick and choose **Beat timing → Align to playhead**. Use **Single hit** if you only want the first punch.
3. For an irregular pattern, place [beat markers](#mark-a-verse-or-chorus) first. Choose **Beat timing → Create Hit keys…**. Check the count. This replaces **Timing** and **Hit** on this effect across the source scene, including parts outside a trimmed placement.
4. Reduce **Amount** for a smaller punch. Shorten **Release** if you want the picture to settle sooner.

The generated keys are a copy of the timing. Move a **Hit** key to adjust one impact. To use a changed set of markers, generate the keys again. You can also use the markers for [word highlights](captioning.html#time-a-lyric).

## Make a logo pulse

Use a logo or title with **Scale** set to **1**. Set the recording you want to follow as the [music guide](sound.html#keep-the-song-in-time).

1. Play a short section where the song and logo overlap. Mark its start with `key:I` and its end with `key:O`.
2. Expand the logo’s row on the timeline. Right-click **Scale** and choose **Animate from soundtrack**.
3. Set **Quiet value** to `1` and **Loud value** to `1.08`. That lets the logo grow by up to eight percent.
4. Set **Spacing (ticks)** to `4`. Rekala Studio will sample the audio 15 times per second.
5. Check the time range and click **Create keys**. If the button says **Replace keys**, check how many existing keyframes you’re about to replace before continuing.

Play the section. The logo should grow on the louder sounds and settle back as they fade. Press `key:Alt` + `key:X` when you want to clear the range.

## Adjust the motion

If the logo shakes, try a spacing of `8` ticks, or lower **Loud value** to `1.04`. For a single stray movement, select its diamond and press `key:Delete`.

Rekala Studio measures the recording before the clip’s volume change. It follows the trim, speed, direction and loops you had when you created the keys. If you move the recording or change the loop later, run **Animate from soundtrack** again to update the motion.

> **The logo moves during the instrumental.** Rekala Studio hears everything in the guide. To follow speech alone, choose an isolated voice recording as the guide while you create the keys. Then restore the original guide and mute the extra recording.

::links|sound-keys|pins|animation

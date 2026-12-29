# Start with a video

You’ll shorten a recording and add a second shot. Use a video from your computer or [download a six-second sample video](media/daybreak.mp4) to follow along.

## Put the first clip on the timeline

1. Choose **File → New project**. Enter a name, check the folder and click **Create project**.
2. In **Assets** at the upper left, click **Import** and choose a video. By default, Rekala Studio [links to the original](projects.html#where-videos-are-stored). Leave the file where it is while you edit.
3. As soon as the video appears in **Assets**, select it and click **Start with video** on the right.
4. Select **2D canvas** above the picture. Press `key:Space` to play, then press it again to pause.

You should see **Main scene** above the timeline and a bar labeled with the video’s name. Rekala Studio created the scene for you. You can start editing while Rekala Studio draws the audio waveform.

> **I can see the file but the timeline is empty.** Importing puts the file in **Assets**. Double-click it there to use it in the edit. If you already have a scene, choose where the clip should start using the options below.

## Trim the beginning

The orange vertical line on the timeline is the **playhead**. It shows which moment you’re looking at.

1. Click on the time ruler just after the part you want to remove. Use the arrow keys to find the first picture you want to keep.
2. Drag the **left edge** of the video bar to the playhead. Release it when the edge lines up with the orange line.
3. Drag the **middle** of the bar back to the start of the timeline. That closes the gap before the video.
4. Click the beginning of the ruler and press `key:Space`. Playback should start with the picture you chose.

The original file is unchanged. To recover the opening, move the clip to the right to make room, then drag its left edge back out.

## Add a second shot

Import another video, or select the first one in **Assets** to use it again. Drag the video from **Assets** to the time you want. The shaded bar shows its full length. Release to place it on a new layer. Existing clips stay where they are.

Turn on the magnet to line up either end with the playhead, another clip or a marker. Hold `key:Alt` while dragging to ignore snapping.

The Inspector also offers two shortcuts.

- **Append** starts the new clip where the last video or scene clip ends. Use this for two shots that play one after the other.
- **At playhead** starts the new clip at the orange line. Use it to show a second shot while the first clip keeps playing underneath.

If the clips overlap, both audio tracks play. [Mute the second clip](sound.html) to keep only the first clip’s sound.

::image|cutaway|A short video on the upper row overlaps part of the longer recording below it.|The upper shot covers the lower one only while their bars overlap. Drag either end to change when the upper shot appears or disappears.

## Save your edit

Press `key:Ctrl` + `key:S`. To keep editing another day, choose **File → Open project** and select your project folder.

To share a video someone can play without Rekala Studio, [export an MP4](export.html). If a file doesn’t appear in the import window, [check the supported formats](files.html#file-types).

::links|video|timeline|files

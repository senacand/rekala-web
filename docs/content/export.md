# Video and audio export

You can export any Scene as an MP4, with optional separate audio files. Choose the full Scene or a range of the timeline. Exporting leaves your editable project intact.

## What goes into the file?

The **Scene** and **Range** fields tell you exactly which part of the project will play. To include a parent’s titles and effects over a nested clip, export that range of the parent. To get just the animation inside the clip, select its source scene.

**Resolution** sets the pixel dimensions. **Frame rate** determines how many pictures the video shows each second. The preview quality and speaker volume you use while editing have no effect on these settings.

## Save the whole video as an MP4

1. Click **Export video** in the upper right or press `key:Ctrl` + `key:E`.
2. Under **Scene**, choose the timeline that contains the complete edit, including the titles and music. Choose **Full scene**.
3. Check **Resolution** and **Frame rate**. Leave **Encoding** on **Automatic**. If you expect sound, look for **Stereo mix** under **Audio**.
4. Click the file name beside **Save to**. Choose a local folder and a name for the MP4. To use the suggested location, leave it in the project’s **exports** folder.
5. Click **Export MP4**. If the file already exists, check its name and folder before choosing **Replace**. The previous file stays in place until the new export succeeds.
6. When you hear the chime, click **Show in Explorer** in the **Export complete** window. Windows selects the finished file.

Rekala Studio suggests a file name in the form `Project name - Scene name.mp4`. It removes characters Windows can’t use. If nothing remains of either name, it suggests `Untitled.mp4`.

Play the exported file to check the first and last frames, framing and audio timing.

## Choose which Scene to export

When a Scene is nested, you can export the full source, a particular use of it or the surrounding edit. The choice determines which layers and audio appear in the file.

| What to export | What to choose |
| --- | --- |
| The entire source with its own audio | Under **Scene**, select the source and choose **Full scene**. |
| One placement with audio from the parent | Double-click the Scene clip before opening **Export video**. Choose the clip under **In edit**, then **Placement**. |
| One placement with all the parent’s overlays, effects and audio | Mark the range in the parent Scene. Export the parent with **In / Out**. |
| A separate portrait version | Select the [vertical Scene](short.html) under **Scene**. |

**In edit** appears when you open a Scene through a clip. Choose the parent timeline if you want to include visual layers outside that clip.

## Mark an exact range

1. Close the export window. Put the playhead on the first picture you want and press `key:I`.
2. Go to the last picture you want and press `key:O`. Both ends count.
3. Open **Export video**, select the timeline you marked and choose **In / Out**. Check the displayed duration.

The timeline counts 60 ticks per second. For example, **00:00:00** through **00:00:59** covers exactly one second. At 30 frames per second (fps), that range produces 30 frames.

To export everything later, choose **Full scene** or clear both marks on the timeline with `key:Alt` + `key:X`.

## Pick a size and frame rate

The scene determines the shape of the picture. If you need a different shape, use **Canvas shape** in the menu beside the scene name. Check the framing again after you change it.

| Video | Width × height |
| --- | --- |
| Landscape HD | 1920 × 1080 |
| Landscape 4K | 3840 × 2160 |
| Square | 1080 × 1080 |
| Portrait HD | 1080 × 1920 |

To set project defaults, open **File → Project settings**. Click the current size and frame rate, edit the format and choose **Apply format**. Custom width and height must be even numbers from 64 to 4096.

Matching the frame rate of your recording helps keep camera movement smooth. The [available rates](project-options.html#frame-rates) are **12, 15, 23.976, 24, 25, 29.97, 30, 48, 50, 59.94 and 60 fps**. For fast pans or very short flashes, export a few seconds and watch them at the chosen rate.

## Choose the sound

**Stereo mix** puts the combined sound in the MP4. **Silent video** means Rekala Studio found no active sound in the selected range. Check the scene, mute and solo controls before exporting.

**Mix + WAV stems** also saves a 48 kHz stereo mix and separate WAV files for individual sources. These separate files are called **stems**. They line up in time and include fades and volume adjustments from the clips and the parent Scene.

When you open those files in an audio editor, play the complete mix **or** the individual stems together. Playing both doubles the sound.

The speaker below the viewer changes only your listening level. If the export report shows a peak above **0 dBFS**, check which clips play at the reported time and [lower their volume](sound.html#lower-the-music-under-a-voice). The report measures the mix before AAC compression.

## Choose an encoder

**Automatic** checks whether your graphics hardware can encode H.264 at the selected size and frame rate. If that fails, Rekala Studio can retry using the CPU.

Choose **CPU** to use software encoding from the start. Unity still draws the picture on the graphics card. In **File → Preferences**, the setting for decoding preview videos is separate from the setting for encoding exports.

::links|project-options|short|audio-controls

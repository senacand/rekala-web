# Audio and the mix

Each audio clip, video or nested scene can contribute sound. The **mix** is what you hear when all the active clips play together. A project can have music, dialogue and sound effects on separate rows.

## Where the sound comes from

| Source | What you can edit |
|---|---|
| Audio file | Trim the recording, change the level or pan it to one side. |
| Video | Choose which embedded recording plays, or separate it from the picture. |
| Scene clip | Adjust the scene’s combined audio in the parent. Open the scene to edit the sounds inside it. |

The speaker below the viewer changes how loudly you hear the mix as you work. To make the music quieter in the **exported video**, select its clip and change **Audio → Volume** in the Inspector.

## Add a song

1. In **Assets**, click **Import** and select the recording.
2. Drag the recording onto the timeline. Drop it at the beginning if the song should start with the first picture.
3. Press `key:Space`. The peaks in the sound’s timeline row form its **waveform**. Use the peaks to find loud moments as you listen.

::image|audio|The timeline shows two overlapping audio clips. The upper clip has four volume keys and a crossfade at the end.|Use an edge handle to fade one clip. The crossing lines mark where one recording fades into the next.

## Keep the song in time

Keep continuous audio on the parent timeline. Place sounds that should repeat with a particular shot inside that shot’s Scene. Each time you use the Scene, its audio plays with it.

The first audio file you place on the project’s starting timeline becomes the **music guide**. To use another recording, select that recording there and click **Use as music guide** in the Inspector.

Double-click a scene clip on that timeline to edit it while listening to the song. The pinned waveform shows your place in the music. Unpinning the guide leaves the sound in the mix. To hear only the scene’s own audio, right-click the scene clip and choose **Open on its own**.

Rekala Studio also uses the music guide to [generate animation from sound](sound-keys.html). This leaves the exported audio level unchanged.

## Set playback and export levels

| Control | What changes |
| --- | --- |
| Speaker below the viewer or **View → Preview volume** | Your listening level across projects. Windows volume and exported audio stay the same. Click the percentage to type a value. |
| Clip **Volume** | Playback and export for that clip. **0 dB** keeps the recorded level. **−80 dB** is silent. |
| Clip **Pan** | How far to the left or right the sound plays. |
| Speaker on the clip row | Mutes that clip in playback and export. |

## Match a clip’s peak

Open the clip’s audio menu and choose **Audio levels… → Choose a peak…**. Enter a target in dBFS. The editor measures the largest sample across both channels. Review the proposed change and apply it to **Level trim**. Your **Volume** keys stay in place.

Two recordings with the same peak can still sound different in volume. Listen as you cut between them and check the meters when several clips play together.

## Lower the music under a voice

**Ducking** automatically lowers one clip while another is audible. The clips must overlap. To lower music during speech, select the music clip and open **Audio levels…**. Choose **Duck under** followed by the name of the voice clip.

The threshold sets how loud the voice must be to trigger ducking. The reduction sets how far the music drops. Lower the threshold if quiet words have no effect. Raise it if background noise triggers the change. **Fade down** and **Fade up** control how long the volume takes to change, in [ticks](timing.html).

For example, a 12 dB reduction and a threshold of −36 dBFS lower the music by 12 dB when the voice crosses that threshold. A fade of 30 ticks takes half a second.

Choose **Measure**, review the result and apply it. Expand **Ducking** to move or adjust individual keys. **Remove ducking…** returns the reduction to zero and keeps the original Volume animation.

### Adjust one phrase by hand

To lower a clip’s volume for an interval, select it and open **Audio → Volume** in the Inspector. Set four [keyframes](keyframes.html) to mark the start and end of each fade.

Move the playhead with **Timeline → Go to time**. Set the starting volume and click its diamond. At later times, changing the value adds a keyframe. To keep the same volume until a particular time, click the empty diamond there.

For example, the following keyframes lower the music during a voice clip that starts at three seconds and ends at five.

| Time in seconds | Volume | Result |
| --- | --- | --- |
| 2.8 | 0 dB | The music starts to get quieter. |
| 3 | −6 dB | The first word comes in over the quieter music. |
| 5 | −6 dB | The music stays down through the last word. |
| 5.3 | 0 dB | The music returns to its original level. |

If the voice is still hard to hear, lower both middle keyframes by the same amount.

## Fade or crossfade

**To fade one clip**, drag the white square at the top of its waveform inward. Dragging the edge below that square trims the recording.

**To blend two clips**, hold `key:Ctrl` and select two touching or overlapping recordings. Open **Effects → Audio**, check the two names and choose **Equal power**. A gold curve should appear at the join.

Click the gold join or open **Blend in** or **Blend out** to change the duration. Enter the duration in seconds. For example, `0.5` means half a second. You can also drag a curve onto an edge. Hold `key:Alt` as you drop it for a single fade.

| Curve | When to try it |
| --- | --- |
| **Equal power** | The join between different recordings sounds quieter than either side. |
| **Linear** | You’re joining two parts of the same recording. |
| **Smooth S** | You want the level to change gently at both ends. |
| **Exponential** | You want the last part of a sound to trail off. |
| **Fast rise** | You want to hear the next sound almost immediately. |
| **Dip to silence** | One sound should finish before the next begins. |

If two clips just touch, the crossfade needs some unused audio beyond their trimmed edges. If neither clip has any, try **Dip to silence**.

## Separate picture and sound

Select a video or Scene clip and open **Audio** in the Inspector. To edit its sound independently, open **Detach audio** and choose **Detach audio** under **Independent**. Rekala Studio creates a separate audio clip and turns off the embedded sound. You can now move the audio without moving the picture.

| If you want to… | Choose |
| --- | --- |
| Listen to one microphone in a video with several audio tracks | **Stream**, then the recording you want |
| Adjust each microphone separately | **Detach audio → Extract all streams** |
| Trim, split and move the separate sound with its picture | **Detach audio and link** in the **Detach audio** menu |
| Move the sound separately later | Right-click and choose **Unlink timing** |
| Turn the embedded sound back on | **Restore source sound** |

The separate clips stay on the timeline when you restore the source sound. Mute or remove them if you hear an echo. If you detach sound from a scene, the audio still updates when you edit the mix inside that scene.

## Check the mix

Click **S** on an audio row to hear it by itself. Hover over the meters beside **Play** to see the highest level and when it occurred. Click the meters to reset them.

If the peak turns red, go to that time and check which clips overlap. Lower the loudest clip and play the section again. Solo also affects the export. Clear any solo buttons before you [export the mix or separate WAV files](export.html#choose-the-sound).

::links|audio-controls|beat|export

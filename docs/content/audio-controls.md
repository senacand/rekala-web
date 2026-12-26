# Audio controls

Select an audio clip or open **Audio** on a video or scene clip. Each clip has its own level and balance. The editor mixes the clips that play at the same time.

## Level and pan

::fields|audio|gainDb pan mute trimDb duckDb

**Level trim** is the offset from [peak normalization](sound.html#match-a-clips-peak). **Ducking** is the reduction during another clip, such as a voice. Both add to **Volume** in dB. For example, Volume at −3 dB, Level trim at +2 dB and Ducking at −12 dB give a combined change of −13 dB.

**Volume** is a change in decibels (dB) relative to the recording. At 0 dB you hear the original level. At −6 dB, the signal has about half the original amplitude. At −80 dB, the clip is silent. To change the level over time, [add volume keyframes](sound.html#lower-the-music-under-a-voice).

**Pan** places the sound between the left and right channels. At 0 it’s centered. Negative values favor the left channel. Positive values favor the right.

## Listening and metering

| Control | What you hear |
|---|---|
| Speaker on a clip or **Mute** | Silences that clip in playback and export. |
| **S** on a row | Solo plays only the sounds you’ve marked **S**. This affects both playback and export. Clear solo to include the rest of the mix. |
| Speaker below the viewer | Adjusts the listening level across projects. This leaves the exported file at the mixed level. |
| Meters beside **Play** | Show the level of the mix. Hover for the peak and its time. Click to reset the peak. |

The meters use **dBFS**, a scale with zero at the digital ceiling. Two clips set to 0 dB can add up to a mix above that ceiling. If you see a red peak, lower the overlapping clips at the time shown.

## Source and timing

| Command | Result |
|---|---|
| **Stream** | Select one audio stream in a video, such as a particular microphone. |
| **Detach audio** | Put sound on a separate row and silence it in the original clip. You can now move it independently. |
| **Detach audio and link** | Create a separate audio row that follows edits to the timing of the picture. |
| **Unlink timing** | Keep the current positions and allow separate timing edits. |
| **Extract all streams** | Put each audio stream of a video on its own row for mixing. |
| **Restore source sound** | Turn the embedded audio back on. The separated clips remain, so check for doubled sound. |

The audio detached from a scene still follows changes to the mix inside the source scene. A link between the picture and sound controls when they play, separate from which scene supplies that sound.

## Fades and crossfades

A fade changes the level at one end of one clip. A crossfade turns one sound down while the next comes up. White handles on the clip adjust a single fade. A gold curve marks a join.

On a video with its sound attached, the picture transition is above the waveform. Drag the square on the waveform to change only the sound. You can also grab the curve. See [separate picture and audio fades](transitions.html#give-the-picture-and-sound-different-fades).

**Effects → Audio** offers Equal power, Linear, Smooth S, Exponential, Fast rise and Dip to silence. See [Mixing two recordings](sound.html) for the differences and how much extra audio you need at the join.

::links|sound|timing|export

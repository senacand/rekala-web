# Animation from sound

**Animate from soundtrack** turns changes in loudness into [keyframes](animation.html) for a property you choose. You can use it to control a layer’s scale, a light’s intensity or another property with a continuous range of values.

## What the editor listens to

Rekala Studio listens to the [music guide](sound.html#keep-the-song-in-time). It follows the clip’s trim, speed, playback direction and loops. Changes you make to the clip’s volume in the mix don’t change the measurement.

Rekala Studio measures all sounds in the guide together. To follow one instrument or voice, use an isolated recording of that part as the guide while you create the keys. You can restore the full mix afterward.

To match an exact beat or the start of a word, [mark the moment](beat.html#put-a-cut-on-a-beat) by ear. The peak in volume can occur later than the sound’s onset.

## From a recording to a row of keys

In the example below, the top graph shows two seconds of audio levels. The lower graph shows the resulting **Scale** keyframes. Change **Spacing** to compare how often Rekala Studio measures the sound.

::soundDemo

Shorter intervals capture brief changes in level. Longer intervals average more of the recording together and can smooth out the motion.

## The three controls

Right-click a continuous property such as **Scale** or a light’s intensity and choose **Animate from soundtrack**. Mark a [range](timing.html#playback-and-scrubbing) where the sound and the layer overlap.

| Setting | Meaning |
|---|---|
| **Quiet value** | The property value during silence. |
| **Loud value** | The property value at the loudest point in the range. Set it below the quiet value to decrease the property as the sound gets louder. |
| **Spacing (ticks)** | The time between measurements, from 1 to 600 ticks. At 60 ticks per second, a spacing of 4 gives 15 intervals per second. |

For example, set **Scale** to `1` for the quiet value and `1.08` for the loud value. At the loudest point, the layer grows by 8%.

Rekala Studio measures the average power in each short section and takes its square root. This is the **root mean square** level, or **RMS**. It compares each measurement to the highest level in the range. To preserve differences in loudness across sections, process them together in a single range.

## What changes on the timeline?

**Create keys** writes ordinary editable keys. If the range includes keys on that property, the button reads **Replace keys** and the dialog gives you the count. Keys outside the range stay in place. The editor can add a key just before and after the range to preserve the previous values there.

The animation belongs to the layer in the source scene. Other [linked copies](scenes.html#reuse-a-scene-or-make-an-independent-copy) show the same movement. If you move the guide or replace the song, the keys stay put. You can move them by hand or run the command again for the new recording.

::links|beat|animation|sound

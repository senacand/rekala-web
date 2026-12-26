# Motion presets

A motion preset adds a short set of [keyframes](animation.html) to a flat layer. **Pop in**, for example, animates both scale and opacity. After you apply it, you can change the timing or size of the pop by moving its keys.

## Reading the examples

Open a preset and press Play. In the text previews, the title reads *Into the light*. Other previews use a sample Scene called **Orbit**. Select a tick in the table to pause on that keyframe. Tick 0 is the start of the motion. A dash means that property has no key at that moment.

The playhead starts at tick 18 in each scene. That leaves 0.3 seconds before the motion begins. The tables use time relative to the playhead, so a key at −18 sets the appearance at the start of the clip.

## Text

**Highlight current word** colors one word at a time. **Highlight word by word** keeps the previous words lit. Click tick 32 on both examples and compare the first word.

::motion|Text

## Enter

An entrance brings the layer to the position, size and opacity you chose. **Pop in** reaches full opacity before it reaches full size.

::motion|Enter

## Move

These longer motions work well on a still image. Check the edges of the picture as it moves, especially when the layer covers the whole frame.

::motion|Move

## Accent

An accent draws attention to a word or a beat, then returns the layer to its starting state. **Blink** includes two quick flashes. The videos only play when you start them.

::motion|Accent

## Exit

Start an exit before the last frame of the clip. A half-second fade needs 30 ticks between its first and last keys.

::motion|Exit

## Try a preset in Rekala Studio

The sample Scene below includes an editable title and shapes. You’ll use the **Pop in** preset to animate the title.

::download|Orbit.rekalascene|Download the sample Scene|Orbit · 3 seconds

1. Choose **File → Import scenes** and open `Orbit.rekalascene`. Select the **Title** layer.
2. Move the playhead to the place where you want the movement to begin. The previews here use `00:00:18`.
3. Open **Motion** in the Inspector to see the presets. You can also right-click the layer and choose **Motion**.
4. Choose **Pop in**. Press `key:U` to see animated properties. On **Scale**, the middle key lands at tick 32 in the scene, 14 ticks after the start.
5. Lower that middle key from about 1.08 to 1.02. Play it again. The title now settles with a smaller bounce.

A preset starts at the playhead. If the clip ends too soon, Rekala Studio shortens the motion to fit the available time. If there are already keys in the way, move the playhead to a clear section or edit the existing keys.

::links|animation|keyframes|controls

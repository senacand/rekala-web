# Effects and their targets

An **effect** changes the appearance of a picture. Its **target** determines which part of the frame it changes. A layer effect applies to one layer, a camera effect applies to one shot and a **Scene Output** effect applies to the whole frame.

## Choose what changes

| Target | What the effect changes |
| --- | --- |
| 2D layer | Only the selected text, image, video or graphic |
| Camera | The camera’s picture, including 2D layers drawn inside it and the image sent to its [Camera Feeds](camera-system.html#camera-or-camera-feed) |
| Camera Feed | Only the selected copy of the camera picture |
| Nested Scene clip | The combined picture from the nested Scene. Layers above it in the parent stay unchanged. |
| **Scene Output** | The complete frame, including all overlays |

To change the surface of a 3D object, select its **Material**. See [Lighting and materials](lighting.html) and [Rekala Look](rekala-look.html).

To apply an effect, open **Effects** in the library and drag the effect onto the target row on the timeline. You can also select a layer first and use **+ Add** in the Inspector’s **Effects** section. Switch **Enabled** off and on to compare the same moment with and without the effect.

## One effect in three places

The example below uses [Newsprint](looks.html), a downloadable effect that turns a picture into a pattern of dots. Select **Text layer**, **Camera** or **Scene Output** to compare which parts of the frame change.

::targets

::alias|make-a-title-glow-on-a-beat
## Animate an effect

You can animate any effect property with a diamond beside it. Set the first value, click the diamond, then move the playhead and change the value.

For example, these steps make a title glow briefly at two seconds. Use a light-colored text layer that starts at the beginning of the Scene and lasts at least three seconds.

1. Select the title’s row on the timeline. Open **Effects** on the left and drag **Soft glow** onto that row.
2. Expand the title and select **Soft glow**. In the Inspector, set **Amount** to `0` at `1.8` seconds. Click the diamond beside **Amount**.
3. At `2` seconds, change **Amount** to `1`. At `2.2` seconds, set it back to `0`.
4. Play from one second. The title should briefly light up at two seconds.

If the letters barely change, lower **Threshold** to include more of the lettering. Raise **Radius** to spread the glow farther. If the glow stops at a straight edge, give the text more room inside its box.

::alias|blur-the-background-behind-a-3d-performer
## Apply a camera effect to the subject or background

1. Select a 3D model and turn on **FX subject**. Rekala Studio uses the visible outline of the model to separate it from the background.
2. Add an effect that supports **Affect** to the camera. Select the effect.
3. Set **Affect** to **Subject** for the marked area, **Background** for everything outside it or **Whole image** for both.

For example, **Soft focus** set to **Background** blurs the area around the model and keeps the model sharp. For a flat image with a transparent background, see [image transparency controls](canvas.html#check-a-cutout).

## Change the order of two effects

Rekala Studio runs lower **Effect order** numbers first. Expand **Target & order** on the effect to adjust it.

For example, try **Color grade** at `1` and **Soft glow** at `2`. Brightening the shot can make more areas glow. Swap the numbers and the color adjustment changes the glow itself. Compare at the same time in the shot.

## Add motion blur

**Motion blur** softens moving details along their direction of travel. To blur a moving title while keeping the video behind it sharp, drag **Effects → Motion → Motion blur** onto the title. To include movement within the shot, apply it to the camera. Choose **Scene Output** to include the overlays too.

Select the effect on the timeline and pause on a frame with movement.

- **Shutter angle** sets the length of the trail. Start at `180°`. Lower it if the subject loses too much detail.
- **Samples** controls how many points Rekala Studio blends along the trail. Increase it if the trail looks like a row of separate copies. Higher values take longer to render.
- **Mix** blends the blurred picture with the original. Lower it to keep edges clearer.

On an animated title, the blur follows the layer’s movement. On recorded video, Rekala Studio estimates motion by comparing frames. Check the result around fast cuts and lower **Mix** if you see streaks.

[Compare motion blur with the original frame](catalogue.html#fx-motionBlur)

## Put rain on the lens

Apply **Rain on glass** to a camera for droplets that stay on the lens as the camera moves. Each drop distorts the picture behind it. Set **Runoff** to `0` for stationary drops or raise it to make some streak downward. **Fogged glass** softens the picture between them.

For rain falling through the shot, use **Downpour**. To keep overlays unaffected, place them above the camera and apply the effect to the camera.

## Adjust color or follow a moving detail

For exposure, color wheels, curves and imported LUTs, see [Color correction and grading](grading.html). For a glow or mask that moves with a subject in video, see [Tracking and stabilization](tracking.html).

## Find an effect

| To change… | Try |
| --- | --- |
| Color or contrast | Color grade, Vignette, Monochrome, Posterize |
| Focus or motion | Motion blur, Soft focus, Lens distortion, Zoom blur, Directional blur |
| Highlights | Soft glow, Light streaks, Light rays |
| Texture | Film grain, RGB split, Scan lines, Halftone |
| The edges or layout of the picture | Fade to color, Mosaic, Letterbox, Mirror |
| The atmosphere | Smoke, Particles, Ripple |

The [effect library](catalogue.html) lists each built-in effect and its controls. For examples with editable settings, [open a Rekala Studio pack](packs.html). To create a new effect, [build a Rekala Look](build-look.html) or [write a Python script](scripts.html).

::links|catalogue|rekala-look|transitions

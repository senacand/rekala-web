# Color correction and grading

**Color correction** adjusts brightness and color so shots match. **Color grading** gives footage a particular look. Use the **Color grade** effect for both.

Apply it to a clip or camera to adjust one shot. Apply it to **Scene Output** to change the entire frame, including titles and other overlays.

## Match two shots

1. Open **Effects**, search for **Color grade** and drag it to the clip you want to correct. For a 3D shot, drop it on the camera. Check **Apply to** in the Inspector.
2. Scrub across the cut. Choose a surface visible in both shots as a reference.
3. On **Adjust**, change **Exposure** until the surface looks about as bright on both sides. Use **Highlights** or **Shadows** if only the brightest or darkest areas need work.
4. Look at something that should be neutral. If it looks blue, raise **Warmth**. If it looks green, move **Tint** toward magenta.
5. Switch **Enabled** off and on to compare the cut. Lower **Mix** if the correction is too strong.

**Saturation** changes the intensity of colors throughout the picture. **Vibrance** gives a larger boost to colors that started out muted.

## Start with a preset

On **Adjust**, choose **Color presets**. A preset updates the individual controls, which you can adjust afterward. It leaves **Mix** unchanged. For example, **Honey light** warms the highlights and **Silver screen** produces a monochrome picture.

If a property already has keyframes, applying a preset edits it at the playhead. For a gradual change, choose a preset first and animate just **Mix** from `0` to `1`.

## Change one color

In **HSL**, choose a color band. **Hue** shifts the selected colors toward a neighboring color. **Saturation** changes their intensity. **Lightness** changes their brightness.

The adjustment affects that color everywhere on the target. For example, lowering **Blue saturation** affects both a blue sky and blue clothing in the same shot. If the background has its own layer, apply the effect to that layer to adjust it separately.

## Tint shadows and highlights

Open **Wheels** and select **Shadows**, **Midtones** or **Highlights**. Drag a little way from the center toward the color you want. Farther from the center gives a stronger tint. Use the reset arrow to center the selected wheel.

::image|color-wheels|The Color grade Inspector with the Shadows wheel selected. Mix, Tint X and Y, Level and Balance are below the wheel.|The point at the center adds no tint. Animate Tint X and Tint Y to move it over time.

**Balance** moves the division between dark and bright areas. **Blend** controls the overlap among the wheels. Raise **Keep luma** to preserve brightness as you change the tint.

## Shape the contrast

Open **Curves → Master**. The left edge represents black and the right edge represents white. Lower a point to darken the corresponding tones or raise it to brighten them.

For example, lower the point at 25% and raise the point at 75% slightly. This creates a gentle S curve that deepens shadows and brightens highlights while keeping the middle point fixed.

Use **Red**, **Green** or **Blue** to change a single channel. The five points have fixed horizontal positions. Drag vertically to set the output at each input level.

## Import a LUT

A lookup table (LUT) maps the colors in a picture to a new set of colors. Use one when you already have a color treatment saved as a `.cube` file.

1. Choose **Assets → Import** and open the file.
2. Select the clip or camera and add the imported table to the selection. Choose **Scene Output** if you want it on the whole picture.
3. Adjust **Mix** on the LUT effect. If you also use **Color grade**, compare the [effect order](effects.html). Correcting exposure before the table changes which colors go into it.

A file can contain one 1D table with 2 to 16,384 levels, or one 3D table with 2 to 65 levels per channel. The file limit is 48 MB. Export a combined shaper and 3D table as separate files and apply them in order.

::links|effects|catalogue|keyframes

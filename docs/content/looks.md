# Use a Rekala Look

In this tutorial you’ll apply an effect to a title while leaving the rest of the picture unchanged. The sample [Rekala Look](rekala-look.html), **Newsprint**, draws a pattern of dots. You’ll adjust the size and angle of the dots in the Inspector.

## Try Newsprint

The example below shows the same frame with the effect applied to different targets. Select **Text layer**, **Camera** and **Scene Output** to compare the title and the orange line beneath it.

::targets

## Apply Newsprint to the title

You can use a `.rekalalook` file without installing Unity. Open the [Daybreak example](start.html#open-the-example) and go to three seconds. If you finished the first lesson, your title will say **Sunrise**. Its layer is still called **Headline**.

::download|Newsprint.rekalalook|Download Newsprint|WGSL picture effect

1. In **Scripts** on the left, click **Import**. Choose **Newsprint.rekalalook**. It appears in the Scripts list alongside any Python files in the project.
2. On the timeline, expand **Title** and select **Headline**.
3. In **Scripts**, click **Newsprint**. On the right, click **Add to selection**.
4. Select the **Newsprint** row under **Headline**. In the Inspector, set **Mix** to `0.75` and **Rows per frame** to `72`. Leave **Print angle** at `28°`.

::image|inspector-title|The Inspector shows Newsprint attached to Headline with Mix at 0.75, Rows per frame at 72 and Print angle at 28 degrees.|Check the name under Newsprint in the Inspector. It should say Headline. Only the large letters have dots.

> **The button says Add to Scene Output.** That would apply the effect to the entire picture. Select **Headline** on the timeline again, then click **Newsprint** in **Scripts**.

## Adjust the dots

- **Rows per frame** changes the size of the dots. Try `32` for a coarser print, then return to `72`.
- **Print angle** turns the pattern. Set it to `0` to line up the rows horizontally.
- **Mix** controls how much of the effect you see. At `0` you see the original. At `1` you see only the printed version.

Drag the divider to compare the two extremes on a camera shot.

::compare

## Fade the effect in

1. At two seconds, set **Mix** to `0` and click the diamond beside it.
2. At three seconds, change **Mix** to `0.75`. Rekala Studio adds the next keyframe for you.
3. Play from just before two seconds. The dots should appear gradually while the letters stay in place.

## Try an animated Rekala Look

The next example uses a Rekala Look called **Midnight**. It draws a clock hand across a radio. As the hand moves, it leaves an engraving behind. The **Sweep** setting controls how far the hand has traveled. **Hand opacity** lets you hide the hand and keep the engraving.

::midnight

::download|Midnight.zip|Download Midnight|Scene and editable WGSL effect

Extract the whole ZIP. Choose **File → Import scenes** and select **Midnight.rekalascene**. On the timeline, expand the camera named **Orbit** and select its effect. Move the playhead through the first two seconds to see **Sweep** go from 0° to 360°. Change **Pivot X** to move the center of the clock.

## What runs on my computer?

A Rekala Look contains a **shader**, a small program that tells the graphics card how to draw part of the picture. Rekala Studio checks the WGSL shader and compiles it automatically. If the app labels a file **GPU**, that tells you where it runs.

A Python file can also appear in **Scripts**. Rekala Studio [asks you to review Python code](scripts.html#review-code-before-running-it) before it runs.

To write a shader or add another control to Newsprint, follow [Build a Rekala Look](build-look.html).

::links|rekala-look|effects|shader

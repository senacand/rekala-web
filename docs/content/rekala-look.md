# Rekala Look

A **Rekala Look** tells the graphics card how to draw part of a video. It can add an effect to a shot, draw a graphic, blend two clips or change the way light falls on a model. A file with the `.rekalalook` extension contains the shader and the controls you can adjust in Rekala Studio.

## What does a Rekala Look change?

For a picture effect, the [target](effects.html#choose-what-changes) decides which parts of the picture change. The example below applies the same dot pattern to three different targets. Select each one to compare the results.

::targets

**Text layer** changes just the letters. **Camera** changes the shot and leaves the text above it alone. **Scene Output** changes the entire frame, including the text.

## Where can I use a Look?

| Kind | What it does | Where to use it |
| --- | --- | --- |
| Effect | Processes an existing picture | A 2D layer, a camera, a camera feed or Scene Output |
| 2D object | Draws a graphic with its own transparency | A layer on the canvas |
| Transition | Blends an outgoing picture into the next one | A cut between clips |
| Sky | Draws the environment in the direction the camera faces | Scene Output |
| Material | Shades the geometry of a model | A mesh or an individual material slot |

## Where are the controls?

Open **Scripts → Import** and select a `.rekalalook` file. For a picture effect, select the layer or camera, then choose the effect in **Scripts** and click **Add to selection**. Select the effect on the timeline to adjust its controls in the Inspector. The diamond beside a value lets you [animate it](animation.html).

[Apply a Rekala Look](looks.html) walks through the steps with a downloadable effect.

## What is the difference between a Look and a material?

A surface Look defines how a 3D object is shaded. A **material** stores the choice of shader, textures and settings in a `.rekalamat` file. Several materials can use the same Look with different colors or textures.

Choose **Assets → Create → Material** to make a reusable material. In a model’s **Materials** tab, assign it to one or more slots. Editing the shared material changes all its uses. Choose **This slot only** to override a setting or animate it for one placement. Choose **Make independent** to start a separate copy.

## Can I change how a Look works?

A Look written in WGSL is a text file. You can [add a control or change the shader](build-look.html) with a code editor. When you reload it, every use of the asset picks up the changes. Keep the IDs of existing controls so their keyframes still work.

The [Unity exporter](unity.html) also uses the `.rekalalook` extension for a model’s material data. Edit those materials in Unity and export them with the model. The exported file contains data and textures, so it won’t open as WGSL source.

::links|looks|build-look|shader

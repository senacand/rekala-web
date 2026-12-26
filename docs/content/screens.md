# Put a video or scene on a 3D screen

To show video on a surface, place a layer on a 3D plane or use a material on a model. This tutorial starts with an example of a nested Scene on a plane. The video below shows how the display stays on a 3D radio as the camera moves.

::preview

## Change the station name

The example file contains two Scenes. **Dusk FM** contains the radio and camera. **Sunset station** contains the text and graphics on the display.

::download|Dusk-FM.rekalascene|Download the sample Scenes|Editable radio and display · 4 seconds

1. In a blank project, choose **File → Import scenes**. Select `Dusk-FM.rekalascene`.
2. In **Dusk FM**, double-click the clip named **Live display**. The timeline now shows the **Sunset station** scene.
3. Select the text layer named **Station**. In the Inspector, click **Dusk FM** beside **Text**. Click **Clear**, type `Moon FM` and click **Apply**.
4. Press `key:Esc` to return to the radio. Play the shot and check that **Moon FM** stays inside the display as the camera turns.

## Put a layer in the world

Use these steps with your own footage or graphics. A **3D plane** is a flat rectangle you can position and rotate in 3D space.

1. Add a camera if the scene has none. Select the layer you want to display. This can be a picture, video, scene clip, text, shape or 2D scripted object.
2. In the Inspector, choose **Placement → 3D plane**. If a transition joins two layers, select both before you change their placement.
3. Open **3D scene**. Set the plane’s width and height in meters. Move it just in front of the object it belongs to.
4. Switch to **2D canvas**. Check the top and bottom edges as the camera moves.

::image|surface|A flat display sits just in front of a radio in the 3D view.|If the picture flickers, the display and the radio may be in the same place. Move the display a little farther forward.

Leave **Receive light** off to preserve the picture’s brightness. Turn it on to make the plane respond to lights. An object between the camera and the plane can hide part of the picture.

You can also drag an image, video or scene directly into **3D scene**. To turn an existing plane back into an overlay, choose **Placement → Canvas**. Its timing, sound and effects stay with it.

## Crop and round the corners

1. Select the plane. In the Inspector, choose **Surface → Crop**.
2. Drag a corner to change how much of the source you see. Drag inside the rectangle to move the crop.
3. Press `key:Enter` or click **Done**. To show the whole source again, use **Reset crop**.

::image|surface-crop|The flat display and crop controls beside the camera view of the radio.|Adjust the flat picture and check the angled screen beside it. Widen the viewer if you can only see one view.

Choose **Framing** based on what matters most.

| Option | Result |
| --- | --- |
| **Fit** | Shows the entire crop. There may be space at the edges. |
| **Fill** | Covers the screen. Anything that extends past the edges is hidden. |
| **Stretch** | Fits all four edges by changing the picture’s proportions. |

Increase **Corner radius** until the picture fits the rounded frame of the screen. Use the diamonds beside these controls to [animate the crop](keyframes.html).

## Use a screen that’s part of the model

If the model already has a surface for the display, drag a scene from **Scenes** onto the model in **3D scene**. Choose **Use as screen on** followed by the model’s name.

Set **Texture slot** to the screen’s material number. The first slot is `0`. A value of `-1` applies the picture to every material on the model.

The model’s **UV coordinates** tell Rekala Studio how to wrap the picture around that surface. Use a word or a numbered grid to check the orientation. If the model stretches the image in the wrong direction, try a separate 3D plane.

For a live camera picture, put the camera in a separate scene. A scene can’t display a copy of itself inside itself.

::links|placements|scenes|controls

# Combine cameras

Each camera has two position controls. **Position X** under **3D Camera** moves the camera along the Scene’s X axis. **Position X** under **2D Output** moves the camera’s picture across the canvas. You can edit both while watching **2D canvas**.

## Make a four-way split

This example shows four views of a single 3D object. Start with the [cube and the camera named **Front**](world.html#frame-the-cube) from the 3D shot tutorial. Move the playhead to the start of that Scene.

1. Choose **Add → 3D object → Camera** three times. Press `key:F2` on each new row to name the cameras `Left`, `High` and `Close`. At first the top camera covers the others.
2. Select each camera and open **3D Camera** in the Inspector. Use the settings below. Leave the targets at their original values.

| Camera | Position X | Position Y | Position Z | Lens FOV |
| --- | --- | --- | --- | --- |
| Front | 2 | 1.6 | −4 | 32° |
| Left | −2 | 1.6 | −4 | 32° |
| High | 0 | 5 | −1 | 32° |
| Close | 0 | 1.6 | −4 | 18° |

3. Switch each camera to **2D Output**. Set **Width** and **Height** to `0.5` on all four. Each picture now takes up half the width and half the height.
4. Still in **2D Output**, set the center of each picture using the values below. Y increases toward the top of the canvas.

| Camera | Position X | Position Y | Where it appears |
| --- | --- | --- | --- |
| High | 0.25 | 0.75 | Top left |
| Close | 0.75 | 0.75 | Top right |
| Front | 0.25 | 0.25 | Bottom left |
| Left | 0.75 | 0.25 | Bottom right |

::image|four-cameras|Four independent views of the cube. The lower left picture has a selection rectangle around it.|Front is selected. Its 3D Camera settings still show X at 2, even though the center of its picture is at X 0.25 on the canvas.

Try changing **Lens FOV** on **Close**. Only the top right view should change. For an effect on all four views, [apply it to Scene Output](effects.html#choose-what-changes).

## Switch angles during playback

If you only need each camera once, drag the edges of its timeline bar to cover the part where you want it to appear. The higher row appears in front when two cameras overlap.

For a camera that comes back several times, leave its bar long enough to cover all its appearances. Add [keyframes](keyframes.html#bring-something-back-after-it-disappears) to **Camera output** to switch the picture on and off. If a shot stays blank, check that the camera’s bar reaches the playhead.

::alias|show-only-the-phone
## Place a 3D object over a video

When a camera has a transparent background, the video underneath shows through wherever the camera sees no objects.

1. In the same Scene, add the video, the 3D object and a camera that frames it.
2. Drag the camera’s timeline row above the video. Select the camera, set **Background** to **Transparent** and leave **Camera output** on.
3. Switch to **2D canvas**. You should see the video around the object.

If the camera also shows other objects, hide them or move them out of view. Lowering the camera’s **Opacity** fades everything in the picture, including the object you want to keep.

If the 3D object and camera are in a separate Scene, open that Scene and set **Scene Output → Appearance → Background opacity** to `0` as well.

To restore the Scene’s background, set the camera’s **Background** to **Scene**. To use a single color, choose **Solid**.

## Keep just the center of the shot

In **2D canvas**, select the camera’s row. Hold `key:Alt` and drag its left edge to the right. Do the same on the other side. Only the picture inside the green edges remains visible. Cropping keeps the same lens settings and leaves the subject at its original size.

To adjust the framing inside that area, choose **Reframe**. Drag the picture to put your subject in the center. Switch back to **Layout** to move the whole rectangle. For exact values, see [Crop the output](camera-controls.html#crop-the-output).

## Repeat the same angle

Right-click the camera’s row and choose **Add feed**. A **Camera Feed** is another copy of that camera’s picture. Move or resize the feed in **2D canvas** to make an inset.

Change the lens, background or effects on the original camera and both pictures update. If the inset needs to look in another direction, add another camera instead.

::links|camera-system|camera-controls|stack

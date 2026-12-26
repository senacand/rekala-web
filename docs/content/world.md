# Set up a 3D shot

In this tutorial, you’ll create a Scene with a cube, a floor, a light and a camera. You’ll learn how to frame the shot and how to look around the 3D view without moving the camera.

::alias|build-the-set
## Add 3D objects to a Scene

1. Choose **File → New project**. Enter a name, click **Create project** and choose **Add → New scene**. Name the scene `Cube`, enter `5` for the duration and click **Create scene**.
2. Click **3D scene** above the viewer. Choose **Add → 3D object → Cube**.
3. From the same **3D object** menu, add **Floor** and **Directional light**. Leave their settings as they are.
4. Add **Camera**. Select its timeline row, press `key:F2` and name it `Front`.

You should see a row for each object below **Scene Output**. Switch to **2D canvas** to see the camera’s picture.

## Frame the cube

1. Select **Front** on the timeline. In the Inspector, open **3D Camera**.
2. Set **Position X** to `2`. Leave **Position Y** at `1.6` and **Position Z** at `-4`.
3. Under **Lens**, set **Lens FOV** to `32`. FOV means **field of view**. A smaller angle shows a narrower part of the scene.

::image|first-camera|The Front camera frames a blue cube on a floor. The Inspector shows Position X at 2 and Lens FOV at 32.|You should see the top and two sides of the cube. The light makes the side on the right look darker.

**Position** is where the camera sits. **Target** is the point it looks at. The target starts at the center of the cube, so moving the camera sideways keeps the cube in the middle of the picture.

Try changing **Position X** to `-2`. The other side comes into view. Press `key:Ctrl` + `key:Z` to restore the first angle.

## Look around without changing the shot

Switch back to **3D scene**. Double-click **Cube** on the timeline, or select it and press `key:F`, to bring it into view.

- Hold the right mouse button and move the mouse to look around. Keep holding it and use `key:W`, `key:A`, `key:S` and `key:D` to fly.
- Hold `key:Alt` and drag to orbit.
- Release the right mouse button before using `key:W`, `key:E` or `key:R` to move, rotate or scale a selected object.

Switch to **2D canvas**. As long as you only moved your view, the shot should look exactly as it did before.

## Rotate an object

Select the cube and press `key:E`. Hover over a colored ring to see the axis name. Drag around the ring to turn the cube on that axis. The outer **View** ring turns the object as if you were turning a picture on the screen.

For small adjustments, start dragging the ring and then hold `key:Alt`. Hold `key:Ctrl` to turn in 15° steps. If you selected several objects, choose **Center** in the Inspector to rotate the group around one point, or **Individual** to turn each object in place.

::image|turn-cube|A blue cube in the 3D view with red, green and blue rotation rings. The Inspector shows the angle on the Y axis.|Drag the green ring to turn the cube around Y. For an exact angle, enter a number in Rotation Y.

## Move the camera during playback

Select **Front** and open **3D Camera**. At the start of the scene, click the diamond beside **Position X** to save the value `2`. At two seconds, set it to `-2`. Press `key:Space` from the beginning.

The camera travels across the front of the cube and keeps looking at it. To move past the cube while looking straight ahead, animate **Target X** by the same distance as **Position X**. [More about keyframes](keyframes.html).

## Light the subject

Select **Directional light** and change its rotation. Watch which side of the cube gets brighter. A directional light shines in the same direction throughout the Scene. To light only nearby objects, add a **Point light** and adjust **Range** and **Intensity**.

Select **Scene Output** to adjust the background and ambient light. If a model ignores all the lights, check its material. An unlit shader draws its own colors regardless of the lights in the scene.

To show the cube from several angles, [add more cameras](cameras.html). To reuse the objects and lighting in other Scenes, [create a Set from the selection](sets.html#make-a-set).

::links|views|space|camera-controls

# Objects and transforms

All cameras in a Scene share its 3D objects and lights. Each camera can show them from a different angle. In **3D scene**, you also have an independent viewpoint for inspecting and positioning objects.

::image|view-world|The camera named Tracking camera is selected on the timeline. The ball and steps are on the right, with the finished shot in a small monitor.|The cyan outline shows where the camera is and which way it faces. The letters X, Y and Z mark the axes.

## What can go in a 3D scene?

**Add → 3D object** includes basic shapes such as cubes, spheres, cylinders and planes. Use them to check dimensions and camera angles before importing a detailed model.

An imported [model](rigs.html) can include moving parts and facial expressions. A [3D plane](placements.html) can show an image, text, a video or a scene. You can also add a [Set](sets.html) to reuse an environment and its lights.

Add a camera to show 3D objects in the finished frame. You can edit 2D layers without a camera.

## Position, rotation and scale

An object’s position, rotation and scale make up its **transform**. Select an object and use the handles in the viewer or enter values in the Inspector.

| Change | Shortcut in the 3D view | Example |
| --- | --- | --- |
| Position | `key:W` | Raise a model by increasing Y. |
| Rotation | `key:E` | Turn a model around the vertical Y axis. |
| Scale | `key:R` | Make the whole model twice as large with a scale of 2. |

Distances are in meters. Y points up. X and Z run across the ground. Their direction on screen depends on the viewing angle. Rotations use degrees. An axis that points almost straight toward you may look like a tiny square. Hold `key:Alt` and drag in the 3D view to see the axis from another angle.

With **Scale** active, drag the center box to resize the whole object. Drag the box at the tip of a colored axis to stretch a shape or model along that local axis. A 3D plane has handles for width and height.

Hold `key:Ctrl` during a drag to snap in increments. For finer control, start dragging the handle and then press `key:Alt`. Holding `key:Alt` before the drag orbits the viewpoint instead. In **Move**, hold `key:Shift` and drag the center to move parallel to the screen.

When you move several objects together, each moves the same distance. For rotation and scale, **Center** treats the selection as a group. **Individual** uses each object’s own pivot. The pivot choice applies to the current edit.

## Finding and selecting an object

Double-click an object’s timeline row or select it and press `key:F` to frame it. Hold `key:Alt` and drag to orbit. Hold the right mouse button to look around and use `key:W` `key:A` `key:S` `key:D` to fly. Release the mouse button before using a transform shortcut.

Click the same spot again to reach an object behind another one. The selected name in the Inspector tells you which object will change. A locked foreground object can stay visible while you work behind it.

## Moving the viewpoint or the camera

Select the camera’s row and choose **View → View from camera** to move your editor viewpoint to the camera. You can continue looking around without changing the shot.

To use your current viewpoint for the shot, choose **View → Align camera to view** in **3D scene**. This moves the selected camera. Check the selection and playhead time first, especially if the camera is animated.

## What appears in the shot?

The free viewpoint can see objects outside the camera frame. Switch to **2D canvas** to check framing and [render layers](stack.html#put-a-graphic-between-3d-objects). To film an independent 3D environment, create [another Scene](scenes.html).

::links|world|world-controls|camera-system

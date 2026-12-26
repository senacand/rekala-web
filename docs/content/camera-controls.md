# Camera controls

Select a camera row in the timeline. **3D Camera** changes what the lens sees. **2D Output** changes where that picture appears on the canvas. You can work in either section while watching the 2D canvas.

## Position and aim

Position is the location of the lens in meters. Target is the point it looks at. Add the same amount to **Position X** and **Target X** to move the camera sideways without turning it.

::fields|camera|x y z aimX aimY aimZ fov bank

**Lens FOV** is the vertical field of view in degrees. A smaller angle shows less of the set and makes the subject larger in the frame. **Roll** tilts the horizon around the viewing direction.

## Focus and clipping

**Defocus** sets the maximum blur in pixels at 1080 lines. Increase it from zero to see a difference. A **Focus distance** of zero follows the target. Enter a distance in meters to keep focus on a fixed plane ahead of the lens.

**Focus range** keeps a band sharp on each side of that plane. For example, a focus distance of 4 meters and a range of 1 meter keep objects between 3 and 5 meters sharp.

::fields|camera|defocus focusDistance focusRange near far

Objects closer than **Near clip** or farther than **Far clip** disappear. If the front of a model vanishes in a close-up, reduce Near clip. When two surfaces flicker at a distance, try bringing Far clip closer to the set.

## Output rectangle

The center of a full-frame shot is **X = 0.5, Y = 0.5**. The bottom left is 0, 0 and the top right is 1, 1. Width and height are fractions of the canvas. For example, to fill the top-right quarter, set both dimensions to 0.5 and the center to 0.75, 0.75.

::fields|camera|enabled outX outY outWidth outHeight outRz outOpacity

Switch off **Camera output** to hide this placement. **Rotation** turns the rectangle on the canvas. **Roll** turns the scene inside it.

## Crop the output

Use **2D Output → Crop & mask** to choose which part of the camera picture is visible. The values mark the boundaries of the visible area.

For example, to keep the middle half of the picture, set **Crop left** to `0.25` and **Crop right** to `0.75`. Leave **Crop top** at `0` and **Crop bottom** at `1`. The center stays in place. Lower layers show through at both sides.

::image|crop-edges|The selected camera shows the middle half of its picture. The Inspector shows 0.25 for Crop left and 0.75 for Crop right.|The background is visible on both sides. The other layers keep their original size.

You can also hold `key:Alt` and drag an edge or corner on the canvas. Drag the same edge back out to reveal more of the picture. **Reset crop** restores all four edges at the playhead. Each edge has its own keyframe diamond.

::fields|camera|outClipLeft outClipTop outClipRight outClipBottom

## Reframing

Choose **Reframe** to drag the picture inside a fixed rectangle. Scroll to zoom in or out. **Pan X** and **Pan Y** move the area you see. Reduce **View span** to zoom in. The crop stays in place as the picture moves. **Mirror** flips the shot horizontally.

::fields|camera|outU outV outSpan outFlip

## Background

| Choice | What appears around the 3D objects |
|---|---|
| Scene | The scene’s sky or background. |
| Transparent | The pictures on lower rows of the canvas. A wall or floor in the shot still covers them. |
| Solid | The scene’s background color. |

A [Camera Feed](camera-system.html#camera-or-camera-feed) shares its source camera’s background. To change the background of the combined picture, use [Scene Output](world-controls.html#scene-output).

## Camera Feed

Choose an existing camera as the feed’s **Source**. You can change the feed’s rectangle and crop without moving the source camera. Its lens, viewpoint and camera effects come from that source.

::fields|feed|enabled x y width height rz opacity u v span flip clipLeft clipTop clipRight clipBottom

::links|camera-system|cameras|stack

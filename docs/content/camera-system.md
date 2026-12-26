# Cameras and feeds

A **camera** shows a view of the Scene’s 3D objects on the 2D canvas. A **Camera Feed** lets you reuse the same view in another part of the frame.

## The shot and the rectangle

The camera Inspector has two groups of controls.

- **3D Camera** controls what the camera sees. Moving the camera closer or reducing **Lens FOV** makes the subject fill more of the shot. The picture keeps its size on the canvas.
- **2D Output** controls where the shot appears on the canvas. Adjust **Width** and **Height** to resize the picture without moving the camera.

The example below uses four cameras in the same Scene. Each has its own viewpoint and output rectangle.

::image|four-cameras|Four rectangles show the same scene from different camera positions.|Changing one camera’s framing leaves the other three shots unchanged.

## How the camera points

**Position** is the lens location. **Target** is the point it looks at. Moving the lens to the right while keeping the same target makes the camera turn to follow that point. Move the lens and target together to travel sideways while looking straight ahead.

**Roll** tilts the horizon. **Lens FOV** sets the angle of view. A smaller field of view enlarges the subject in the picture. Moving the camera closer also changes the perspective, which can alter the apparent distance between the subject and the background.

## Camera or Camera Feed?

| If the second picture needs… | Use |
| --- | --- |
| A different angle, focus or background | Another camera |
| Another copy of the same shot | A **Camera Feed** |
| The same angle in a smaller rectangle with a different crop | A feed with its own 2D settings |
| Independent 3D objects and lighting | A separate scene placed as a clip |

Right-click a camera row and choose **Add feed**. A feed uses the source camera’s view and camera effects. It has its own rectangle, visibility and effects. An effect added to the feed affects only that copy.

## When cameras overlap

The camera with the higher row appears in front. **Camera output** controls whether its picture appears on the canvas. Trim the strip to show a shot once. If the same shot comes back several times, animate the switch over a longer strip.

To show lower layers through the empty parts of a camera’s picture, set its [background to Transparent](camera-controls.html#background). Opaque objects still cover the layers beneath them.

## When to use a scene instead

All cameras in one Scene share its 3D environment. A [nested Scene](scenes.html) has its own objects, lights and cameras. You can place the nested Scene’s picture on the parent’s canvas or on a [3D surface](placements.html).

::links|camera-controls|cameras|stack

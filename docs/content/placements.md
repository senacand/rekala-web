# Screens and 3D planes

A 2D layer can stay fixed on the canvas, appear on a flat surface in 3D space or cover part of a model. Its placement determines how it responds to camera movement.

## Choose how the picture belongs in the shot

| Placement | As the camera moves | Example |
| --- | --- | --- |
| **Canvas** | The picture keeps its position in the frame. | A subtitle |
| **3D plane** | Perspective changes and objects can cover part of the picture. | A poster or a flat screen |
| **Scene texture** | The picture follows the shape and surface coordinates of a model. | A display built into a radio |

The example below uses a nested Scene for the display on a 3D radio.

::preview|dusk

In the video above, the display follows the radio as the camera moves. Editing the text in the nested Scene leaves the camera movement unchanged. [See how to set up the display](screens.html).

## Add a flat surface

To add a flat surface without an image, press `key:Shift` + `key:A` and choose **Plane**. The plane starts flat. Set its width and height in the Inspector. Rotate it to stand it upright. **Floor** gives you a slab with thickness.

Inside a [Set](sets.html), 2D layers always appear in 3D space. Add overlays to the parent Scene’s canvas to keep them fixed on screen.

## From canvas to plane

A **3D plane** is a rectangle with a picture on it. Text, images, shapes, video, nested scenes and 2D scripted objects can use this placement. Select the layer and choose **Placement → 3D plane**. A plane needs a camera to appear in the final shot.

**Width** and **Height** now describe physical size in meters. Use **3D scene** for its position and angle. **Receive light** makes it respond to lighting in the set. A plane keeps its timing, sound and effects when you return it to the canvas.

## Fitting the source into the display

A **crop** selects the part of the source to use. **Framing** describes how that crop fills the plane. **Fit** shows everything, **Fill** crops excess picture and **Stretch** changes the proportions to meet all four edges. **Corner radius** helps match a rounded bezel.

::image|surface-crop|The editable crop on one side of the viewer and the result on the radio display on the other.|A crop changes which pixels appear on the display. Moving the plane changes where the display sits.

## Using a model’s own screen

A **texture slot** identifies which material receives the picture. Slot numbers start at zero. A value of `-1` applies the picture to every material. **UV coordinates** describe where each part of the picture lands on the mesh.

Use a separate plane if the screen has no suitable slot or the UV coordinates stretch the words. With a plane, leave a small gap in front of the surface. Two surfaces at exactly the same depth can flicker as the camera moves.

A Scene can use another Scene’s picture as a texture. To display a camera’s view on a surface, put the camera in the source Scene. A Scene can’t use its own output as an input.

::links|screens|camera-system|scenes

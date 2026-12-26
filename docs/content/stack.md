# How layers combine

Rekala Studio combines the visible layers in a Scene into one frame. This is called **compositing**. Each camera contributes a picture that you can arrange alongside other layers on the 2D canvas.

## Take apart a frame

A 2D layer can sit above the camera’s picture or appear inside it. Hiding the camera also hides layers drawn inside its picture.

In the example below, **Title** is a canvas layer. **Tracking camera** shows the 3D objects. **Sky** is a 2D background inside that camera. Toggle the layers to see which parts of the frame stay visible.

::layerDemo

## Which layer is in front?

| Where the objects are | What decides the order |
| --- | --- |
| Two layers on the canvas | The higher row covers the lower one where both are opaque. Transparent areas let the lower layer show through. |
| Two objects in one 3D shot | The nearer surface usually covers the farther one. Move around the object and you may see a different side. |
| Two camera pictures | The cameras have their own rectangles on the canvas. The higher row appears on top wherever they overlap. |
| A scene inside another scene | The parent receives one combined picture. You can position it like a video clip. |

Folders keep rows together in the list. They have no picture, transform or blend setting of their own.

## Put a graphic between 3D objects

Use [Place behind](layers.html#put-a-2d-layer-behind-a-3d-object) to put a 2D layer behind specific 3D objects in a camera’s picture.

**Render layer** groups 3D objects by drawing order. Every object starts on layer **0**. Higher numbers draw in front of lower ones. Distance from the camera still determines the order within each group. The free 3D view always shows physical positions.

For example, a graphic drawn after render layer **0** covers objects on that layer. Objects on layer **1** appear in front of the graphic.

## Where does transparency come from?

A camera with **Background → Transparent** lets lower layers show through the parts of its picture that contain no geometry. A solid wall will still cover those layers. If you want to show only a model over a video, the camera needs a clear view of the space around that model.

A nested scene has a separate background. Set **Background opacity** on its **Scene Output** to zero to let empty areas reveal the parent. A full-frame image or an opaque camera inside the scene can still fill that space.

## When do effects run?

A layer effect changes the layer’s own picture. A camera effect changes the shot, including graphics drawn inside that camera. A **Scene Output** effect changes the combined frame. You can see the difference on [the same title and camera](effects.html#choose-what-changes).

::links|views|layers|camera-system

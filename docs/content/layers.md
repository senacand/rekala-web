# Selecting and arranging layers

A layer is one part of a scene you can change on its own. The timeline shows the order of the layers and when each one is active. Choose **View → Object tree** for a taller list of the same objects and folders.

## Selection, order and visibility

Selecting a row tells the **Inspector** which object to edit. Moving the row up or down changes its place in the list. Moving a strip left or right changes its time. In **2D canvas**, a higher row draws over a lower one. In the 3D view, the surface nearest the camera normally hides the one behind it.

A row can exist even when it contributes nothing to the current picture. The playhead might be outside its strip, **Visible** might be off, or another picture might cover it. A lock protects an object while you work on nearby layers. To take it out of the picture, use its visibility switch.

## Organize rows in folders

Select the rows and press `key:Ctrl` + `key:G`. You can expand or collapse the folder and edit each layer on the same timeline. To move or fade several layers as a single picture, [create a Scene from the selection](scenes.html#make-a-scene-from-a-selection).

## Reach an object underneath

1. Click the picture and check the selected name at the top of the Inspector.
2. If you selected the wrong object, click again in the same spot. Each click takes you farther through the overlapping objects.
3. Once you reach the object you want, right-click there to see its commands.

To keep a large foreground layer out of the way, click the padlock on its row. You can still see it. Unlock the row before you try to edit it again.

If you can’t see an object in the picture, select its name in the timeline. In **3D scene**, double-click a 3D object’s row to bring it into view. Double-clicking a scene clip opens its own timeline.

## Move straight across or down

In **2D canvas**, hold `key:Shift` while you drag. Start horizontally to keep the layer at the same height, or vertically to keep its horizontal position. You can press `key:Shift` during a drag and release it to move freely.

To move several layers this way, `key:Shift` + click each one. A click adds or removes a layer when you release the mouse. A drag moves the whole selection.

## Move several layers

Click a layer name or its bar. Hold `key:Shift` and click a second row to select the rows in between. To skip a row, hold `key:Ctrl` and click it. You can also `key:Ctrl` + click to add a row elsewhere. If the selection includes a locked layer, that layer stays in place.

Drag a box from empty space across the bars you want to select. If there’s no empty space, hold `key:Ctrl` as you start dragging on a bar. Hold `key:Shift` to add to a selection, or start a box in empty space with `key:Alt` to remove items from it.

- Drag a selected bar **left or right** to move all the selected clips in time. Their keyframes and linked audio move with them. Locked rows stay put.
- Drag the selected **row names** up or down to change which layer appears in front.

When you rotate or scale multiple layers, choose the pivot in the Inspector. **Center** uses a single point at the center of the selection. **Individual** uses each layer’s own pivot.

## Copy layers to another scene

Copying layers preserves their keyframes, effects and relative timing. You can edit the pasted layers separately.

1. Select a **layer name** in the source Scene. Hold `key:Ctrl` and click any other layers you want to copy. Selecting diamonds copies keyframes instead.
2. Press `key:Ctrl` + `key:C` to copy the layers or `key:Ctrl` + `key:X` to move them.
3. Press `key:Ctrl` + `key:Shift` + `key:P` and type the destination Scene’s name. A time beside a result identifies a placement in a parent Scene. Choose **Open on its own** to open the full Scene.
4. Move the playhead to the new start time and press `key:Ctrl` + `key:V`. The earliest timed clip starts there. To keep the original start times, press `key:Ctrl` + `key:Shift` + `key:V` instead.

A layer that spans the whole scene still spans the whole destination, with its keys at the same local times. If a timed clip won’t fit, paste earlier or extend the destination.

Linked audio stays with its picture. Copies still use the same media files. A copied Scene clip still points to the same source unless you [make it independent](scenes.html#reuse-a-scene-or-make-an-independent-copy). Use **Undo** once to remove the entire paste.

## Put a caption over a video

Drag the caption row above the video row. Move the playhead to a time when both bars are present. You should see the caption over the picture.

A camera works the same way. For example, put a camera above the video and [make its background transparent](cameras.html#place-a-3d-object-over-a-video) to show a 3D prop over the recording.

**Scene Output** stays at the top of the list. It controls the finished picture, so you don’t need to arrange it among the layers.

::alias|put-text-behind-a-person
## Put a 2D layer behind a 3D object

**Place behind** lets a specific 3D object cover a 2D layer in a camera’s picture.

1. Right-click the 2D layer and choose **Place behind**.
2. Under the camera’s name, choose **Behind** followed by the name of the 3D object.
3. Switch to **2D canvas**. Check the result where the two objects overlap.

Rekala Studio may move the 3D object to a higher **Render layer**. Objects on the same render layer use their distance from the camera. Higher numbers appear in front. Check other cameras that show the object because they also use its render layer.

To choose the order yourself, use **Place behind → Between layers** under the camera’s name. **After layer** specifies the last render layer to draw before the 2D layer. For example, setting it to `0` puts the graphic in front of objects on layer 0 and behind objects on layer 1.

Choose **Place behind → Use timeline order** to restore the usual stacking order. The free 3D view always shows physical positions.

## Find a missing row

Click **×** beside a search term to clear it. If a filter is still active, choose **Filter → Show all layers**. Expand any closed folders.

If the row is present but the picture is missing, check whether the playhead crosses its bar. Even with **Visible** on, a layer disappears when its clip ends.

::links|objects|stack|animation

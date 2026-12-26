# Inspector and properties

The **Inspector** shows the settings for the object you’ve selected. Each setting is a **property**. The available properties depend on the selection. For example, a camera has a field of view and a text layer has a font size.

## Reading the Inspector

The name at the top tells you what you’re editing. If the panel is hidden, press `key:Ctrl` + `key:2`.

::image|objects|The selected camera’s settings appear in the Inspector on the right.|The highlighted row and the name in the Inspector refer to the same camera. You can adjust it while looking at the canvas.

Click a section name to show or hide its properties. For example, a camera has [separate controls](camera-controls.html) for its viewpoint in 3D and the position of its picture on the canvas.

The lock at the top prevents edits to the object and lets clicks in the viewer pass through it. To unlock it, select its row on the timeline and click the lock again.

## Editing a value

Drag a number to adjust it while you watch the picture, or click the field to type an exact value. Press `key:Enter` to confirm. Hold `key:Alt` for smaller changes or `key:Shift` for larger ones. [Number drags](preferences.html#file-menu) determines what happens when the pointer reaches the edge of the window.

A filled diamond marks a [keyframe](animation.html) at the playhead. An empty diamond means there’s no keyframe at that time. Expand the row on the timeline to see keyframes at other times.

| Current state | What happens when you change the value |
|---|---|
| No keys on this property | The new value applies throughout the layer. |
| Keys exist, and the playhead is between them | Rekala Studio adds a key at the playhead. |
| A key is at the playhead | The edit changes that key. |
| Several keys on one property are selected | Dragging adds the same amount to each. Typing sets them all to the number you enter. |

To start animating a static value, move to the first moment of the change and click the diamond once. [Keyframes and curves](animation.html) explains how the values between two keys are calculated.

## Choosing a color

A color appears as three values for red, green and blue. To edit them together, click the color swatch or right-click one of the color properties and choose **Choose color**.

- Drag on the narrow strip for the hue. Drag in the large square to adjust how vivid and bright it is.
- To match a known color, enter six digits in **Hex color**. For example, `#FF865C` is a warm orange.
- To match something in the shot, click a pixel under **Sample from frame**. The sample includes visible layers and effects. If the picture is missing, widen the editor window and check the live preview.

Select **Apply color**. On a text layer, **Backing color** changes the outline, shadow and box behind the letters. [Text style](controls.html#text) lists those settings.

## Resetting a value or removing animation

Right-click the property row. These commands have different effects when the property has keys.

| Command | Result |
|---|---|
| **Remove key here** | Removes only the key at this time. The surrounding keys can now change the result at the playhead. |
| **Reset value** | Sets the default value here. Other keys remain. |
| **Remove all keyframes** | Removes every key for the property and keeps the value you see now. |
| **Reset animation** | Removes every key for the property and restores the original default. |

## Finding the same property again

Expand the object on the timeline. The compact list puts animated and pinned properties first. Open **Other properties** if you need a different control. Right-click a row and choose **Pin in timeline** to keep it handy.

Press `key:U` to see just animated rows. Press it twice quickly to include values you changed without setting a keyframe. The **Filter** menu also offers **By category**, which groups the complete list into sections.

Right-click a property and choose **Copy property ID** to identify it precisely when asking an assistant for help. The ID belongs to this object in this project.

::links|objects|controls|keyframes

# Puppet pins

A **Puppet pin** controls a point on a layer. Moving a pin bends the surrounding image. Leave other pins in place to hold parts of the image still. You can animate each pin with keyframes.

The video below shows a single transparent image. Two pins hold the pot in place. The pins on the flowers move at different times.

::preview|wildflowers

## Start with your own drawing

A transparent PNG lets you animate a drawing while keeping the background on a separate layer.

1. Add the drawing to the timeline. Move the playhead to the start of its layer and select the layer.
2. Choose **Puppet** above the **2D canvas**, or right-click the layer and choose **Puppet pins**.
3. Click each point that should stay still. Add at least one more pin where you want the image to bend. With a single pin, the entire drawing moves.
4. Move the playhead to a later time and drag the pin you want to animate. Rekala Studio records its position at the playhead. On the first drag, it also records the starting position at the beginning of the layer.
5. To return to the starting pose, move to a later time and choose **Reset pose**. Scrub through the movement to check it.
6. Choose **Done** or press `key:Enter`. The pins disappear from the viewer. The keyframes stay on the layer.

To delay the start of a movement, choose **Key position** at the time it should begin. Then move the playhead forward and drag the pin. To change a static property for the entire layer, type its value in the Inspector. Click the diamond to start animating it.

## Shape the bend

Select a pin on the drawing or choose its name in the Inspector. Turn on **Mesh** to see where the drawing stretches. The mesh and the pin labels are editing aids. They stay out of the video.

| Control | When to use it |
| --- | --- |
| **Position X and Y** | Place the pin precisely. The top left of the original artwork is 0, 0. The bottom right is 1, 1. A pose can pull the pin beyond the edges. |
| **Rotation** | Rotate the area around the pin. Positive angles turn clockwise. |
| **Scale** | Enlarge the area near the pin. At 1 it keeps its original size. |
| **Reach** | Spread the bend over a larger area. At 0.25 the distance is a quarter of the shorter side of the artwork. |
| **Stiffness** | Preserve the shape of details near the pin. Lower the value for a softer bend. |
| **Overlap** | When the drawing folds over itself, give the part that should appear in front the higher value. |
| **Puppet mix** | Ease the entire layer from its original shape at 0 to its full pose at 1. This setting affects every pin on the layer. |

**Reset pose** adds keys for the selected pin’s starting position, rotation and scale at the playhead. To delete a pin and its animation instead, use the **…** menu next to its name. You can also rename the pin there. Use **Remove all pins…** to return to the original layer.

## Choose the right kind of motion

- To move an entire layer without bending it, use its [position keys](animation.html).
- To bend text, a shape, a video or an entire nested Scene, place pins on that layer. A layer can have up to 24 pins. Start with two or three.
- To animate artwork in a Set, select its [3D plane](placements.html) and choose **Add puppet pins** in the Inspector. Work on the flat picture while checking the camera view alongside it.
- To keep a label on a moving subject in recorded footage, use [motion tracking](tracking.html). Pins stay in the coordinates of the layer as the video plays.
- Use separate layers for parts that need independent poses or stacking order.

::alias|change-the-sway
## Example of pins on a drawing

Use this optional sample to edit the flower animation shown at the top of this page.

::download|Wildflowers.rekalapackage|Wildflowers|The drawing and its editable animation · 4 seconds

1. Open a project, choose **File → Import package…** and select **Wildflowers.rekalapackage**. Choose **Import**.
2. Open the sample Scene named **Sway** from the **Scenes** tab. Pause at **00:00:45**, three quarters of a second into the shot.
3. Select the image layer named **Dancing daisies** on the timeline. Choose **Puppet** above the **2D canvas**, or right-click the layer and choose **Puppet pins**.
4. Select the pin in the white flower. The Inspector shows the pin named **Daisy**, with **Position X** at **0.2** and **Position Y** at **0.32**.
5. Hold **Shift** and drag the pin straight up a little. Scrub back to the start, then press **Play**. The flower now leans left a little higher than before.

::image|puppet|The pin on the white flower is selected. The Inspector shows its position, rotation, reach and stiffness. The timeline shows a different set of keys for Buttercup.|At 00:00:45, Daisy has turned 19 degrees to the left. Buttercup is still upright. The two pins below them hold the pot in place.

The pin on the yellow flower is named **Buttercup**. To delay its movement, expand **Dancing daisies** and select that pin’s position and rotation keys together. Drag them a few ticks to the right. [Editing several keyframes](keyframes.html#edit-several-keyframes-together) explains how to move them as a group.

## Ask an agent to adjust the timing

An agent can define pins and their keyframes in [one declarative edit](scene-documents.html#animate-a-drawing). Specify which part of the image should stay still, which parts should move and when. You can adjust the resulting keys by hand.

To try this with the flower animation above, open the sample Scene and send this prompt to your assistant.

~~~prompt
Keep the pot still. Let the white flower dip first and delay the yellow flower by a third of a second. Show me both poses before applying the change.
~~~

::links|packages|canvas|animation

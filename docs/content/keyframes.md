# Animate a title with keyframes

A **keyframe** saves one setting at a particular time. Give a title two different horizontal positions, one second apart, and Rekala Studio moves it between those positions.

## Slide a title into place

Use a 16:9 scene at least two seconds long and switch to **2D canvas**. If your project is empty, [create a scene](projects.html#start-editing) first.

1. Choose **Timeline → Go to time**, enter `0` and click **Apply**.
2. Choose **Add → 2D layer → Text**. The word **Text** appears in the center.
3. In the Inspector, set **Position X** to `-3` and press `key:Enter`. The title moves off the left edge. Keep its row selected.
4. Click the diamond beside **Position X** once. It fills in, marking your first keyframe.
5. Go to `1` second. Change **Position X** to `0` and press `key:Enter`. A second keyframe appears automatically.

Return to the beginning and press `key:Space`. The title should slide in from the left and stop in the center after one second.

> **The title stays in the center.** Expand the text layer in the timeline and check the **Position X** row. You need two diamonds. Until you add the first one, changing a number sets it for the entire clip.

## Change when the title arrives

Expand the arrow beside the layer name. Press `key:U` to show only animated properties. Look for the two diamonds on **Position X**.

Drag the second diamond closer to the first. Play the scene again. The title travels the same distance in less time. To position a key precisely, select it and use `key:Alt` + `key:←` or `key:Alt` + `key:→`. Add `key:Shift` to move ten ticks at a time.

Press `key:J` or `key:L` to jump to the previous or next keyframe. Press `key:U` again after a pause to return to the compact list. Press `key:U` twice quickly to include properties you changed without adding any keys.

## Change where the title stops

Move the playhead to the second diamond. Change **Position X** in the Inspector to `0.5`. The title now finishes to the right of center, at the same time as before.

If you change **Position Y**, the whole path moves up or down. That’s because only X has keyframes. To animate the height as well, go to the start and add a keyframe to Y before changing it later.

## Change the speed between keyframes

Right-click the first diamond and choose **Easing…**. Preview **Snap** or **Overshoot**, then click **Apply**. Only the move to the next diamond changes. You can also [draw your own curve](animation.html#give-one-movement-its-own-curve).

For a consistent speed across the row, right-click the property and choose **Whole track**. This replaces any curves you chose for individual moves.

| Choose | What you’ll see |
| --- | --- |
| **Smooth** | The title starts gently and slows down as it arrives. |
| **Linear** | The title moves at a steady speed between the two positions. |
| **Hold** | The title stays at the first position, then jumps to the second. |

Some imported animations also offer **Cubic**. This uses the curve supplied by the source animation.

## Edit several keyframes together

On the property row, start in an empty spot and drag a box around the diamonds you want to edit. Drag any selected diamond to move them together.

To copy, cut or paste the selected keys, press `key:Ctrl` + `key:C`, `key:Ctrl` + `key:X` or `key:Ctrl` + `key:V`.

When you select several keyframes on **one property**, dragging the value changes each keyframe by the same amount. Typing a value sets every selected keyframe to that value.

For example, suppose the selected values are `2`, `5` and `3`.

| Action | New values |
| --- | --- |
| Drag to increase the value by 1 | `3`, `6` and `4` |
| Type `4` and press `key:Enter` | `4`, `4` and `4` |

Hold `key:Alt` while dragging a number for smaller changes or `key:Shift` for larger ones. **File → Preferences → Number drags** controls what happens when the pointer reaches the edge of the screen.

## Remove animation

- **Remove one keyframe.** Select its diamond on the timeline and press `key:Delete`. You can also press `key:K` at the keyframe to toggle it off.
- **Remove the last keyframe.** The property holds its current value. Changing that value stays a static edit until you add a new key.
- **Keep a pose.** Move the playhead to the pose you want. Right-click the property and choose **Remove all keyframes**. Rekala Studio removes the keyframes on that row and keeps the current value.

Check what’s selected before pressing `key:Delete`. Selecting the property name freezes its value. Selecting the layer name deletes the layer.

## Bring something back after it disappears

For a title that flashes twice, extend its bar until it covers both appearances.

1. At the first appearance, turn **Visible** on and click its diamond.
2. At the start of the gap, turn **Visible** off.
3. At the second appearance, select the row by name and turn **Visible** on again.

Play across both changes. If the title never returns, check that the playhead is still inside the title’s bar and any scene clip that contains it.

::links|animation|inspector|motion

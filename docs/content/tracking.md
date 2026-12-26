# Tracking and stabilization

**Motion tracking** follows a small area of a video and records its movement as editable X and Y keyframes. You can use the keyframes to move a layer or effect with the subject. **Stabilization** uses the same tracking data to reduce unwanted motion in the video itself.

## Attach a label to a moving detail

1. Put a video on the **2D canvas**. Add a text layer above it. Make sure both strips cover the part of the shot you want to track.
2. Move the playhead to the first clear frame. Position the label where you want it, including the distance you want to keep from the subject.
3. Right-click the video layer and choose **Track motion…**. In the Inspector, set **Duration** to the part of the clip you want to track.
4. Choose a detail that stays visible and keeps its shape. Set **Box size** just large enough to cover the detail. Click it in the viewer to start tracking.
5. Click the two time buttons in the Inspector to check the start and end of the track. If the box drifted, choose **Clear path** and pick a different detail.
6. Open the target menu and choose **Follow** with the name of your text layer. If the tracker lost the point or the layer already has animation, check the warning and tick **Apply these changes** to confirm. Choose **Apply as keyframes**.

The label keeps its starting distance from the point. Expand **Position X** and **Position Y** on the label to correct part of the path. Existing position animation in the range combines with the tracked motion.

::image|tracker-path|A square marks the selected detail in a video. The Inspector shows the tracked interval and the text layer that will follow it.|Check the first and last frames before you apply the motion. Choose Clear path to try another detail.

::alias|make-an-effect-follow-an-eye
## Track the center of an effect

Add an effect with a movable center to the video or to **Scene Output**. Open **Track motion…** on the video. After tracking, choose **Center** with the name of the effect in the target menu.

The tracker reads the source picture before effects. Choose a clear frame and click the detail you want the effect to follow. Review any point where the detail disappears. For example, when tracking an eye, check the frames just before and after each blink.

Applying the path replaces the effect’s center keys in the selected interval. If the effect uses **Follow color**, check the suggested change before applying. Clear any animation on that switch yourself if you want to hand control to the tracker.

## Steady a handheld shot

Choose a detail on a stationary object that stays in the frame. Click that detail to track it. When the analysis finishes, open the target menu.

| Choose | Use it for |
| --- | --- |
| **Smooth camera shake** | Reduce small jolts while keeping a slower pan. |
| **Lock point in place** | Keep the chosen detail at its starting position. |

Review all four edges after applying. Moving the picture can reveal the layer beneath it. Increase **Scale** just enough to cover any gaps.

## When to start a new track

The tracker follows one patch of pixels horizontally and vertically. It doesn’t identify faces, estimate rotation or change the size of your label. If a cut, an obstruction or a change in angle hides the detail, start a new pass when it becomes visible again. A few [manual keys](keyframes.html) can bridge a short gap.

::links|video|keyframes|effects

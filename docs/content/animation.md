# Keyframes and curves

A **keyframe** records a property’s value at a specific time. A **curve** controls how that value changes between two keyframes. You can animate properties such as position, color, camera angle and audio volume independently.

## A value can stay still or change over time

A property with no keyframes has a **static value**. Changing it affects the entire layer.

1. To start animating a property, move the playhead to the start of the change. Click the diamond beside the property to record its current value.
2. Move the playhead to a different time and change the value. Rekala Studio adds a keyframe at that time.
3. To adjust an existing keyframe, move the playhead to it and edit its value.

Each property has its own timeline row. For example, animating **Position X** moves a layer horizontally and leaves its height and size unchanged.

## How the picture moves between keys

New motion keys use **Linear**. The value changes at a steady rate between the two keys. To slow down at each end, select the first key, choose **Timeline → Keyframe easing**, pick **Smooth** and click **Apply**. A preset can supply its own curve. Switches such as **Visible** use **Hold**.

In this example, the ball starts on the left at tick 0 and reaches the right at tick 60. Drag the time slider to tick 15 and compare the three curves.

::curveDemo

| Interpolation | Between the two keys | Typical use |
| --- | --- | --- |
| **Linear** | The value changes at a constant rate. | A steady scroll |
| **Smooth** | It leaves the first value slowly and slows again near the second. | A title settling into place |
| **Hold** | It keeps the earlier value until it reaches the next key. | Switching an object on or off |
| **Cubic** | Slopes stored with imported keys control the shape of the curve. | Movement from an authored scene file |

The first and last values also matter outside the keyed interval. Before the first key, the property uses its first keyed value. After the last one, it keeps the last value.

## Give one movement its own curve

The curve on a keyframe controls the interval from that keyframe to the next one. Right-click the first diamond in the interval and choose **Easing…**. Select a preset or adjust the curve, then click **Apply**. Other intervals keep their own curves.

::image|easing-curve|The Animation curve window shows a curve with two handles, four numeric fields and a list of presets.|Time runs from left to right. The steeper the line, the faster the property changes.

Pick a preset for a starting point. With a Bézier curve, drag either handle or enter its X and Y values. X sets time and Y sets progress. Pulling the second handle above 100% lets the value go past its target and return. For a bounce with several changes of direction, try **Bounce** or **Spring**.

**Use track default** clears the custom curve on the selected interval. **Whole track** on the property menu replaces every interval curve on that property. Switches such as **Visible** change in a single step.

If you want to speed up a recording itself, use the video’s [speed curve](video.html#slow-down-only-the-middle-of-a-shot).

## Visibility, opacity and duration

A layer must be active at the playhead to appear. Its timeline strip defines that interval. Inside that interval, **Visible** can switch it on and off. On a camera, the switch is **Camera output**.

To hide a layer and bring it back, extend its strip through the last appearance. Set **Visible** to on, off and on again at the appropriate times. A keyframe after the strip ends has no effect.

Use **Opacity** to fade gradually. A visibility switch changes state in one step.

## Where do presets fit in?

A [motion preset](motion.html) creates editable keyframes. Select the layer, place the playhead where the movement should start and choose **Motion** in the Inspector’s **Transform** section. Expand the layer on the timeline to see the new keys.

For example, **Pop in** animates **Scale** and **Opacity**. Moving the last **Scale** key to the right slows the growth without changing the fade.

## Editing a group of keys

Drag a selection box around several keys on one property. Dragging the property value adds the same change to each key. Typing a number sets all selected keys to that number.

To keep a property at its current value, right-click it and choose **Remove all keyframes**. This removes the animation from that property alone.

::links|keyframes|beat|motion

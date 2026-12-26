# 3D and light controls

The Inspector shows the properties of the selected object in the 3D scene. Select a model to change its size or position. Select a light to adjust its intensity, color and direction or range. **Scene Output** controls the background and ambient light for the Scene.

## Position, rotation and size

Position uses meters along the X, Y and Z axes. Y is up. Rotation uses degrees. **Scale** changes all dimensions together. On a basic shape or imported model, the three **Size** controls let you stretch just one dimension. For example, to make a thin panel from a cube, set **Size X** to 2, **Size Y** to 1 and **Size Z** to 0.1.

::fields|cube|visible x y z rx ry rz scale sizeX sizeY sizeZ|ranges

A new cube is one meter on each side. Its center starts half a meter above the floor. Imported models can have a different origin, scale and proportions. See [Models and rigs](rigs.html) for controls that come from the model itself.

## Color, shadows and drawing order

::fields|cube|r g b castShadow renderLayer subject|ranges

- **Red**, **Green** and **Blue** set a basic shape’s color. The light and the [material](lighting.html) also affect what you see.
- **Cast shadows** lets the object block light from a directional light with shadows enabled.
- **Render layer** gives a group of objects priority in the camera image. A higher number draws in front. Objects with the same number use their distance from the camera. See [How layers combine](stack.html).
- **FX subject** marks the visible outline of an object for a camera effect. Choose **Subject** or **Background** under **Affect** on that effect. Put the effect before any distortion that moves the outline.

## Directional light

A directional light shines in the same direction throughout the Scene. **Rotation** changes the direction of the light. **Position** centers the area where the light can cast shadows.

::fields|directional|visible x y z rx ry rz intensity r g b

## Directional shadows

**Strength** starts at zero, which disables shadows. The first four active directional lights with shadows enabled can cast them onto Rekala Studio materials. Include both the object casting the shadow and the surface catching it in the shadow area.

::fields|directional|shadowStrength shadowSize shadowDepth shadowBlur shadowBias

| If you see… | Check |
|---|---|
| A shadow cut off at a straight edge | Center the light on the subject and increase **Area width**. It covers a square. **Area depth** extends half its value in each direction along the light. |
| A jagged shadow | Reduce the area to cover only the objects that need shadows. **Softness** spreads the edge across pixels in the 2048-pixel shadow map. |
| Dark speckles on a surface | Increase **Bias** slightly. |
| A gap between a foot and its shadow | Reduce **Bias**. |

## Point light

A point light shines in every direction. **Range** sets how far the light reaches. Use **Position** to move the light source. Changing its rotation has no visible effect until you choose **Spot** under **Type**.

::fields|point|visible x y z intensity radius r g b

## Spot light

A spotlight uses the same position, range, color and intensity as a point light. **Rotation** aims it. **Cone angle** sets the full width of the beam. **Soft edge** controls how much of the outer cone fades away.

::fields|point|beam rx ry rz coneAngle coneSoft

Use the [handles in the 3D view](lighting.html#aim-a-light-at-an-object) to aim the light.

## Scene Output

**Background opacity** controls whether empty areas of the scene let the parent picture through. Set it to 0 to use a nested scene as an overlay. An opaque picture inside the scene can still fill the frame. **Ambient light** controls how much illumination reaches surfaces outside the direct light.

::fields|output|backgroundAlpha r g b ambient

Effects on Scene Output apply to the combined picture. To put an effect only on the shot from a particular angle, [add it to that camera](effects.html#choose-what-changes).

::links|space|lighting|world

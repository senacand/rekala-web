# Lighting and materials

Lights control the direction, color and intensity of illumination in a Scene. A **material** determines how a surface looks and how it responds to light.

## Choosing a light

| Light | How it works |
| --- | --- |
| **Ambient light** on Scene Output | Provides a base level of light throughout the Scene, including areas outside direct light. |
| **Directional light** | Illuminates the Scene from one direction. Its rotation sets the direction of shadows. |
| **Point light** | Shines in all directions from a position, up to a specified range. |
| **Spot light** | Shines in a cone that widens with distance. |

Rotate a directional light to change which side of an object receives light. Moving it changes the center of the area used for shadows. For a point light, move the light itself and adjust **Range** to control how far it reaches.

::image|first-camera|A cube lit from one side with a darker right face.|The cube has one surface color. The faces look different because they point in different directions.

::alias|aim-a-light-at-a-performer
## Aim a light at an object

A spotlight has a direction. A point light shines in all directions, so aiming it converts it to a spotlight.

1. Add a **Spot light** or select an existing light in **3D scene**. Press `key:W` to move it.
2. Choose **Aim at…** and select the object. For a point light, choose **Spot at…** to change **Type** to **Spot** and aim it in one step.
3. Press `key:E` and drag the direction handle to refine the aim. On a point light, the first drag also converts it to a spotlight.
4. Press `key:R` to show the controls beside the light. **Range** sets how far the beam reaches. **Cone angle** adjusts its width. Increase **Soft edge** for a more gradual falloff at the edges.

::image|light-controls|A spotlight above a cube with a wireframe cone. Four sliders beside the light adjust Intensity, Range, Cone angle and Soft edge.|The outline helps you aim. Only the light on the cube appears in the camera picture.

Aiming sets the direction at the current time. To follow a moving object, add [keyframes](animation.html) on **Rotation X** and **Rotation Y**. Move the playhead to each change of direction and aim again.

## Shadows

A new directional light starts with shadow **Strength** at zero. Increase it to see a shadow on a material that receives shadows. The object blocking the light also needs **Cast shadows** enabled.

The editor calculates directional shadows within a limited area around the light. If a moving object loses its shadow, check whether it has left that area. [Area width and depth](world-controls.html#directional-shadows) control the size of the region.

## Materials and shaders

A **shader** is a small program that draws a surface or processes a picture. A material tells it which colors, textures and values to use. An **unlit** shader can draw its own colors regardless of the lights. Try a built-in cube beside the model if you need to check whether a light is reaching it.

Imported models can use their standard materials or a custom [Rekala Look](rekala-look.html). For a model that relies on a shader such as lilToon, the [Unity Creator SDK](unity.html) can package the material with the project’s textures.

On a [3D plane](placements.html), turn on **Receive light** to make the surface respond to the Scene’s lighting. Leave it off to preserve the image’s own brightness.

::alias|changing-the-time-of-day
## Animate the lighting

Animate the background and ambient light on **Scene Output**. Animate each light’s color, rotation and intensity on its own row. All cameras in the Scene see those changes.

A [color grade](grading.html) on one camera changes the colors in its picture after rendering. It leaves light direction and shadow positions unchanged.

::links|world-controls|world|rekala-look

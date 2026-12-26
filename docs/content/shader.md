# Rekala Look shader reference

A source `.rekalalook` file contains a JSON header and a WGSL function called `shade`. Rekala Studio reads the header to build the Inspector controls, checks the shader and supplies the code that calls it. The editor runs this function for each pixel.

To try an existing file, see [Apply a Rekala Look](looks.html). To write your first variation, see [Build a Rekala Look](build-look.html).

## File layout

Use UTF-8 and keep the file under 256 KiB. Include a single line beginning with `// rekala:` within the first ten lines. The JSON object must fit on that line.

The following effect blends each input pixel toward grayscale. The **Amount** control sets the strength. At `0` the colors stay the same. At `1` the result is grayscale.

~~~wgsl
// rekala: {"kind":"effect","parameters":[{"id":"amount","label":"Amount","min":0,"max":1,"default":0.5,"step":0.01}]}
fn shade(uv:vec2f)->vec4f {
    let c = source(uv);
    let rgb = straight(c);
    let y = dot(rgb,vec3f(0.2126,0.7152,0.0722));
    return rgba(mix(rgb,vec3f(y),param_amount()),c.a);
}
~~~

## Kinds and inputs

| Header `kind` | Editor label | Function input | Use |
| --- | --- | --- | --- |
| `2d` | 2D object | `uv:vec2f` | Draw the layer and supply its transparency. |
| `effect` | Effect | `uv:vec2f` | Sample the target with `source(uv)`. |
| `transition` | Transition | `uv:vec2f` | Blend `source(uv)` and `incoming(uv)` using `progress()`. |
| `world` | Sky | `uv:vec2f` | Use `ray(uv)` to draw the sky in the camera’s viewing direction. |
| `surface` | Material | `v:Surface` | Shade a mesh using its position, normal, UVs and material. |

All five kinds return `vec4f`. For a working template, choose **Scripts → New script → Rekala Look · WGSL**, then choose the type. The editor supplies all texture and buffer bindings.

## Inspector controls

Give each entry in `parameters` a unique, stable `id`. Use 1 to 64 ASCII letters, digits or underscores. A Look can declare up to 128 parameters. The shader reads their values through functions named `param_<id>()`.

| Field | Purpose |
| --- | --- |
| `label` | Name shown in the Inspector. You can change it without changing the ID. |
| `default` | Starting value when you add a new instance. |
| `min` and `max` | Lower and upper limits of a numeric control. |
| `step` | Increment for a numeric adjustment. |
| `unit` | Suffix shown beside a value, such as degrees. |
| `help` | A short explanation of how the control changes the picture. |

When you change an existing Look, preserve each ID and the type of value it accepts. A keyed control refers to its ID. Renaming the ID can disconnect its animation.

## Picture coordinates and color

Coordinates run from `(0, 0)` at the top left to `(1, 1)` at the bottom right. The target’s pixel dimensions are in `look.size.xy`.

| Helper | Return value |
| --- | --- |
| `seconds()` | Current time in seconds on the local timeline. |
| `source(uv)` | The input picture, or the outgoing picture in a transition. |
| `incoming(uv)` | The incoming picture in a transition. |
| `progress()` | Transition progress from `0` to `1`. |
| `subject(uv)` | The subject mask at that position when the target supplies one. |
| `straight(c)` | RGB values with the alpha multiplication removed. |
| `rgba(rgb, a)` | A color with RGB multiplied by its alpha, ready for output. |

`source` and `incoming` already contain premultiplied color. When adjusting brightness or contrast, use `straight` before the calculation and `rgba` when returning the result. If you only blend two premultiplied samples, you can return the blend directly.

## Surface textures and materials

Surface shaders can declare a `textures` array. Each input has an ID and a label. For example, an input with ID `fabric` becomes a texture picker in the Inspector, and the shader can read it through `sample_fabric(v)`.

Use `role` when a texture should inherit one of the model’s original maps. Standard roles include `baseColorTexture`, `normalTexture`, `metallicRoughnessTexture`, `emissiveTexture` and `occlusionTexture`. A tint such as `baseColorFactor` belongs in `parameters`. Keep its color separate from the texture.

The editor stores the chosen shader, values and texture references in a [material asset](rekala-look.html#what-is-the-difference-between-a-look-and-a-material). A model can override those settings for a single slot. Changing a shared asset affects each slot that uses it.

## Complete effect source

This is the same WGSL file as the downloadable Newsprint example. The `frequency` control sets the number of rows across the height of the picture.

::source|Newsprint.rekalalook|wgsl

## Unity material files

A [Unity export](unity.html) may contain a binary `.rekalalook` alongside the GLB. It stores material settings and textures. The file layout here applies to WGSL source files. To change a material exported from Unity, adjust it there and export the model again.

::links|rekala-look|build-look|unity

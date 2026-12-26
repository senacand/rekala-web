# Python script interface

A Rekala Studio Python file describes its controls in a header and supplies one function to draw an object, apply an effect or blend two pictures. The editor calls that function with the values at the requested time.

Use **Scripts → New script** to start from a working template. The Windows app includes Python, Pillow and NumPy. Read a script before enabling it. Python code runs on your computer and can change files. [Script approval](scripts.html#review-code-before-running-it) explains what to check when you open a project.

## File header

Put `# rekala: ` at the start of a line within the first ten lines of the file. Follow the space with a single line of JSON. Keep the whole file within 2 MB.

~~~python
# rekala: {"kind":"2d","description":"A row of cue lights.","parameters":[{"id":"lit","label":"Lights on","kind":"integer","min":0,"max":8,"default":3}]}
~~~

The outer `kind` selects the function the editor calls. The `kind` inside each parameter selects its control in the Inspector.

| Header field | Purpose |
|---|---|
| `kind` | `2d` for a drawing, `3d` for a mesh, `effect` for one picture or `transition` for two. |
| `description` | A short explanation of what the script does. |
| `parameters` | An array of controls. Each copy of the script in the edit has its own values. |
| `timeDependent` | For a 2D or 3D object, use `false` only when the same parameter values always give the same result. Omit this field on effects and transitions. |

## Inspector parameters

Give each parameter a unique `id` of 1 to 32 characters. Start with an English letter. After that, letters, digits and underscores are allowed. Use `label` for the words people see. For example, `params["lit"]` reads the **Lights on** control above.

| Kind | Additional fields |
|---|---|
| `number`, `integer`, `angle` | Set `min`, `max`, `default` and an optional positive `step`. Choose a default inside the range. |
| `toggle` | Use 0 for off and 1 for on. |
| `choice` | List 2 to 64 names in `options`. The first option has index 0. |
| `text` | Supply a single-line string of up to 512 characters as the default. |

An object or effect can have up to 64 parameters. A transition accepts up to six numeric controls, including switches. Use `unit` for a short suffix of up to 16 characters and `help` for a description of up to 350 characters.

## Add a control to the 3D view

In a 3D object’s header, give a numeric parameter a `handle` to make it editable beside the object. For example, the ring template includes a radius control.

```json
{"id":"radius","label":"Radius","handle":"radius","min":0.1,"max":2,"default":0.43}
```

Select the object in **3D scene** and press `key:T`. The handle and the Inspector change the same value. You can still lock it, animate it or undo a drag. Choose `slider` for a value such as strength, `radius` for a distance from the center, or `x`, `y` or `z` for an axis. A 3D object can expose up to 12 handles.

## 2D object

`draw(width, height, time, params)` returns a Pillow image in RGBA mode at the requested pixel dimensions. The alpha channel controls which parts let the picture underneath show through. Draw in the image’s own coordinates. Rekala Studio places the resulting layer on the canvas.

::source|Pips.py|python

[Try this object in the editor](scripts.html#try-eight-cue-lights) to see how changes to `lit` affect the drawing.

## 3D object

`mesh(time, params)` returns a dictionary. Each vertex is a point in the object’s local coordinates. Each triangle is a group of three zero-based vertex indices. Here’s a single triangle.

~~~python
# rekala: {"kind":"3d","timeDependent":false}
def mesh(time, params):
    return {
        "vertices": [(-0.5, 0, 0), (0, 1, 0), (0.5, 0, 0)],
        "triangles": [(0, 1, 2)]
    }
~~~

Use the object’s own position, rotation and scale to put the mesh in the set. If the vertices also move with time, remove `"timeDependent":false` or set it to `true`.

## Picture effect

`effect(image, seconds, controls)` receives the current picture and local time in seconds. Return a Pillow image with the same dimensions. Keep the alpha channel when the layer needs transparent edges. For a pixel effect that needs to run on the graphics card, see [Rekala Look](rekala-look.html).

## Transition

`transition(outgoing, incoming, progress, controls)` receives pictures of the same size. The timeline has already applied the easing curve to `progress`. At 0 return the outgoing picture. At 1 return the incoming picture. Here’s a straight blend.

~~~python
# rekala: {"kind":"transition","description":"Blend the two pictures."}
from PIL import Image

def transition(outgoing, incoming, progress, controls):
    return Image.blend(outgoing, incoming, progress)
~~~

## Scrubbing and reloads

The editor can request the same moment twice or jump straight to the middle. Compute the result from the supplied time, inputs and controls. A counter that advances on every call will drift as you scrub.

Edit the project copy in `Assets/Scripts`, save it, and click **Reload** in **Scripts**. Review the new file before enabling it. Changing the file affects every copy that uses it. Keep existing parameter IDs when renaming their labels so each layer can still find its animation.

::links|scripts|extensions|shader

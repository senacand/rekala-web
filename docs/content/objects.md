# Layer types

A **layer** is a row in the timeline. It can hold a picture, play a sound or control something in the 3D scene. The table below shows which kind of layer to use and where to edit it.

## Pictures on the canvas

Use **Add → 2D layer** for text and shapes. Drag a file from **Assets** or a scene from **Scenes** onto the timeline to place a copy in the edit.

| Layer | What it contributes | Typical use |
|---|---|---|
| Text | Editable words with a font, alignment and optional backing | [Song lyrics](canvas.html#time-text-layers-separately), a title or a caption |
| Solid | A rectangle with adjustable color, corners and opacity | A background, a line or a speech bubble |
| Ellipse | A filled oval or a ring | A sun, a dot or an outline |
| Image | An imported still, including transparent areas | A character drawing, a logo or a photo |
| Video | A moving picture with a selectable section of the original file | [Footage or a rendered shot](video.html) |
| Scene clip | The combined result of another scene | A [reusable animation](scenes.html) or a short version of a longer edit |
| Camera | A view of this scene’s 3D objects | The main shot or a second angle |
| Camera Feed | Another placement of one camera’s picture | An inset or a close crop of an existing shot |

The higher picture covers the lower one wherever the two overlap. A drawing on the canvas stays in place while the camera moves. To attach an image to a surface in the 3D environment, [place it in 3D](placements.html).

## Objects in the 3D scene

Use **Add → 3D object** for basic shapes and lights. To use your own model, import it into **Assets** and place it in the scene. All cameras in a Scene see the same 3D objects and lights from their own viewpoints.

| Object | What you can change |
|---|---|
| Cube, sphere, cylinder, plane, floor | Position, rotation, size, color and shadows |
| Imported model | Its placement and materials. A rigged model can also have [bones and blendshapes](rigs.html). |
| [Set](sets.html) | Placement, size, rotation and loop offset of a shared 3D environment. Edit the Set to change its contents everywhere. |
| Directional light | Direction, color and strength of sunlight or another distant light, including its shadows |
| Point light | Position, radius, color and strength of a local light, such as a lamp |
| Spot light | Position, aim, intensity, range, cone angle and edge softness |
| Camera | The lens and viewing angle in 3D, and the picture’s position and size on the canvas |

A light changes the surfaces it illuminates. The light symbol you see while editing stays out of the video. A camera also has an editor symbol. Select it to edit the [shot and its output](camera-controls.html).

## Sound

An audio clip plays a recording. A video can play an embedded stream. A scene clip can play all the sounds mixed inside that scene. [Detach audio](sound.html#separate-picture-and-sound) when you want to move or cut the sound separately.

## Other rows and controls

- **Scene Output** controls the background, ambient light and effects on the finished frame. Each scene has its own output.
- A **folder** keeps related rows together. Moving an object into a folder leaves its coordinates alone.
- A **property row** shows keyframes for one setting on the object above it. Click the disclosure arrow beside an object to find its properties.
- An **effect** belongs to a layer, camera or Scene Output. Select its owner to edit it. A **transition** belongs at an edge or a join.
- A **scripted object** gets its drawing and extra controls from a script. The timeline still controls when the object appears.

::links|layers|stack|extensions

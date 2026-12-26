# Project and scene settings

A project has a default picture size and frame rate. Each scene can use its own shape. When you export, you choose which scene to render and how many pixels and frames to write to the file.

## Which setting changes what?

| Setting | Where to find it | What changes |
|---|---|---|
| Project format | **File → Project settings** | The default size and rate for the project, including every scene that matches it. |
| Scene canvas | **Canvas** in the scene Inspector, or **Canvas shape** in the scene menu | The frame you compose inside. Every linked copy of that scene uses the same frame. |
| Placement | Select a scene clip in its parent | The size, position and timing of that copy in the longer edit. |
| Export format | **Export video** | The file you’re about to make. You can make a smaller copy here without changing the project. |
| Preview quality | Below the viewer | The amount of detail you see while editing. |

## Project dimensions

Choose a shape and size or enter **Width** and **Height** in pixels. Select **Apply format**. Each dimension must be an even number from 64 to 4096. A new project defaults to 3840 × 2160 at 60 fps.

**Aspect ratio** describes the shape of the picture. Both 1920 × 1080 and 3840 × 2160 have a 16:9 ratio. The second file has twice as many pixels along each edge.

The size presets use the shorter edge. For example, 1080 gives a landscape frame a height of 1080 pixels and a vertical frame a width of 1080 pixels. Try changing the shape below.

::sizing

Rekala Studio rounds both dimensions to even numbers. If the long edge would exceed 4096, the editor reduces both dimensions to keep the chosen shape. Check the width and height before exporting a very wide frame.

## Scene canvas

**Match project** follows later changes to the project. A fixed shape or **Custom size** keeps the scene’s own framing. The fixed shapes use a 1080-pixel short edge inside the editor. A parent can still scale or crop each placement.

When you export a scene with **Match project** for the resolution, Rekala Studio uses the scene’s shape and the project’s short edge. In a 3840 × 2160 project, a 9:16 scene exports at 2160 × 3840. Choosing 1080p in the export window gives you 1080 × 1920.

To make a short from a finished landscape video, [create a vertical scene and place the original inside it](short.html). Changing the original scene’s shape would reframe every linked copy.

## Frame rates

| Choices in frames per second | Exact rate |
|---|---|
| 12, 15, 24, 25, 30, 48, 50, 60 | The number shown |
| 23.976 | 24000 / 1001 |
| 29.97 | 30000 / 1001 |
| 59.94 | 60000 / 1001 |

The editor keeps time in [60 ticks per second](timing.html#reading-the-clock) at every frame rate. A change from 60 to 30 fps leaves a two-second move two seconds long. You’ll see 60 frames of the move in the new file instead of 120.

::links|preferences|export|short

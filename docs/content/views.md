# 2D canvas and 3D scene

The **2D canvas** shows how layers fit together in the finished video. The **3D scene** shows the positions of objects, lights and cameras. Switching views keeps the same Scene and playhead time.

## One moment, three views

The example below shows the same frame in three views. Select a tab to compare them.

::views

In **3D scene**, you can see the camera itself. In this example, the camera on the left points at the ball and the steps. The small monitor in the corner shows what the camera sees.

On the **2D canvas**, you see the camera’s picture with the title layered over it. The small squares around the title are handles for resizing it.

In **Preview**, the handles disappear so you can see the finished frame. Press `key:Tab` in Rekala Studio to switch between editing and previewing.

## Which view do I use?

| What you want to do | Where to work | How it works |
| --- | --- | --- |
| Position an overlay | **2D canvas** | The overlay stays in place as the camera moves. |
| Change how much of the 3D environment appears in a shot | **3D scene** | Move the camera or adjust its field of view. |
| Move or resize a camera’s picture | **2D canvas** | The output rectangle changes. The lens stays the same. |
| Position an image in 3D space | **3D scene** | A [3D plane](placements.html) can appear behind other objects. |
| Check what a viewer will see | **Preview** | The handles disappear. The picture stays the same. |

## Choose a canvas guide

On **2D canvas**, click **Guides** to show or hide the overlay. Click the arrow beside it to choose a different one. Rekala Studio remembers which guide you chose the next time you turn it on. Guides don’t appear in the export.

| Guide | What to look for |
|---|---|
| Safe margins | A center mark and two rectangles 5% and 10% in from each edge. |
| Action safe | A single rectangle 5% in from each edge. Keep important movement inside it. |
| Rule of thirds | Two horizontal and two vertical lines divide the frame into thirds. Use the intersections to position a subject. |
| Center lines | Horizontal and vertical lines mark the middle of the frame. |
| Golden ratio | Lines mark about 38% and 62% of the frame in each direction. |
| Grid | Eight rows and eight columns help you line up several layers. |
| Square, Portrait 4:5, Vertical 9:16 or Cinema 2.39:1 | The shaded area shows which parts of the frame a centered crop would remove. |
| TikTok, Instagram Reels or YouTube Shorts | Check where a vertical video may sit behind the description and buttons. |
| All platforms | Leave extra room for captions and controls when one edit will go to several services. |

The social guides estimate the areas that an app may cover. On a wider canvas, the tall frame shows a vertical crop. To make a vertical video, [change the scene’s shape](short.html) as well.

You can also [ask an AI assistant to check a title against a guide](review.html#check-a-title-against-a-guide). The assistant can see the guide in its preview while you keep the canvas clear.

## Why does one view look empty?

**I can see a title in the canvas, but the 3D scene is empty.** That’s expected for a scene made entirely from video, images and text. Canvas layers don’t occupy a spot in the 3D world. You can edit and export this scene without adding a camera.

To see the graphics as a reference while arranging a 3D shot, turn on **View → Show 2D plane**. To give a graphic a position in the world, such as a poster on a wall, use a [3D plane](placements.html).

**I can see a model in 3D, but the canvas is empty.** The canvas needs a camera to show the model. Check that a camera points at the model, **Camera output** is on, and both the model and camera are active at the playhead. A full-frame video above the camera can also cover the shot.

## Does looking around move the camera?

You have your own viewpoint in **3D scene**. Hold the right mouse button and use `key:W` `key:A` `key:S` `key:D` to move around. Double-click a layer name to frame that object. Neither action changes the video.

To change the shot, select the camera and adjust its **3D Camera** settings. Use **2D Output** to move the finished shot on the canvas. Both sets of settings belong to that camera, and you can edit them from either view.

::links|stack|camera-controls|world

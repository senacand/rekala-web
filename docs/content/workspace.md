# Workspace

The Rekala Studio workspace has four main panels. Use the library to find media, the timeline to arrange layers, the viewer to see the result and the Inspector to change the selection’s settings.

## The four panels

Select a panel name to highlight it in the example workspace below.

::tour

The **library** lists the files and Scenes available to the project. The **timeline** shows which layers the current Scene uses and when each one appears.

The **viewer** shows the frame at the playhead. The **Inspector** shows the selected layer’s properties at that time. The diamond beside a property lets you [animate its value](animation.html).

## Choose a view

Use the buttons above the picture to switch views. See [the same shot in all three views](views.html) for a comparison.

- **2D canvas** shows the picture you’ll export, including the camera view, titles and effects. Drag a layer to reposition it in the frame.
- **3D scene** lets you position objects, lights and cameras. Double-click a 3D object’s row in the timeline to bring it into view. Moving your viewpoint leaves the shot unchanged.
- **Preview** hides the editing handles so you can watch the result. Press `key:Tab` to switch in and out of Preview.

::image|world|The 3D view shows a camera in front of a flight of steps.|In 3D scene you can see the camera itself. Select the camera and change its settings to change what the audience sees.

## Layers and selection

A **layer** is one part of the scene that you can edit separately. Each layer has its own timeline row.

Click a row name to select the layer. If the list is long, move your pointer over the timeline and press `key:Ctrl` + `key:F`. Enter part of the name and click **Apply**. Click **×** beside the search term to see the full list again.

You can also click directly in the picture. If several things overlap, click the same spot again to [select the one underneath](layers.html#reach-an-object-underneath).

## Library tabs

Use the tabs on the left to browse the project. For a taller list of the layers already on your timeline, choose **View → Object tree** or press `key:Ctrl` + `key:Space`.

| I want to… | Open |
| --- | --- |
| Import a video or find a photo I’ve already imported | **Assets** |
| Open another timeline or use it as a clip in this one | **Scenes** |
| Create or reuse a 3D environment | [Sets](sets.html) |
| Browse titles and text styles | **Text** |
| Add a blur, a transition or an audio fade | **Effects** |
| Find an imported Rekala Look or review a Python script | **Scripts** |

## Panel sizes

Drag the divider next to a panel to resize it. To read a long layer name, drag the divider between the names and the time ruler, or hover over the name.

Press `key:Ctrl` + `key:1` to hide or restore the left panel and `key:Ctrl` + `key:2` for the Inspector. Press `key:Shift` + `key:Space` to enlarge the viewer. Press it again to return to your layout.

## Commands and menus

Menus use the available window height. If a menu is too tall to fit, its scrollbar and arrows show where more commands are available. Scroll the list or type in the search box to narrow it down.

Press `key:Ctrl` + `key:Shift` + `key:P` and type a word such as `split`. To see the [keyboard shortcuts](shortcuts.html), press `key:F1`.

For actions that apply to a specific clip, right-click that clip. Right-click an empty part of the timeline to add something there.

## Start with an empty scene

In a new project, the library and timeline start empty. Choose **Add → New scene** and set a duration.

For example, choose **Add → 2D layer → Text** to add a title. The new layer appears on the canvas and timeline. You can edit its text in the Inspector.

[Starting with footage](media.html) also creates a scene. You can add other layers to it at any time.

::links|views|projects|shortcuts

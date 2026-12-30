# Menu commands

Press `key:Ctrl` + `key:Shift` + `key:P` and type a command or scene name. The menus change with the project, the view and your selection. For instance, **Open scene** appears when you select a scene clip, and **Show guides** appears on the 2D canvas.

## Find a scene by name

Type the Scene’s name. If the Scene appears more than once, choose the parent and time to open a particular placement with the parent’s audio. Choose **Open on its own** to open the full Scene with only its own sound.

Press `key:↑` or `key:↓` to highlight a result and `key:Enter` to open it. In the menu bar, use `key:←` and `key:→` to switch headings while the search field is empty. Press `key:Enter` to open a submenu. `key:Esc` goes back one level. For example, closing **Resolution** takes you back to **Export video** with your choices intact.

## File

| Command | What it does |
|---|---|
| **New project** · **Open project** · **Save** | Create a [project folder](projects.html), open an existing project or write your changes to disk. |
| **Close project** | Return to the start screen. If there are unsaved changes, you can save them, discard them or cancel. |
| **Import media** | Add footage, sounds, images, fonts or models to the project’s asset library. See [supported formats](files.html). |
| **Media issues** | [Locate missing files and review replacements](projects.html#missing-or-changed-files). |
| **Collect linked videos** | [Copy external videos](files.html#move-a-project-to-another-computer) into the project before moving it. |
| **Import scenes** | Bring in editable scenes from a [`.rekalascene` file](scene-format.html). |
| **Import package…** | Bring [Scenes, Sets and media](packages.html) into this project. |
| **Export package…** | Collect selected items and their dependencies for another project. |
| **Import subtitles** | Turn an SRT file into [timed text layers](canvas.html). Open a scene first. |
| **Add audio** · **Audio transitions** | Place sound at the playhead or choose a [fade or crossfade](sound.html). |
| **Project settings** | Set the project’s [picture size and frame rate](project-options.html). You can also open these settings from the project name at the top of the window. |
| **Review Python scripts** | Inspect the project’s Python code and decide whether to allow it for this session. Appears in projects that contain Python. |
| **Show project folder** | Open the folder in Windows File Explorer. |
| **Preferences** | Change [settings for this computer](preferences.html), including how you drag numbers and how the editor uses the GPU. |
| **Save frame as PNG** | Save the frame at the playhead at full resolution. |
| **Export video** | Choose the [scene, time range and output settings](export.html). During a render this command changes to **Cancel render**. |

## Edit

What you’ve selected determines what **Delete** and **Duplicate** do. Check the wording in this menu if you’re unsure which selection is active.

| Command | What it does |
|---|---|
| **Undo** · **Redo** | Step back through your edits or reapply an edit you undid. |
| **Copy keys** · **Cut keys** | Put the selected [keyframes](animation.html) on the clipboard, preserving the time between them. Cut also removes the originals. |
| **Paste keys** · **Duplicate keys** | Paste starts at the playhead. Duplicate places a copy after the selected keys. |
| **Copy** · **Cut** | Put selected objects on the project clipboard. Cut also removes them from the current scene. |
| **Paste objects** · **Paste at original time** | [Copy layers to another scene](layers.html#copy-layers-to-another-scene). Choose whether timed clips start at the playhead or keep their original times. |
| **Rename** · **Duplicate** | Change a layer’s name or make a copy of it. |
| **Selection actions** | Open the selected layer’s context menu. Press `key:Shift` + `key:F10` for the same menu. |
| **Delete keys** · **Remove all keyframes** · **Delete selection** | Delete the selected keys, remove a property’s keys while keeping its current value, or delete selected objects. |
| **Group in folder** | Organize [layers](layers.html) without changing their order. |
| **Find in timeline** · **Find media** | Search the current timeline for an object or property, or search the project’s asset library. |
| **Find scenes and commands** | Open a scene or run a command by name. |

## Add

**New scene** opens an empty timeline. To place another scene inside the one you’re editing, drag it from [Scenes](scenes.html) onto the timeline.

With a scene open, choose **2D layer** for titles and graphics or **3D object** for cameras, lights and objects in the world. **All objects** (`key:Shift` + `key:A`) searches both lists and the project’s assets. See [Layer types](objects.html) for the differences.

## Timeline

| Command | What it does |
|---|---|
| **Open scene** · **Back to parent** | Enter a selected [nested scene](scenes.html) or return to the timeline that contains it. |
| **Scissors** | Click a clip where you want to [cut it](timeline.html). Press `key:V` to return to selection. |
| **Split layer** · **Split selection** | Cut the selected layers that cross the playhead. |
| **Trim selected starts** · **Trim selected ends** | Keep the current picture and everything after it or before it. |
| **Split all clips at playhead** | Cut every unlocked picture and audio clip at that time, even on unselected rows. |
| **Close gaps between clips** | Move non-overlapping video and scene clips together in time order. Check the [soundtrack timing](timeline.html#close-a-gap-or-keep-the-timing) afterwards. |
| **Scene settings** | Inspect the [current scene’s settings](project-options.html), including its frame size. |
| **Pre-render from playhead** | On the canvas or in Preview, [cache frames](playback.html) up to the Out point or the end of the scene. Choose **Stop pre-render** to interrupt it. |
| **Go to time** · **Loop playback** | Jump to a time or frame, or repeat the playback range. |
| **Snapping** | Make clips snap to nearby points as you drag. Hold `key:Alt` to bypass snapping for one drag. |
| **Mark in** · **Mark out** · **Clear in and out** | Set the start and end of a [range](timing.html) or restore the full duration. |
| **Pin frame** · **Review pins** | Mark the playhead position or revisit [review pins](pins.html) in the current timeline. The list becomes available when you have a pin. |
| **Beat markers…** | [Set a tempo, detect hits](beat.html#mark-a-verse-or-chorus) or mark one beat by hand. |
| **Modified properties** | Include controls you changed without setting a keyframe. |
| **Animated properties** | Show just the properties with keys. Select this command again to see the other properties. |
| **Fit timeline** · **Timeline settings** | Show the full duration or change [wheel and playback scrolling](timeline.html#navigate-the-timeline). |

## View

**View from camera** moves your viewpoint in the editor. **Align camera to view** changes the shot in your video. If you only want to see where a camera is pointing, choose **View from camera**.

| Command | What it does |
|---|---|
| **3D scene** · **2D canvas** · **Clean preview** | Switch between [editing the world, arranging the picture and watching the result](views.html). |
| **Preview quality** | Change the [preview resolution](playback.html). The export keeps its own resolution. |
| **Live preview** · **Reload preview** | Turn live rendering on or off, or refresh the media, effects and project scripts used to draw the picture. Availability depends on the project. |
| **Reset view** · **Show 2D plane** | Return to the initial 3D viewpoint or display the canvas layers as a reference in 3D. |
| **Fit canvas** · **Show guides** | Reset the zoom and pan or toggle the [last canvas guide](views.html#choose-a-canvas-guide). |
| **Maximize viewer** · **Restore panels** | Give the picture more space or return to the previous layout. Press `key:Shift` + `key:Space` to switch. |
| **Library** · **Inspector** · **Reset workspace layout** | Hide or show either panel or restore the [default layout](workspace.html), including the timeline height. |
| **Preview volume** | Adjust what you hear in the editor. Exported audio keeps the levels you set on the timeline. |
| **Dark theme** · **Light theme** | Change the editor’s appearance on this computer. |

## Help

| Command | When to use it |
|---|---|
| **Last error** | Reopen the most recent error message after dismissing it. |
| **Documentation** | Open the [Rekala Studio documentation](https://www.rekala.app/docs/) in your browser. |
| **Add Daybreak example** | Add the [six-second example](start.html) to an empty project before creating any scenes. |
| **Find scenes and commands** · **Keyboard shortcuts** | Find a scene or action by name or press `key:F1` to look up a [shortcut](shortcuts.html). |
| **Connect MCP** · **MCP settings** | Connect an [AI assistant](collaboration.html) or manage the existing connection. |
| **About Rekala Studio** | View the app version, credits and third-party notices. |

::links|shortcuts|preferences|fixes

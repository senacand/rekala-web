# Projects and assets

The project folder holds your edit, settings and any files you’ve copied into it. Videos can stay in their original folders. Before you move the project or make a backup, [collect the linked videos](files.html#move-a-project-to-another-computer).

## Project, scene or asset?

| Term | Meaning |
| --- | --- |
| Project | Everything you open and save together, including Scenes, assets and project settings |
| [Scene](scenes.html) | A timeline where you compose a shot or a video using footage, graphics, sound or 3D cameras |
| [Set](sets.html) | A 3D environment you can reuse in several Scenes |
| Asset | A file in the project library, such as a recording or a model |
| [Layer](layers.html) | An object you can select and edit on a timeline |
| [Clip](timeline.html) | One use of a source on a timeline, with a start time and duration |

Several layers can use the same asset. Each layer has its own position and crop. Editing those settings leaves the source file unchanged.

## A new project

1. Choose **File → New project** and enter a project name.
2. Keep the suggested **Location** or choose **Browse…** to pick a parent folder. You can also paste a path.
3. Check **Project folder**. Rekala Studio adds the project name to the location you chose.
4. Click **Create project**. Rekala Studio remembers your location for next time.

The first location is **Documents → Rekala Studio Projects**. If the project folder already exists, you can use it when it’s empty. If it contains files, change the name or location. To keep working on an existing project, choose **File → Open project**.

## Open a project

Choose **File → Open project** and select the project folder itself. You can also use **Recent** on the welcome screen.

If Rekala Studio finds more than one project in the same folder, it lists them by name. Pick the one you want. Press `key:Esc` to go back without opening either one.

## Start editing

A new project starts with an empty timeline. You can begin in several ways.

- **From video.** Import footage in **Assets**, select it and choose **Start with video**. Rekala Studio creates a scene with that clip.
- **From an empty scene.** Choose **Add → New scene**. Give it a name and duration. Use this route for an animation or a scene you want to build around audio.
- **From a scene file.** Choose **File → Import scenes** and select a `.rekalascene` file. This adds editable layers to the project.

The [project format](project-options.html) sets the default picture size and export frame rate. You can make a vertical scene in a widescreen project.

## Importing a file and using it

Choose **Assets → Import** to add a file to the library. To use it in a Scene, double-click it or drag it onto the timeline. A single asset can appear in several clips. Each clip has its own timing and effects.

### Where videos are stored

By default, Rekala Studio **links** a video. You can start editing without waiting for a second copy. Keep the original in place and the drive connected while you work.

| What you want | What to do |
| --- | --- |
| Keep using the originals | Leave **File → Preferences → New video imports** set to **Link original**. |
| Keep a copy of each new video | Choose **Copy to project** in the same setting. Existing assets keep their current locations. |
| Copy a video you already linked | Select the video in **Assets** and choose **Collect** in the Inspector. |
| Move the whole project | Choose **File → Collect linked videos**, wait for it to finish and save. Then copy the entire project folder. |

A video already inside the project folder moves with it. External links depend on the local user account and project location. Images, audio files, models and Python scripts imported through **Assets** use project copies.

### Missing or changed files

When you open a project, **Media issues** lists files that Rekala Studio can’t find or that have changed on disk. You can choose **Keep editing**. The amber count at the top of the window brings you back to the list. You can also open it from **File → Media issues**. If a file goes missing while you work, the count updates without interrupting your edit.

1. Reconnect any missing drives. Search by name or path to tell files with the same name apart. Hover over a shortened path to see it in full.
2. If you moved several files together, choose **Find in folder**. Select the folder that contains the originals. Rekala Studio checks files directly in that folder and leaves uncertain matches on the list.
3. Click **Locate** beside an unresolved file to pick the original or a replacement. Choose **Review** for a video that changed at its current path.
4. Check the file details and how many clips will change. Choose **Use replacement** or **Cancel**. Continue with the rest of the list, then save the project.

### Replace a file across the project

Right-click an asset in the library and choose **Relink or replace video** or **Relink or replace file**. Select another file of the same type. Replacing an asset keeps the timing, effects and keyframes of every clip that uses it.

Check the end of each clip after a replacement. A shorter video holds on its last frame. If a clip uses an audio track the new video lacks, that clip goes silent. **Undo** can restore a reference to the previous file. It can’t recover an original you overwrote on disk.

For a changed Python file, **Reload** reads its controls. [Review the code](scripts.html) before you let it run.

The **Scenes** tab lists the project’s Scenes. **Sets** lists reusable 3D environments. The **Scripts** tab holds imported Python files and Rekala Looks. For other media, start in **Assets**.

## Organize the library

**Scenes** and **Assets** each have their own folders. Moving items between library folders leaves the files on disk and their timing in your edit unchanged.

1. Open **Scenes** or **Assets**. Select the items you want together. Hold `key:Ctrl` to pick individual items or `key:Shift` to select a range.
2. Click the folder with a plus sign. Type a name and confirm.
3. Drag another item onto the folder to move it inside. To see all possible destinations, use **… → Move to…** on the item. To move an item back to the top level, drag it to the bar that appears above the list.

Use the folder’s **…** menu to make a subfolder or rename the folder. **Remove folder** moves its contents up one level.

## Preview an asset

As you scroll through **Assets**, Rekala Studio makes small previews for visible items and keeps a copy for next time. A large model may show an icon until you select it and choose **Generate thumbnail**. You can use the asset while it still has an icon.

## Removing a layer or a file

Select a layer name on the timeline and press `key:Delete` to remove that use of the asset. You can still place it again from the library.

The library’s **Remove** button becomes available when the asset has no remaining uses. Removing its library entry leaves the file on disk. A use in a different scene can keep the button unavailable.

## Saving and recovering edits

Use `key:Ctrl` + `key:S` to save. If you undo your way back to the saved content, Rekala Studio clears the unsaved indicator. Saving a project preserves editable layers. [Export](export.html) creates a video or a still image you can share.

**File → Close project** returns you to the start screen. If you have unsaved changes, choose **Save**, **Don't save** or **Cancel**.

Closing the window or pressing `key:Alt` + `key:F4` on Windows exits Rekala Studio. Here the save button reads **Save and close**. If you cancel or the save fails, the project stays open.

Rekala Studio keeps a recovery copy while you have unsaved changes. If you see **Recovered unsaved edits** when you reopen the project, check the last changes and save to keep them. An interrupted session may have ended before the latest edit reached disk.

To find the folder, choose **File → Show project folder**. [Moving a project](files.html#move-a-project-to-another-computer) explains what to copy.

::links|scenes|files|media

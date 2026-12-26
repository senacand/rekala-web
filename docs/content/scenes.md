# Scenes and nested scenes

A **Scene** is where you compose a shot or an entire video. It has its own timeline, 2D canvas and 3D space. You can edit footage and sound, add graphics or use cameras to film 3D objects.

You can make the entire video in the first Scene, usually called **Main scene**. To reuse part of an edit or work on it separately, place one Scene inside another. This is called **nesting**.

## Source Scenes and clips

The Scene you place is the **source**. The Scene that contains it is the **parent**. Each placement appears as a **clip** on the parent timeline.

- Edit the source to change the contents of every clip that uses it.
- Move, resize, crop, trim or adjust the volume of a clip in the parent to change just that clip.

For example, the diagram below shows two clips of the same title Scene. The second starts later and appears at half size. Editing the text in the source updates both clips.

::relation

::alias|choose-a-folder-or-a-scene
## How nested Scenes combine

The parent receives the nested Scene’s picture and audio mix. Where two clips overlap, the higher layer appears in front. You’ll hear both clips unless you [mute one](sound.html).

Each Scene has its own 3D space. Objects in different Scenes can’t cast shadows on one another. To reuse a 3D environment that shares the Scene’s lighting and camera, add a [Set](sets.html#set-or-scene).

## Make a Scene from a selection

1. On the timeline, [select the layers](layers.html#move-several-layers) you want to edit together.
2. Right-click the selection and choose **Create scene from selection**. Enter a name and confirm.
3. Check the result in **2D canvas**. The selected layers now share one clip. Any unselected layer that used to appear between them now appears above or below the entire clip.
4. Double-click the new clip to edit its layers. Press `key:Esc` to return to the parent timeline.

> For a 3D shot, include the camera, lights and objects it needs in the selection. Keep objects that cast shadows on each other in the same Scene.

::alias|use-the-same-title-twice
## Reuse a Scene or make an independent copy

Drag a Scene from the **Scenes** tab onto the timeline to use it again. All clips that use that source stay linked.

To edit the contents of one clip separately, right-click it and choose **Make independent**. This command appears when more than one clip uses the source. It creates a separate Scene for that clip. Any Scenes nested inside the copy still link to their original sources.

## Open the source or the edit

**To hear audio from the parent**, double-click the clip on the parent timeline. Rekala Studio opens the source at the corresponding point in time. If the playhead is outside the clip, the source opens at the start of the part you used. Press `key:Esc` to return.

**To see the full source and hear only its audio**, right-click the clip and choose **Open on its own**. You can see parts you trimmed off in the parent.

You can also open a Scene from the **Scenes** tab. If it appears several times, choose the parent name and time to open a particular placement.

## Change the length

Drag a clip’s edge on the parent timeline to trim or extend that clip. If you need more time than the source contains, open the source on its own.

1. Open the menu beside the Scene name above the timeline.
2. Choose **Scene duration**. Enter the duration in seconds or [ticks](timing.html#reading-the-clock). For example, `3` and `180f` both mean three seconds. Setting a fixed duration turns off **Auto duration**.
3. Return to the parent and drag the end of the clip to include the extra time. Existing trims stay in place.

## Fit the duration to the edit

Open **Scene duration** and choose **Fit to content**. The dialog shows the proposed length and which item determines it. Choose **Apply** to set that length once. Choose **Auto duration** to keep the length in sync as you edit.

A camera or background that spans the Scene follows its new length. A timed clip, a later keyframe or a review pin can extend the Scene. If the dialog names a linked clip, another timeline still uses that part of the source. Trim the clip in its parent first.

::image|fit-duration|The Scene duration window shows a duration of 2.5 seconds and an end at 73 ticks for Text 1.|In this example, the title ends at tick 73. Fit to content shortens the Scene to that point when you click Apply.

::alias|insert-a-shot-without-breaking-the-music
## Insert a shot without moving the audio

Keep the audio on a separate layer in the parent Scene. Select only the Scene clip you want to split. Move the playhead to the cut and press `key:Ctrl` + `key:B`. Drag the second half to the right and place the new shot in the gap. Both halves still use the same source.

::links|timing|short|project-options

# Troubleshooting

Start with the symptom you see. If Rekala Studio shows an error, save your work and copy the message before you restart. Note which scene was open, the time on the clock and what you did just before the error appeared.

## The picture is blank

1. Switch to **2D canvas** to check the finished picture. A 2D title can be visible there even when the **3D scene** is empty.
2. Look at the playhead. It has to cross the bar of the layer you want to see. If the layer is inside another scene, check that the outer clip includes that moment too.
3. Select the layer by name. Check **Visible** and its opacity. For a camera, check **Camera output** and [what the camera sees](world.html#frame-the-cube).
4. Temporarily hide any full-screen layer above the missing picture. If the picture appears, [change the layer order](layers.html).
5. If a whole scene clip looks blank, open its source from **Scenes**. If the source looks right, check where you trimmed the clip and whether you cropped away the picture.

If the layer itself is missing from the timeline, [clear the search and filters](layers.html#find-a-missing-row). If the layer uses Python, check [whether the script is enabled](scripts.html#review-code-before-running-it).

## A file is missing or changed

Click the amber **Media issues** count or choose **File → Media issues**. If a drive is disconnected, reconnect it. If you moved files, choose **Find in folder** to match several at once or **Locate** to choose one. [Review a different file](projects.html#missing-or-changed-files) before using it across all clips.

## Video or audio will not open

Try importing a short file from a folder on your computer. Wait for the import to finish.

- **Only one file fails.** Check that the file plays outside Rekala Studio. Two files ending in `.mp4` can use different ways to store the picture and sound. Try a copy encoded as H.264 video with AAC audio.
- **Every file of that type fails.** Check the app folder for `ffmpeg.exe` and `ffprobe.exe`. The Windows app uses these tools to read media. It can also find them on the Windows `PATH`. If either file is missing, reinstall Rekala Studio to restore the bundled media tools.
- **The file opens but playback stutters.** [Prepare preview frames](playback.html#prepare-a-section-before-playback) for a few seconds around the problem.

## I can see the video but can’t hear it

Play the original file outside Rekala Studio first. If it has sound, select the clip and check **Audio → Stream**. A recording can contain several microphones on different tracks.

Check whether the clip’s speaker is muted or **S** is on for a different clip. Play the section and watch the meters beside **Play**. If they move, check **View → Preview volume**. That setting affects [what you hear while editing](sound.html#set-playback-and-export-levels).

If the sound is missing only in your exported file, check [which scene and audio you exported](export.html#choose-the-sound).

## A model looks flat or pink

Toggle **Use material** on the model. If the color changes, [check the model’s materials](models.html#check-a-model-that-looks-wrong) and their order in `Export report.json`.

For a model from Unity, check the [SDK installation and export options](unity.html#install-the-sdk). Open the model in Unity to see whether its textures look right there.

If only one camera looks wrong, compare the two cameras’ backgrounds, effects and framing. A [render layer](layers.html#put-a-2d-layer-behind-a-3d-object) can also change which object appears in front.

## A project asks about Python

Choose **Keep off** if you don’t recognize the files. The project will open. Some pictures or effects may be missing until you [review and enable the scripts](scripts.html#review-code-before-running-it).

If Rekala Studio says it can’t find Python, check that the whole **Runtime** folder is beside **Rekala Studio.exe**. Keep all the application files together. Keep your projects in a separate folder.

## A panel stopped responding

1. If the panel offers **Retry**, click it. Open **Help → Last error** to read the message.
2. If the editor is paused by an error, press `key:Ctrl` + `key:S` to save completed edits. Press `key:Ctrl` + `key:C` to copy the error details.
3. Press `key:Esc` to return to editing. Check the last change you made. An unfinished drag may have been canceled.

Before replacing any files, copy the project folder. Remove private file paths from logs you plan to share.

## The exported video starts or ends in the wrong place

Open **Export video** and check **Scene**. Select the timeline you watched, then choose **Full scene**. Clear an old range with `key:Alt` + `key:X` on the timeline.

If the file has the right length but is missing a caption or the song, [compare the source scene with the surrounding edit](export.html#choose-which-scene-to-export). If encoding fails, [try CPU encoding](export.html#choose-an-encoder) on a short range first.

## The assistant sees a different scene

Ask the assistant for the current project folder, scene and playhead time. Compare the folder with **Help → MCP settings → Copy project path**. If they differ, [connect the assistant](assistant.html#connect-your-ai-app) to the open project. If the folder matches, check whether the assistant is viewing a scene on its own or inside another edit.

::links|preferences|playback|files

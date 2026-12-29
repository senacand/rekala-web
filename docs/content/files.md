# Files and formats

Rekala Studio stores your edit in a project folder. [Linked videos](projects.html#where-videos-are-stored) stay in their original locations. Use **File → Open project** to return to an edit, **Assets → Import** to add media, or **File → Import package…** to bring in a Scene or Set together with its media.

## Which file should I open?

| File | What to do |
| --- | --- |
| `.rekala` | Rekala Studio reads this file when you open its folder. Keep this file with **Assets**. |
| `.rekalapackage` | Choose **File → Import package…**. Pick the [Scenes, Sets and assets](packages.html) you want to bring into this project. |
| `.rekalascene` | Choose **File → Import scenes**. If the download is a ZIP, extract the whole folder first. The scene may need images, models or effects from that folder. |
| `.rekalalook` | Choose **Scripts → Import** to add the [Rekala Look](looks.html). It can add an effect to a picture or a material to a model. |
| `.rekalamat` | A reusable material with its shader, textures and values. Assign it to a [model slot](rekala-look.html#what-is-the-difference-between-a-look-and-a-material). |
| `.rekalafont` | A bitmap font with the page image included. Choose it from the text layer’s font picker. |
| `.srt` | Choose **File → Import subtitles**. Each subtitle becomes a [text layer](canvas.html#import-subtitles). |
| `.py` | Choose **Scripts → Import**. [Read the Python script](scripts.html#review-code-before-running-it) before you enable it. |
| `.unitypackage` | Open it in the Unity Editor to [install the Creator SDK](unity.html#install-the-sdk). |

## File types

| Media | Accepted extensions |
| --- | --- |
| Video and animated images | mp4, m4v, mov, qt, webm, mkv, avi, mxf, mpg, mpeg, vob, ts, m2ts, mts, flv, f4v, wmv, asf, 3gp, 3g2, ogv, ogg, dv, gif, apng, nut, rm, rmvb, wtv, m2v |
| Audio | wav, mp3, m4a, flac, aac, ogg, oga, opus, aif, aiff, aifc, wma, ac3, mka, weba, eac3, caf, au, w64, alac, amr |
| Still image | png, jpg, jpeg, webp, bmp, tif, tiff |
| Model | glb, vrm, fbx |
| Text and fonts | ttf, otf, ttc, fnt, rekalafont. Use [Import subtitles](canvas.html#import-subtitles) for srt. |

An extension tells Rekala Studio which files to try. Two MP4 files can use different methods to encode video and sound. If one plays and the other doesn’t, check the recording’s format. If no video opens, [check FFmpeg and ffprobe](fixes.html#video-or-audio-will-not-open).

- For a photo with a transparent background, use a PNG and [place it on the canvas](canvas.html).
- For a model that uses a Unity shader, [export the model with its materials](unity.html).
- For a recording with several microphones, [choose an audio stream](sound.html#separate-picture-and-sound) before you convert the file.

## Move a project to another computer

1. Choose **File → Collect linked videos**. If the project has no external videos, skip this step. For a missing file, [locate it first](projects.html#missing-or-changed-files).
2. Wait for copying to finish. Save the project and close it.
3. Copy the whole project folder, including its **Assets** folder and any other folders containing media.
4. On the other computer, choose **File → Open project** and select the copied folder.
5. Play a section that uses video, audio and any custom materials. Keep the original folder until you’ve checked the copy.

If you work with an AI assistant, [copy the connection settings again](assistant.html#connect-your-ai-app) so it uses the new paths.

::links|projects|scene-format|downloads

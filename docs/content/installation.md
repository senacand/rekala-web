# Installation and first launch

Rekala Studio 0.10.0 runs on 64-bit Windows and renders with Direct3D 12 or Vulkan. The Windows build includes its own Python runtime and media tools. You can edit, animate and export without installing Python, opening Unity or connecting an AI assistant.

## Opening the Windows app

Run the Windows installer, then open **Rekala Studio** from the Start menu.

If you received the app as a ZIP file, choose **Extract All** in File Explorer. Open the extracted folder and double-click **Rekala Studio.exe**. Keep the files and subfolders together.

The [Downloads](downloads.html) page in this documentation contains practice files and tools for creators. The Windows application is a separate download.

## What goes where?

| Folder | What belongs there |
|---|---|
| Application | **Rekala Studio.exe**, its data folders, **Runtime**, the media tools and the other files that came with the app. |
| Project | The folder containing your edit and its assets. Choose a location where you can save changes, outside the application folder. |
| Documentation | If you have the offline ZIP, extract it and open **index.html**. Keep the other files beside it so search, images and videos work. |

Before opening an existing project in a new version, make a copy of the [whole project folder](files.html#move-a-project-to-another-computer). If you’re updating from a ZIP file, extract it into a separate application folder.

## The first window

Choose **File → New project**, enter a name, check the location and click **Create project**. A new project starts with an empty timeline. You can [import footage](media.html), choose **Add → New scene** or open the [sample animation](start.html) with **Help → Add Daybreak example**.

To return to an edit, choose **File → Open project** and select its folder. If someone sent you a `.rekalascene` file instead, open or create a project first, then choose **File → Import scenes**.

When a project includes Python scripts, Rekala Studio asks which ones to enable. Choose **Keep off** to inspect a project before running any code. You can [review the files](scripts.html#review-code-before-running-it) later. Layers that rely on those scripts can appear empty while the scripts are off.

## Optional tools

- The **Unity Creator SDK** lets you [export a model from Unity](unity.html). You can [write a shader](build-look.html) directly in WGSL with a text editor.
- To work with an AI assistant, [connect an MCP client](assistant.html) and [install the Rekala Studio skill](assistant.html#install-the-rekala-studio-skill). The connection gives the assistant access to the project. The skill explains how to plan edits and check the result.

## If the application folder is incomplete

If the app won’t start after you moved the executable, open it from the original application folder. If the editor opens but videos won’t load, check for `ffmpeg.exe` and `ffprobe.exe` beside the app. For a missing script runtime, check for `Runtime/python.exe`. If a file is missing, run the installer again or extract a fresh copy of the ZIP.

::links|projects|workspace|fixes

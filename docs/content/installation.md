# Installation and first launch

Rekala Studio runs on 64-bit Windows and Linux PCs. It includes Python, FFmpeg and FFprobe. You can start editing without installing extra media tools, opening Unity or connecting an AI assistant.

## Opening the Windows app

The Windows app uses Direct3D 12 or Vulkan.

Run the Windows installer, then open **Rekala Studio** from the Start menu.

If you received the app as a ZIP file, choose **Extract All** in File Explorer. Open the extracted folder and double-click **Rekala Studio.exe**. Keep the files and subfolders together.

The [Downloads](downloads.html) page in this documentation contains practice files and tools for creators. The Windows application is a separate download.

### Updating Rekala Studio on Windows

Open **Help → Check for updates** to check immediately. If that command is missing, download the latest Windows installer from the top of this page. Close Rekala Studio and run the installer once to upgrade.

In **File → Preferences → App updates**, choose how to get updates.

| Setting | What happens |
|---|---|
| Download | Rekala Studio checks daily while open and downloads the installer in the background. |
| Notify | Rekala Studio checks daily and lets you choose when to download. |
| Manual | Rekala Studio checks only when you use the Help menu. |

Choose **Restart and update** when you’re ready. Save any changes and finish active exports first. **Later** leaves the update available in the editor.

A portable copy offers **Notify** and **Manual**. Choose **Download ZIP** to open the download in your browser, then extract the ZIP into a new folder.

Rekala Studio verifies the signature on the release information and checks the installer against the signed SHA-256 checksum before launching it. Windows may still show an unknown publisher warning because the installer itself has no Windows code signature.

## Linux

Open the [latest release on GitHub](https://github.com/senacand/rekala-studio/releases/latest) and choose **one** package under **Assets**. All three use Vulkan and require an x86-64 processor.

Download `SHA256SUMS-Linux.txt` to the same folder as your package. Open a terminal there and run `sha256sum --ignore-missing -c SHA256SUMS-Linux.txt`. Check that your package is listed with `OK` before you open it.

Choose the instructions for your package below. The commands assume you have only one version of that package in the folder.

### AppImage

Choose the `.AppImage` file to run Rekala Studio without installing it. It works on Ubuntu 24.04 and similar systems with glibc 2.39 or later. Allow the file to run as a program in its properties and double-click it, or run these commands.

```sh
chmod +x ./Rekala-Studio-*-x86_64.AppImage
./Rekala-Studio-*-x86_64.AppImage
```

If you use an AppImage with an AI assistant, keep the file in a permanent location. [Connect MCP](assistant.html#connect-your-ai-app) uses that path to start the connection.

### Flatpak

Open the `.flatpak` bundle with your software manager or use the commands below. Flatpak may download a runtime on the first install. Use the file picker in Rekala Studio to give it access to your project and footage.

```sh
flatpak install --user --bundle ./Rekala-Studio-*-x86_64.flatpak
flatpak run app.rekala.Studio
```

### Arch Linux and Omarchy

Download the native `.pkg.tar.zst` package. Install it with pacman, then launch Rekala Studio from the app menu or the terminal.

```sh
sudo pacman -U ./rekala-studio-bin-*-x86_64.pkg.tar.zst
rekala-studio
```

## What goes where?

| Folder | What belongs there |
|---|---|
| Application | The editor and the tools that come with it. On Windows, keep **Rekala Studio.exe** and its subfolders together. |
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

On Windows, if the app won’t start after you moved the executable, open it from the original application folder. If the editor opens but videos won’t load, check for `ffmpeg.exe` and `ffprobe.exe` beside the app. For a missing script runtime, check for `Runtime/python.exe`. If a file is missing, run the installer again or extract a fresh copy of the ZIP.

::links|projects|workspace|fixes

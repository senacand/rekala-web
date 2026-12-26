# Downloads

Download practice scenes, editable source files and optional tools for Rekala Studio 0.10.0. You’ll need the [Windows application](installation.html) to open a scene. Rekala Studio includes a sample animation you can open with **Help → Add Daybreak example**.

If you opened this documentation from an extracted ZIP, you already have all the examples. Click a file below to see its location. Use **Copy file path** to paste the location into an import window.

::alias|complete-project
## Example projects

These ZIP files contain complete projects. Extract a ZIP before opening its project folder.

::download|Side-A.zip|Side A|A 3D turntable, five linked scenes and the music that drives the meter · 12 seconds

Choose **File → Open project** and select the **Side A** folder. Double-click the clip named **Contact** on the timeline to see how three cameras take turns showing the same spinning record. The project opens without running any Python. The [authoring example](project-documents.html) explains the source files.

::download|Duet.zip|Duet|Three Scenes and a shared 3D Set, with the JSON that describes the edit · 4 seconds

Choose **File → Open project** and select the **Duet** folder to edit the bouncing balls. [Sets](sets.html) explains how to change one placement or all three. [Run the example through MCP](project-documents.html#run-a-project-example-through-mcp) to recreate the project from its JSON document.

## Editable package

::download|Wildflowers.rekalapackage|Wildflowers|Two flowers on one drawing, four pins and editable keyframes · 4 seconds

Choose **File → Import package…** in an open project. Open the Scene named **Sway** and [change the motion of the flowers](puppet.html#example-of-pins-on-a-drawing). The [package](packages.html) includes the drawing.

## Practice scenes

In a new project, choose **File → Import scenes** and select the `.rekalascene` file. For a ZIP, extract the entire folder first. Keep the model, textures and Rekala Look beside the scene.

::download|Daybreak.rekalascene|Daybreak|Edit a title and a bouncing ball · 6 seconds

Follow [Edit your first scene](start.html) to change the sample animation and export an MP4.

::download|Orbit.rekalascene|Orbit|A title ready for motion presets · 3 seconds

[Compare the motion presets](motion.html) and use this scene to try the one you like.

::download|Dusk-FM.rekalascene|Dusk FM|Change the display on a 3D radio · 4 seconds

[Change the station name](screens.html#change-the-station-name) and watch the display update on the radio.

::download|Beat-box.zip|Beat box|A model with movable bones and a blendshape

[Pose the model](models.html) to see the difference between moving a bone and changing the shape of the mesh.

::download|Midnight.zip|Midnight|A clock effect, a radio scene and the source files

[Animate the clock hand](looks.html#try-an-animated-rekala-look) to reveal the printed picture.

::download|Cue.rekalascene|Right on cue|An animated title · 2 seconds

[Read the scene file](recipes.html) and change how long the words disappear.

## Rekala Looks and Python

Open **Scripts → Import** in Rekala Studio. Choose the `.rekalalook` or `.py` file. For a Rekala Look, you can try the effect directly in the editor.

::download|Newsprint.rekalalook|Newsprint|Turn a picture into dots of ink

[Compare the results](looks.html#try-newsprint) on a title, a camera and the whole scene.

::download|BigDots.rekalalook|BigDots|A version of Newsprint with a Paper brightness slider

Try the finished effect or [learn how to add the slider yourself](build-look.html).

::download|Pips.py|Pips.py|Eight lights controlled by one slider

[Read the Python source](scripts.html#how-the-slider-works) before you enable it. Importing a Python file leaves it turned off.

## Unity Creator SDK

Follow the [installation instructions](unity.html#install-the-sdk) in the Unity project that contains your model. Choose the Unity package for a normal installation. The source ZIP contains the same Editor code for people who want to inspect or adapt it.

::download|Rekala-Studio-Creator-0.10.0.unitypackage|Creator SDK 0.10.0|Import this package in Unity

::download|Rekala-Studio-Creator-source.zip|Creator SDK source|C# source, Editor assembly definition and license

## Rekala Studio skill for AI assistants

[Connect an assistant](assistant.html#connect-your-ai-app) to your project, then [install the skill](assistant.html#install-the-rekala-studio-skill) if your AI app supports it. Extract the **rekala-studio** folder with its subfolders intact.

::download|rekala-studio-skill.zip|Rekala Studio skill|MCP instructions, example projects and tools for building a Rekala Look

## Verify a download

To check whether your file matches this documentation, open PowerShell in the folder where you saved the download. Replace the file name in the command with the one you want to check.

~~~powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '.\Rekala-Studio-Creator-0.10.0.unitypackage'
~~~

Compare the **Hash** value with the line for that file below. Uppercase and lowercase letters mean the same thing. If the values differ, download a fresh copy from a source you trust before opening it.

::checksums

## About this documentation

The screenshots and example videos come from Rekala Studio. The documentation uses [Plus Jakarta Sans](PlusJakartaSans-LICENSE.txt), [Lucide icons](Lucide-LICENSE.txt) and [highlight.js](Highlight-LICENSE.txt).

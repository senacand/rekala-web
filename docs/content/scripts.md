# Add a Python object

Create a row of eight cue lights with a single **Lights on** slider. You can move them together on the canvas and turn them on one at a time to match a count-in.

## Try eight cue lights

::download|Pips.py|Download Pips.py|Python source for one row of lights

1. Open a scene and move the playhead to the start. On the left, click **Scripts → Import** and choose `Pips.py`.
2. Select **Pips** in **Scripts**. Click **Open code** to read the file. You can compare it with the [source below](#how-the-slider-works).
3. If you trust the code, click **Enable**, then **Enable script**. Click **Add to scene**.
4. Select **Pips** on the timeline. In the Inspector, find **Lights on**. You should see three green lights and five gray ones.
5. Set **Lights on** to `8`. All eight lights should turn green. Drag the row on the **2D canvas** to move the lights together.

To animate a count-in, set **Lights on** to `0` and click the diamond beside it. At the first beat, set the value to `1`. Increase it by one on each beat. Rekala Studio adds a [keyframe](keyframes.html) each time you change an animated value at a new time.

## Review code before running it

Python code can read or change files on your computer. When you open or recover a project, Rekala Studio lists its Python files, including scripts that no layer uses.

- **If you’re unsure**, choose **Keep off**. Pressing `key:Enter` or `key:Esc` also leaves scripts off when you open a project. Layers that need those scripts may disappear from the picture. They stay on the timeline.
- **If you recognize the code**, select only the files you trust and click **Enable for session**. To review the list again, choose **File → Review Python scripts…**.
- **To turn off one script**, select it in **Scripts** and click **Disable**.

Permission applies to the version you reviewed. Review the file again when you change the code or reopen the project. An assistant can import a Python file through MCP. Only you can enable it in the editor.

## How the slider works

The first line defines the Inspector control. Keep it on one line. The label is **Lights on**, the ID is `lit` and the initial value is `3`. The function reads the slider through `params["lit"]` and compares it with each light’s number, starting at zero.

::source|Pips.py|python

Each copy of **Pips** has its own slider and keyframes. All copies use the same file. To change the color of every lit lamp, edit `#8EE9DC` in the project’s copy, save it and click **Reload** in **Scripts**. Review the new version before running it.

## Choose a template

Click **Scripts → New script**. Choose what the script will do and enter a file name. Rekala Studio saves the Python file in your project’s `Assets/Scripts` folder. Select the file in **Scripts** and click **Open code** to edit it.

| Template | Function to edit | What to return |
| --- | --- | --- |
| 2D scripted object | `draw(width, height, time, params)` | A Pillow RGBA image at the requested size. |
| 3D scripted object | `mesh(time, params)` | A dictionary of local `vertices` and indexed `triangles`. |
| Effect | `effect(image, seconds, controls)` | The processed picture. |
| Transition | `transition(outgoing, incoming, progress, controls)` | A blend of the two pictures, at the same size. |

The 3D template creates a ring. You can position, rotate and light it like any other 3D object. Set `timeDependent` to `true` if the shape changes with time even when all controls stay still.

## Check playback in both directions

Move the playhead forward, back and forward again. The picture should look identical each time you return to the same frame.

Use the time or transition progress passed to the function. A counter that advances on every call will drift when you scrub. If you use random numbers, use a repeatable seed. For transitions, check that `0` shows the entire outgoing picture and `1` shows the incoming picture.

The Windows app includes Python, Pillow and NumPy. Packages installed in a separate copy of Python won’t appear in Rekala Studio. If processing a full picture in Python slows playback, consider a [Rekala Look](looks.html) to run that effect on the graphics card.

::links|extensions|scripting|inspector

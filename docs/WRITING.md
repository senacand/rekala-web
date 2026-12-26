# Writing for Rekala Studio Documentation

Someone opening Rekala Studio for the first time may want to know what a camera does in a video editor. Someone halfway through an edit may just need to know which setting makes the background transparent. Give those readers different routes from the front page.

## Choose where the answer belongs

| The reader asks | Where it belongs | A useful answer |
|---|---|---|
| What can I do here? | [Home](content/index.md) | One short introduction, one scene that shows how the editor works and clear routes into the site. |
| Why can I see my camera in 3D but only its picture on the canvas? | [Manual](content/views.md) | Show the same moment from both viewpoints and explain which part of the scene each view controls. |
| What do **Position X** and **Output X** measure? | [Reference](content/camera-controls.md) | Give the exact Inspector names, coordinate system, units, accepted values and consequences of changing them. |
| How can I film a cube? | [Tutorials](content/world.md) | Start with a known scene, frame the subject and show a picture readers can compare with their own. |
| Why did my imported model turn pink? | [Troubleshooting](content/fixes.md) | Start with the symptom. Give the simplest check first, then a more specific test. |

Link related sections where a reader may need more detail. A camera tutorial should link to the controls where someone might ask about a setting. A controls page can link to a shot that uses the setting. Each page still needs to make sense if a search result is the first thing a reader sees.

Treat an AI feature like any other editor feature. The [Manual](content/declarative.md) explains why it exists and what remains editable. The [Reference](content/declarative-reference.md) specifies document fields, controls and errors for agents and automation authors. [Tutorials](content/assistant.md) walk a person through connecting an assistant or reviewing an edit.

## Explain the feature first

Start with what the feature is, when to use it and what an edit affects. Use the names a reader can find in the interface. Write **Rekala Studio** in full. Explain terms such as **Rekala Look**, **Scene Output** and **Camera Feed** before discussing file structure or rendering.

Write the Manual for readers working in their own projects. A page about Sets can assume a reader wants to reuse a 3D environment. It cannot assume they have built a room, placed a desk or opened an example project.

| Wording that leaves a question | Wording that answers it |
|---|---|
| Move the desk and both shots change. | Edit a Set to update every Scene that uses it. Move one placement to change only that copy. |
| Adjust framing as needed. | Lower **Lens FOV** to show a narrower view. Reduce **Width** under **2D Output** to make the camera’s picture smaller on the canvas. |
| Use the correct timing context. | Double-click a Scene clip to hear the surrounding audio as you edit. Choose **Open on its own** to hear only that Scene. |
| Freeze the current state. | Move the playhead to the value you want to keep. Right-click the property and choose **Remove all keyframes**. The value stays the same throughout the clip. |
| Duet has a Set called Bounce. | Both shots in the video above use the same Set. |

When comparing features, answer one decision at a time. A Set provides the reusable 3D environment. A Scene combines the camera picture, 2D layers and audio into a video. Explain library organization separately.

## Introduce examples explicitly

Use an example when it helps explain a result, a calculation or a sequence of actions. Introduce it with “For example” or “In the video above.” If the explanation works without an imagined project, leave the scenario out.

Give the general instructions first. Keep optional practice in its own section. In a tutorial, say what readers will make and which files they need before asking them to select a particular layer.

Use a sample name only when it helps readers find something. Identify it as a file, project, Scene, Set, layer or preset when you introduce it. In a video caption, explain what to look for. In download instructions, give the exact file or folder name.

Keep the example focused on the feature the page explains. For example, the [keyframe reference](content/document-properties.md) connects a request to the JSON an assistant sends and to the resulting animation. A demonstration of reusing a Set belongs on the Sets page.

## Label messages readers can send to an assistant

Put an example message in a fenced `prompt` block. Put any setup instructions before it and explain the expected result after it. The site labels the block **Example prompt**. Readers can use **Copy prompt** to copy just the message.

~~~prompt
Add a text layer that says “HELLO” at the start of this Scene. Fade it in evenly over one second.
~~~

For a table of short alternatives, label the column **Example prompt**. Use inline code with the prefix `prompt:` in each cell, as in `prompt:Show me the frame before and after this cut.` The site adds a copy button to each row. Reserve Markdown blockquotes (`>`) for tips.

## Make an example reproducible

A direction such as “move the second key a little” fails when the reader has several rows open. For example, in [the first editing tutorial](content/start.md), the reader opens the included **Daybreak** example. The time, layer and current value identify a particular keyframe.

1. Go to three seconds and select **Bouncing ball**.
2. In the Inspector, find **Transform → Position Y**. It should be **3.33**.
3. Enter **4.15** and press **Enter**. The bottom of the ball should clear the stripes on the sun.

If timing matters, specify whether the number is a scene tick, a time in seconds or an exported frame. Use the 60-tick clock for editor actions and the chosen frame rate for output. If the reader needs a particular view or selection, put it before the action. Shift-clicking a point in Preview and Shift-clicking an object in the canvas have different results.

## Check the page before releasing it

- Enter through search with the navigation collapsed. Can you tell what the page explains in the first paragraph?
- Scan for sample names in headings, captions, links and instructions. Could a reader mistake a project name for a Rekala Studio feature? Does the page tell them where to find each named item?
- Compare commands and examples with the current Windows build. Confirm what happens with no project, a locked selection or a linked scene when those states matter.
- Read the first three sentences aloud. Replace any vague “this”, “it” or “there” that could point to two different things.
- Check both themes and a narrow phone screen. Describe the useful information in each figure’s alternative text. Put the conclusion or the action in the caption.
- Test one direct link to a heading and one search using the reader’s own words. Keep existing links working when you change a title.
- Check a download on the local server and in the extracted documentation. Follow the instructions on a fresh copy of the example.

## Design references

The [Unity Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/index.html) offers routes by subject. [Godot’s overview of key concepts](https://docs.godotengine.org/en/stable/getting_started/introduction/key_concepts_overview.html) introduces the elements of a project before asking the reader to build one.

The Diátaxis chapters on [explanation](https://diataxis.fr/explanation/) and [reference](https://diataxis.fr/reference/) informed the split between the manual and the control tables. The [Kdenlive quick start](https://docs.kdenlive.org/en/getting_started/quickstart.html) and [DaVinci Resolve training](https://www.blackmagicdesign.com/products/davinciresolve/training) are helpful examples of lessons built around named media.

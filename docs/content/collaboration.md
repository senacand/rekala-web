# AI assistants and MCP

You can connect an AI assistant to the project open in Rekala Studio. Give directions in the AI app and inspect or adjust the results on your timeline.

For the best results, [connect MCP and install the Rekala Studio skill](assistant.html). MCP gives your assistant access to this project. The skill shows it how to time edits, keep layers editable and review the result.

The connection uses **MCP**, short for Model Context Protocol. Your AI app starts a local program called an MCP server. That program passes requests to the open project and returns results. Rekala Studio supports local connections over **stdio**.

## What can the assistant see?

The assistant can ask for the current scene, time, selection and settings. It can read the list of assets, inspect the keys on a property and look at pictures rendered from the scene. It can also request a screenshot of the editor. For a question about depth or placement, ask for [a view from another angle](mcp-tools.html#inspect-a-3d-scene-or-set). This leaves your camera and playhead in place.

**Scene overview** lists which clips play when. The assistant can then request details about specific events or animated properties, one page at a time.

Keyframes describe property values. To check what actually appears in the video, ask the assistant to compare rendered frames before and after a change. For audio timing, ask it to review the same interval with sound.

The example below compares the height of a bounce at three points in the animation.

::image|compare-draft|Three pairs of frames compare a bounce before and after its height changes.|Each row shows the same moment twice. The assistant changed the height in the right column. The first and last rows help you check the landings.

## What can it change?

With [declarative editing](declarative.html), an assistant can read an entire Scene as one document and send back a group of changes in a single MCP request. It can also build a sequence of shots, create [reusable Sets](sets.html) and time the cuts. You can adjust the resulting layers and keyframes by hand.

The assistant can add objects, assemble scenes, adjust clips and audio, set keyframes, import project files and export a video. Saving and exporting are separate operations.

**Scene proposals** let you review several changes together. The assistant prepares the changes on a copy of your Scene. Open **Edit → Review scene proposal** to see the pictures and the settings that changed. [Review a scene proposal](review.html#review-a-scene-proposal) explains how to keep the parts you like.

**Text and keyframe drafts** let you compare changes to an existing object during playback. **A Edit** shows the current version and **B Draft** shows the proposal. **Keep draft** applies the change. **Discard** drops the proposal.

**Direct edits** include placing an asset, trimming a clip and attaching an effect. They can change the timeline immediately. If you want a review first, ask for a scene proposal and tell the assistant to leave it pending.

## Pointing to a moment

Press `key:Tab` to enter **Preview**. Hold `key:Shift` and click the picture to leave a [review pin](pins.html). The pin records a time and a position in the picture. If you want the assistant to adjust a caption, pin the spot it covers and describe the change in your AI app.

~~~prompt
Move the caption up at my pin and check the frames before and after.
~~~

When a scene appears twice, identify which use you mean. If the assistant edits the shared scene, both uses change. A change to the position of one clip affects only that placement.

## Where do the files go?

The connection settings point to a particular project folder. If you move the project, copy the settings again. Python files an assistant creates or imports still require your approval in Rekala Studio before they run.

The local connection describes how the editor and assistant communicate. Your AI app decides how it processes the text, images and tool results it receives. Check that app’s settings before sharing private footage with it.

## Does the assistant need the Rekala Studio skill?

MCP can connect on its own. We recommend [installing the Rekala Studio skill](assistant.html#install-the-rekala-studio-skill) before your first edit. You only need to install it once per AI app.

::links|assistant|review|mcp-tools

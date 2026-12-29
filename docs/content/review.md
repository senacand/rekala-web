# Review an AI edit before you keep it

You can ask an [AI assistant](assistant.html) to prepare a change for review. A **draft** lets you compare a change to text or keyframes. A **proposal** can include several changes across a Scene or a project. You decide whether to apply them.

The first exercise uses the [built-in sample animation](start.html#open-the-example). Open an unedited copy and [connect the assistant](assistant.html#connect-your-ai-app). You’ll compare two versions of a bounce while keeping the timing of the landings the same.

## Point to the exact moment

1. Choose **Timeline → Go to time**, enter `3` and click **Apply**.
2. Select the layer named **Bouncing ball** on the timeline. Press `key:Tab` to switch to **Preview**.
3. Hold `key:Shift` and click the ball in the picture. Press `key:Shift` + `key:M` to see the new [review pin](pins.html).
4. In your AI app, ask for a draft. Be specific about what should stay the same.

~~~prompt
At my pin, lift the ball a little higher. Keep both landings, the camera and the title timing. Show me the original beside your draft at two, three and four seconds. Leave the draft open for me to review.
~~~

A pin lets the assistant find the time and point again, even if you move on to another part of the edit.

## Review what changed

::image|compare-draft|Three pairs of frames from the sample animation. The ball sits higher against the sun in the middle row on the right.|Read across each row. A shows the current edit. B shows the draft. Check both the height at three seconds and the landings either side of it.

In Rekala Studio, click **A Edit** or **B Draft** above the picture to switch versions. Press `key:Space` to watch the motion. A still can show you the new height, but it takes playback to tell whether the ball hangs in the air too long.

- **Keep draft** applies the proposal as one edit. Save with `key:Ctrl` + `key:S` when you’re ready.
- **Discard** drops the proposal and leaves the current edit in place.

If the motion still looks wrong, ask the assistant to look at the frames around the landing and show you the same moments again after the change.

## Review a scene proposal

Ask for a **Scene proposal** to review several changes to one Scene together. Specify what to change, what to keep and which moments to compare.

The prompt below asks for a change to an existing title. Replace “NIGHT SHIFT” with the text in your Scene and describe the result you want.

~~~prompt
Change “NIGHT SHIFT” to “DAY SHIFT” and make the background blue. Have the title rise into place over the first half second. Show me the start and end of the movement. Leave the Scene proposal open for review.
~~~

When the proposal is ready, click **Review** in the top bar. If you’ve hidden the MCP indicator, use **Edit → Review scene proposal**.

::image|proposal|The review window compares NIGHT SHIFT on the left with DAY SHIFT on the right. A list shows changes to the background, position, height, weight and words.|Read across a row to compare the same moment. The list on the right gives the old and new values. Choose Larger preview to hide the list.

- **Apply changes** puts the new layers and keys on the timeline. One **Undo** restores the previous scene. Save the project when you’re ready.
- **Discard** drops the proposal. Your current project stays as it was.
- **Close** leaves the proposal available. If you like the motion but want a different color, close the window and ask the assistant to revise the same proposal.

When you edit a shared scene, the change appears in every placement. Check the placement count above the preview. If you want to change only one placement, ask for [an independent copy](scenes.html#reuse-a-scene-or-make-an-independent-copy) first.

You can move the playhead while a proposal is pending. Changing the project itself expires the proposal so an older version can’t overwrite your work. Ask the assistant to read the updated scene and make the change again.

## Ask for the right kind of preview

The assistant can inspect rendered pictures with `review_scene` while you keep your place in the editor. Choose a prompt based on what you want to check.

| What you’re checking | Example prompt |
| --- | --- |
| How two props line up | `prompt:Show this Scene from above, then show the same tick through the camera.` |
| A Set used in several Scenes | `prompt:Show this Set in 3D, then show how it looks through each Scene’s camera.` |
| The order of a whole scene | `prompt:Show me evenly spaced pictures from start to finish.` |
| A movement that jumps | `prompt:Show me consecutive frames around my pin.` |
| A cut between clips | `prompt:Show the last picture of each shot beside the first picture of the next.` |
| A title that appears too early | `prompt:Check when the title turns on and show the frame on either side.` |
| A musical cue | `prompt:Listen to the line around my pin. Which frame does the last syllable start on? Show me the mouth shape there.` |

For a [Set](sets.html), the assistant uses `review_set`. For another angle inside a Scene, it uses `review_scene` with `view="3d"`. Either can [inspect an angle](mcp-tools.html#inspect-a-3d-scene-or-set) without moving your view. Open **Edit → Review Set proposal** to compare a change to a single Set.

A few evenly spaced pictures can miss a one-frame flash. Pin the problem or give its exact time. A cut inside a single video file may also need a time because it has no clip boundary on the timeline.

## Check a title against a guide

An assistant can compare frames with the same [canvas guide](views.html#choose-a-canvas-guide) on both versions. For example, if you’re editing a vertical video, pause where the title appears and ask for a preview.

~~~prompt
Show this frame with the YouTube Shorts guide. If the title runs into the captions or buttons, move it inside the outline. Show both versions side by side and leave the change open for review.
~~~

::image|shorts-review|Two vertical frames with the YouTube Shorts guide. The bottom of the title crosses the outline on the left. The smaller title on the right fits above the caption area.|On the left, the last letter also reaches the strip reserved for buttons. On the right, the whole title fits inside the outline.

The guide estimates where the app may cover the video. If the title moves, ask to check its entrance and exit too. Your viewer settings and the exported video stay unchanged.

## Check a lyric against the music

If the music is on a parent timeline, double-click the Scene clip there to keep hearing the music while you edit. Pause near the word you want to check, then ask the assistant to compare the audio with the picture.

~~~prompt
Listen around the playhead. Which frame does the first word start on? Show me where the title appears and tell me whether it lines up.
~~~

The assistant can hear up to eight seconds at a time with [`review_audio`](mcp-tools.html#tool-review_audio). It can listen to a separate vocal clip if your project has one. If the vocals and instruments are in a single recording, the assistant hears both. Opening a scene **on its own** can leave out the song that plays above it.

Some AI apps can only read text. They can report the level at each tick, but a loud beat alone won’t tell you which word the singer is on.

## Review a project proposal

An assistant can change several scenes together. For example, you might ask for a different title in both the opening and the closing shot. If you want to compare the change first, ask it to leave a **project proposal**.

Choose **Edit → Review project proposal**. You’ll see the main scene and a list of changes. A different frame size or a new project can only show the proposed picture. For a closer look, ask the assistant to show frames at specific times.

::image|project-review|The project proposal shows three square frames and a list of four changes.|The proposed format is square. Your current edit stays on the timeline until you apply the changes.

Choose **Apply changes** to keep the edit or **Discard** to leave your timeline alone. Closing the window keeps the proposal available. You can also ask the assistant to make another change to the proposal.

## Know which edits go straight onto the timeline

A scene proposal can include new layers made from assets you already have. Importing a file or asking the assistant to place it directly changes the project immediately. You can **Undo** a direct edit.

For a larger edit, ask for a set of pictures before the assistant starts. Ask it to compare the same frames afterward. Rekala Studio keeps the last eight sets available during that connection. To watch and hear a continuous section together, [play a short export with sound](export.html#mark-an-exact-range).

Finish a drag or resolve a pending draft before the assistant edits the same controls. If you’ve just changed something, ask it to read the project again. Saving includes both your edits and the assistant’s applied changes.

## Ask for an effect you can adjust

Describe the picture you want and the controls you expect to use later. For example, the [sample radio Scene](screens.html) has an animated dial. You could ask for an effect that follows it.

~~~prompt
As the radio dial turns, have it leave a trail of printed ink across the picture. Let me move the center of the sweep, change its angle and adjust the ink. Show me those controls in the Inspector.
~~~

The [downloadable clock effect](looks.html#try-an-animated-rekala-look) shows one way to make that animation.

::links|pins|collaboration|mcp-tools

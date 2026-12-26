# Glossary

These terms come up in the editor, especially where video editing and 3D animation use different words for similar ideas. Follow a term to see it in context.

## A to C

**[Alpha](controls.html#image-and-video-channels)** describes how opaque a pixel is. Zero means fully transparent. Full alpha hides the picture underneath.

**[Aspect ratio](project-options.html#project-dimensions)** is the width of a picture compared with its height. A 16:9 picture is wider than it is tall. A 9:16 picture is taller than it is wide.

**[Asset](projects.html)** is a file the project can use. Several layers can use the same asset with different settings.

**[Blendshape](rigs.html)** is a change in the shape of a model that you can adjust by amount. A smile or a blink is often a blendshape.

**[Bone](rigs.html)** is a part of a model’s skeleton. Moving a bone also moves the bones attached below it in the hierarchy.

**[Cache](playback.html)** is a temporary store of pictures the editor has already drawn. Clearing it leaves the edit intact.

**[Camera Feed](camera-system.html)** is another copy of the view from a camera. It can show a smaller or more tightly cropped part of the same shot.

**[Canvas](views.html)** is the flat picture where footage, graphics and camera images come together.

**[Clip](timeline.html)** is an interval on the timeline that uses media or another scene. Cutting one recording in two gives you two clips from the same file.

**[Compositing](stack.html)** is the process of combining pictures into one frame. Transparency, blending and layer order decide what you see.

**[Crossfade](sound.html#fade-or-crossfade)** lowers one sound as another rises. A **cross dissolve** does something similar with two pictures.

## D to H

**[Decibel](audio-controls.html#level-and-pan)** is a unit for comparing levels. A volume change of 0 dB leaves a recording at its original level. On an audio meter, 0 dBFS marks the digital ceiling.

**[Declarative editing](declarative.html)** lets an AI assistant or automation read, create and edit a whole Scene in JSON format. It can submit changes to many layers and keyframes together through MCP.

**[Draft](review.html)** is a proposed text or animation change you can compare with the current version. **Draft** in the preview quality menu has a separate meaning. It draws a smaller picture for playback.

**[Effect](effects.html)** changes a picture, for example by blurring or recoloring it. The object you apply it to is its **target**.

**[Encoder](export.html#choose-an-encoder)** compresses finished frames into a video stream. A decoder reads the stream back into frames.

**[Field of view](camera-controls.html#position-and-aim)**, or **FOV**, is the angle the lens takes in. A wider angle shows more of the surroundings.

**[Frame](timing.html)** is one picture in a video. **Frame rate** measures how many pictures the video shows per second.

**[Handles](transitions.html#why-motion-can-freeze)** are spare frames beyond a clip’s trimmed edges that a transition can use. In the viewer, a handle is also a point you drag to resize or turn a layer.

## I to M

**[Inspector](workspace.html)** is the panel that shows settings for the selection. Click a different layer to change which settings you see.

**[Interpolation](animation.html)** describes how a value changes between two keyframes. A linear change moves at a constant rate. A hold keeps one value until the next key.

**[Keyframe](animation.html)** sets the value of a property at a particular time. Diamonds on the timeline mark these times.

**[Layer](objects.html)** is an editable part of a scene, such as a title, video, light or audio recording. A layer can have several properties.

**[MCP](collaboration.html)** stands for Model Context Protocol. Rekala Studio uses this connection to let an assistant inspect the current edit and work on it with you.

**[Material](lighting.html)** determines how a surface looks. A shader is the code that draws it. Two materials can use the same shader with different colors and textures.

**[Music guide](sound.html#keep-the-song-in-time)** is the recording the editor uses as a timing reference. The clip also plays in the mix.

**[Rekala Look](rekala-look.html)** is a file that supplies a custom effect, material or background for Rekala Studio. It can include Inspector controls such as color and strength.

## N to S

**[Nested scene](scenes.html)** is a scene used as a clip inside a **parent scene**. Editing the original scene updates the copies that refer to it.

**[Opacity](controls.html#color-and-blending)** sets how much of a layer you see. A partially transparent layer lets you see some of the picture underneath.

**[Placement](scenes.html#source-scenes-and-clips)** is one use of a source in a timeline. The same source can appear twice with different timing and size.

**[Playhead](timing.html)** is the line marking the current moment on the timeline. Moving it lets you inspect a different time.

**[Property](animation.html)** is one setting on a layer, such as position, color or volume. A static value stays the same for the whole clip.

**[Range](export.html#mark-an-exact-range)** is the part of the timeline between the In and Out points. You can export a range without trimming clips.

**[Render layer](stack.html#put-a-graphic-between-3d-objects)** is a number that sets the drawing order between groups of objects in a camera picture.

**[Scene](scenes.html)** is where you compose a shot or an entire video. It has its own timeline, 2D canvas and 3D space. You can combine footage, sound, graphics and camera views.

**[Scene Output](world-controls.html#scene-output)** controls the background, ambient light and effects on the combined picture.

**[Scripted object](scripting.html)** is a layer whose drawing or geometry comes from Python code. The script can expose settings you can animate in the Inspector.

**[Set](sets.html)** is a reusable 3D environment. It can contain objects, lights and animation. Each Scene that uses the Set supplies its own cameras and 2D overlays.

**[Source](scenes.html#source-scenes-and-clips)** is the recording, image or original scene that a clip refers to.

**[Stem](export.html#choose-the-sound)** is a separate audio file for one part of a mix. Stems share a starting time so you can line them up in an audio editor.

## T to Z

**[Tick](timing.html#reading-the-clock)** is the smallest step on the editing clock. Each second has 60 ticks, even in a project that exports at 24 fps.

**[Timeline](timeline.html)** shows layers from top to bottom and time from left to right. A strip on a row marks when that layer can play.

**[Transition](transitions.html)** changes how a picture appears, disappears or gives way to another picture over time.

**[Trim](timeline.html#trim-a-clip)** means changing the beginning or end of a clip. The original recording keeps the unused frames.

**[Waveform](sound.html#add-a-song)** is the shape drawn along an audio clip. Taller peaks show where a stronger signal occurs.

::links|manual|reference|shortcuts

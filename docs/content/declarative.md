# Declarative editing

**Declarative editing** lets an AI assistant read, create and edit an entire [Scene](scenes.html) as a single document in JSON format. You give directions in plain language and can adjust the result by hand in Rekala Studio.

::alias|what-language-does-an-agent-use
## Why Rekala Studio uses declarative editing

AI assistants can read and write JSON directly or generate it with code. Having the whole Scene in one document lets an assistant understand how its layers, effects and [keyframes](animation.html) fit together. It can revise any part of that document or create a new Scene from scratch.

The assistant uses [MCP](collaboration.html) to read the document and send back an edit. It can submit all the changes together without sending a separate command for each layer or keyframe.

For example, if you ask the assistant to move a title sequence two beats later, it can identify the text layers, adjust their timing and shift the animation keyframes in the same edit. You can still move any of those keyframes yourself.

::alias|one-bounce-three-placements
::alias|example-of-a-reusable-animation
::alias|what-can-one-document-describe
## What can the assistant change?

An assistant can create a video from an empty project, assemble a first cut from your footage or revise part of an existing [Scene](scenes.html). It can also build a [Set](sets.html) and use it in several shots. Each camera, light and title has its own controls in the editor.

You can let the assistant put the first cut on your timeline or [review a proposal](review.html) before applying it. Use **Undo** to reverse all the changes the assistant applied together.

## Does the project need a script?

A script that generates an edit only needs to run once. For example, an assistant can write a script to calculate a camera’s path. Once Rekala Studio has the resulting keyframes, you can play and edit the animation without the script.

A [Scripted Object](scripting.html) uses code during playback to draw or animate part of a Scene. For example, a custom particle effect might use a script with controls for particle size and speed. You decide whether to [allow the script to run](scripts.html#review-code-before-running-it).

::alias|from-a-prompt-to-keyframes|document-properties.html#from-a-prompt-to-keyframes
::alias|change-the-timing|document-properties.html#change-the-timing
::alias|revise-apply-or-discard
::alias|for-agents-and-automations|declarative-reference.html
::alias|send-your-own-description
::alias|run-the-example-through-mcp|project-documents.html#run-a-project-example-through-mcp
::alias|check-the-picture|mcp-tools.html#inspect-a-3d-scene-or-set
::alias|animate-a-drawing|scene-documents.html#animate-a-drawing
## Where to start

To work with an assistant, [connect your AI app and install the Rekala Studio skill](assistant.html). You can give directions in chat without writing code.

If you’re building an automation, the [declarative editing reference](declarative-reference.html) covers the document format and available properties. The [interactive title example](document-properties.html#from-a-prompt-to-keyframes) shows how a change in timing affects the animation.

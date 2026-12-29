# Preferences

Preferences apply across projects on this computer. Open **File → Preferences**, change a setting and select **Apply**. The preview controls below the viewer also affect only your editing session or computer.

## File menu

| Setting | Choices | When to change it |
|---|---|---|
| **New video imports** | Link original, Copy to project | **Link original** uses the video where it is. **Copy to project** stores a separate copy in the project folder. This affects future imports. To copy existing videos, [collect them](files.html#move-a-project-to-another-computer). |
| **Preview decoding** | Automatic, CPU | Automatic uses hardware decoding for supported video and falls back to the CPU. Try CPU if one video shows damaged or missing frames during playback. |
| **H.264 export** | Automatic, CPU | Automatic checks whether the hardware encoder can write the requested size and rate. Choose CPU to use software encoding by default. You can also change this for a single export. |
| **Number drags** | Wrap cursor, Stop at edge | Wrap continues a long drag at the opposite window edge. Stop at edge keeps the pointer on the same side. Hold `key:Shift` while dragging for smaller changes. |
| **Appearance** | Light, Dark | Changes the colors of the editor. Your image and video colors stay the same. |
| **MCP indicator** | Show, Hide | Hides or shows the connection button at the top right. Your assistant stays connected. Use [the Help menu](assistant.html#disconnect) to disconnect. |

Decoding reads frames from a video. Encoding writes the finished frames to a file. Rekala Studio still uses the GPU to draw the scene when either of these preferences is set to **CPU**.

## Preview volume

Use the speaker control or **View → Preview volume**. Click the percentage to enter a value. Turning this down lets you listen more quietly while the [audio mix](audio-controls.html) stays the same in the export.

## Preview quality and storage

The quality menu below the viewer controls how much detail Rekala Studio draws as you work. **Auto** can change quality while you interact. **Draft**, **Standard** and **Detail** let you choose a fixed level.

**Render ahead during playback** lets the editor use spare drawing time to prepare frames as you watch. **Cache while idle** prepares frames when you stop editing. **Preview storage** controls how much disk space a manual pre-render can use. Choose **GPU memory only** to keep previews in graphics memory or allow 4, 12 or 24 GB on disk. **Clear cached frames** frees that space. The editor can draw the frames again from the project.

See [Preview and caching](playback.html) for the cache colors and keyboard shortcut. For changes that should appear in the final movie, use the [project and scene settings](project-options.html).

::links|workspace|playback|export

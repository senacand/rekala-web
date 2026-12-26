# Preview and caching

As you move the playhead, Rekala Studio reads the media, draws the scene and applies effects. The **preview cache** keeps finished pictures so the editor can show them again without repeating that work.

## What the editor keeps

While you work, the editor can prepare a short stretch ahead of the playhead in graphics memory. A manual **pre-render** can store a longer section on disk. Both use the selected preview quality. An export draws the video at the size you choose for the file.

A section may play more smoothly the second time because Rekala Studio can reuse cached frames. Edits that change the picture can invalidate those frames.

::alias|keep-drawing-ahead-while-the-song-plays
## Prepare frames during playback

Open the quality menu under the viewer. **Render ahead during playback** prepares frames beyond the cached section while the video plays. The green line above the timeline shows which frames are ready in graphics memory.

**Cache while idle** prepares frames while playback is paused. You can turn the two options on or off independently.

If the playhead keeps catching up to the end of the green line, try **Standard** or **Draft**. For a demanding shot you want to watch several times, prepare a longer section first.

## Prepare a section before playback

1. Switch to **2D canvas** or **Preview**. Go to the last picture you want to watch and press `key:O` to set the end of the range.
2. Move the playhead back to the start of the passage.
3. Press `key:Shift` + `key:Enter` or choose **Timeline → Pre-render from playhead**.
4. Watch the thin line above the timeline fill in. When it reaches the end of the passage, press `key:Space`.

Press `key:Esc` to stop early and keep the frames that are ready. Press `key:Alt` + `key:X` to clear the range when you’re done.

## Read the cache line

The thin line above the timeline shows which frames are ready and where Rekala Studio has stored them.

| Color | What it means |
| --- | --- |
| Green | The frame is ready in graphics card memory. |
| Blue | The frame is ready on disk. |
| Gold | Rekala Studio is preparing this part now. |

If the line stops early, check your Out point and the end of the scene. If there’s still time left, try a shorter section or increase **Preview storage**. Changing a picture or the preview resolution can clear frames that no longer match.

## Choose a preview size

Click the quality menu below the viewer. Its label shows the current setting, such as **Auto**. Changing it leaves the exported video’s resolution alone.

| Setting | When to use it |
| --- | --- |
| **Auto** | Start here. Rekala Studio reduces detail if playback falls behind and restores it when you pause. |
| **Draft** | Time a cut or move the camera. The long edge is at most 640 pixels. |
| **Standard** | Check motion at a consistent size, up to 960 pixels. |
| **Detail** | Check focus, hair and type at up to 1920 pixels. |

Fine patterns can look different at preview resolution. To check them, [export a short sample](export.html#mark-an-exact-range) at the final size.

## Choose how much to store

Open the quality menu below the viewer.

- **Cache while idle** prepares a short stretch ahead in graphics card memory when you pause.
- **Preview storage** sets the disk allowance for a manual pre-render. Choose **GPU memory only** or allow 4, 12 or 24 GB of temporary files.
- **Clear cached frames** removes prepared previews. Your media and edits stay in place.

## If the same spot still skips

**A new video is slow to seek through.** Let the import finish. Rekala Studio can prepare a smaller copy called a **proxy** for editing. Export uses your original media. If the picture breaks up, try **File → Preferences → Preview decoding → CPU**.

**One shot is slow with effects on.** Pause there and switch effects off one at a time. A Python effect that processes an entire picture can spend time copying it between the processor and the graphics card. A [Rekala Look](looks.html) can keep that work on the graphics card.

::links|preferences|project-options|fixes

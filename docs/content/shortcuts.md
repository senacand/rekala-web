# Keyboard and mouse shortcuts

Press `key:F1` in Rekala Studio to look up a shortcut. Press `key:Ctrl` + `key:Shift` + `key:P` to find a scene or command by name.

## Open, save and find things

| Action | Shortcut |
| --- | --- |
| Start a project | `key:Ctrl` + `key:N` |
| Open a project | `key:Ctrl` + `key:O` |
| Save | `key:Ctrl` + `key:S` |
| Import media | `key:Ctrl` + `key:I` |
| Export video | `key:Ctrl` + `key:E` |
| Undo | `key:Ctrl` + `key:Z` |
| Redo | `key:Ctrl` + `key:Y` |
| Find scenes and commands | `key:Ctrl` + `key:Shift` + `key:P` |
| Search the panel under the pointer | `key:Ctrl` + `key:F` |
| Show or hide the library | `key:Ctrl` + `key:1` |
| Show or hide the Inspector | `key:Ctrl` + `key:2` |
| Maximize or restore the viewer | `key:Shift` + `key:Space` |
| Show or hide a clean preview | `key:Tab` |

## Play and mark a range

| Action | Shortcut |
| --- | --- |
| Play or pause | `key:Space` |
| Move back or forward one tick | `key:←` or `key:→` |
| Move ten ticks | `key:Shift` + `key:←` or `key:Shift` + `key:→` |
| Set the start of a range | `key:I` |
| Set the end of a range | `key:O` |
| Clear the range | `key:Alt` + `key:X` |
| Prepare preview frames from the playhead | `key:Shift` + `key:Enter` in **2D canvas** or **Preview** |
| Stop preparing frames | `key:Esc` |
| Fit the timeline in the window | `key:Home` with the pointer over the timeline |
| Open a selected scene clip | `key:Enter` |
| Return to its parent scene | `key:Esc` |

One [tick](timeline.html#read-the-clock-and-mark-a-range) is 1/60 of a second. At 30 fps, two ticks cover one frame of exported video.

## Select and organize layers

| Action | Shortcut |
| --- | --- |
| Add an object | `key:Shift` + `key:A` |
| Select an object behind another | Click again at the same spot in the viewer |
| Add or remove one object | `key:Ctrl` + click in the viewer or timeline |
| Add or remove a canvas layer | `key:Shift` + click, then release the mouse |
| Move horizontally or vertically on the canvas | `key:Shift` + drag one selected layer |
| [Crop a canvas layer](controls.html#crop-and-edges), including a scene or camera | Hold `key:Alt` before dragging an edge or corner |
| Adjust a crop more slowly | Hold `key:Shift` during a crop drag |
| Select consecutive layers | Click the first name or bar, then `key:Shift` + click the last |
| Rename the selection | `key:F2` |
| Copy or cut selected objects | `key:Ctrl` + `key:C` or `key:Ctrl` + `key:X` |
| [Paste in this scene](layers.html#copy-layers-to-another-scene) at the playhead | `key:Ctrl` + `key:V` |
| Paste at the original scene times | `key:Ctrl` + `key:Shift` + `key:V` |
| Duplicate the selection | `key:Ctrl` + `key:D` |
| Put selected layers in a folder | `key:Ctrl` + `key:G` |
| Open actions for the selected layer | `key:Shift` + `key:F10` |
| Delete selected layers | Select the layer names, then press `key:Delete` |

## Cut and trim clips

| Action | Shortcut |
| --- | --- |
| Cut wherever you click | `key:C` to switch to Scissors |
| Return to selection | `key:V` or `key:Esc` |
| Split selected layers at the playhead | `key:Ctrl` + `key:B` or `key:Ctrl` + `key:K` |
| Split unlocked 2D and audio clips at the playhead | `key:Ctrl` + `key:Shift` + `key:B` |
| Delete selected picture clips and close the gap | `key:Ctrl` + `key:Shift` + `key:D` |
| Trim selected starts to the playhead | `key:Q` in **2D canvas** |
| Trim selected ends to the playhead | `key:W` in **2D canvas** |
| Move the cut between two clips | `key:Shift` + drag their shared edge |
| Change which part of the source plays inside a clip | `key:Alt` + drag the picture clip |
| Turn snapping on or off | `key:N` |

## Edit keyframes

| Action | Shortcut |
| --- | --- |
| Show animated properties or return to compact rows | `key:U` |
| Include changed values without keys | `key:U` twice quickly |
| Adjust a number precisely or quickly | Hold `key:Alt` for smaller changes or `key:Shift` for larger ones |
| Add or remove a keyframe at the playhead | Select a property and press `key:K` |
| Jump to the previous or next keyframe | `key:J` or `key:L` |
| Copy selected keyframes | `key:Ctrl` + `key:C` |
| Cut selected keyframes | `key:Ctrl` + `key:X` |
| Paste keyframes | `key:Ctrl` + `key:V` |
| Move selected keys by one tick | `key:Alt` + `key:←` or `key:Alt` + `key:→` |
| Move selected keys by ten ticks | Add `key:Shift` to the previous shortcut |
| Delete selected keyframes | Select their diamonds, then press `key:Delete` |
| Keep the current value and remove all keys for a property | Select the property name, then press `key:Delete` |

## Type and move through menus

While you edit a text field, the keyboard acts on that text. Press `key:Ctrl` + `key:Z` to undo your typing. When you finish editing, Undo goes back to the project history.

| Action | Windows shortcut |
| --- | --- |
| Move the caret a word at a time | `key:Ctrl` + `key:←` or `key:→` |
| Select as you move | Hold `key:Shift` with an arrow key |
| Delete the previous or next word | `key:Ctrl` + `key:Backspace` or `key:Ctrl` + `key:Delete` |
| Start a new line in a text layer | `key:Enter` or `key:Shift` + `key:Enter` |
| Insert a syllable break in a lyric | `key:Ctrl` + `key:Space` while typing |
| Apply a multiline edit | `key:Ctrl` + `key:Enter` |
| Switch menu headings when the search field is empty | `key:←` or `key:→` |
| Open a highlighted submenu | `key:Enter` |
| Go back one level | `key:Esc` |

Hold an arrow to keep moving. In the timeline, the left and right arrows step through time. With the pointer over the timeline, the up and down arrows move through visible layers and expanded properties.

## Move around a scene

In **2D canvas**, use the wheel to zoom and drag with the middle mouse button to pan. In **3D scene**, `key:W` depends on whether you’re holding the right mouse button.

| 3D action | Shortcut |
| --- | --- |
| Look around | Hold the right mouse button and move the mouse |
| Fly forward, left, back or right | Hold the right mouse button and use `key:W` `key:A` `key:S` `key:D` |
| Fly up or down | Hold the right mouse button and use `key:E` or `key:Q` |
| Orbit | `key:Alt` + drag |
| Frame an object | `key:F` or double-click the object’s row |
| Move an object | Release the right mouse button and press `key:W` |
| Rotate an object | `key:E` |
| Move parallel to the screen | `key:Shift` + drag the center of the Move handle |
| Snap a 3D transform | Hold `key:Ctrl` during the drag |
| Fine adjustment in 3D | Start dragging a handle, then hold `key:Alt` |
| Aim a light or adjust its settings | Select the light, then `key:E` to aim or `key:R` for settings |
| Use a scripted object’s 3D controls, when available | `key:T` |
| Scale an object | `key:R` |
| Show or hide model bones | `key:B` |

## Review a shot

| Action | Shortcut |
| --- | --- |
| Mark the current time | `key:M` |
| Pin a point in the picture | `key:Shift` + click in [Preview](pins.html) |
| Open review pins | `key:Shift` + `key:M` |

## Search the documentation

Press `key:/` or `key:Ctrl` + `key:K` on this site. Choose a result with the arrow keys, then press `key:Enter`. Press `key:Esc` to close search. To inspect a screenshot, click it to enlarge it. Click the image again to see it at its original size.

::links|commands|workspace|layers

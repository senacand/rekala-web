# Captions and timed lyrics

A caption is a text layer that also appears in the **Captions** list. Its strip on the timeline sets when it appears and disappears. You can animate the words inside that strip.

Use the list for spoken lines and lyrics. Leave titles, credits and signs as ordinary text if you want to keep them out of the subtitle file.

## Add a line

1. Open **Text → Captions** and move the playhead to the first word.
2. Choose **+ Caption**. Enter the words, then drag the end of the strip to the end of the line.
3. Play the line once. If you run out of time to read it, shorten the wording or leave it up until just before the next line.

If you have a subtitle file, [import it](canvas.html#import-subtitles) and choose where its timestamps begin on the timeline. Rekala Studio accepts SRT, VTT and LRC files. For text already on the timeline, select the layers and choose **… → Mark as captions** in the Captions list. **Remove from captions** leaves the layers and their animation in place.

## Correct several lines together

Click a line to go to it. Use the pencil on the right to edit its words. Hold `key:Shift` to select a range or `key:Ctrl` to pick individual lines.

To find and replace text across captions, type the words into **Find words**, then choose **… → Select listed captions**. Check the selection before choosing **Find and replace…**. Capitalization matters.

| If you want to… | Choose from **…** |
| --- | --- |
| Move the selected lines earlier or later | **Shift timing…**. Enter a negative number of [ticks](timing.html) to move earlier or a positive number to move later. The animation moves with the text. |
| Apply the same formatting to all selected lines | **Browse styles**, then choose a [text style](canvas.html#try-a-style). |

For example, at 60 ticks per second, `-30` moves the selection half a second earlier and `15` moves it a quarter of a second later.

## Time a lyric

**Word timing** creates keyframes that highlight or reveal words as they’re sung. You can time individual syllables without adding spaces to the displayed text.

1. To time a word in parts, place the cursor between syllables and choose **Syllable break** or press `key:Ctrl` + `key:Space`. For example, the editor shows `Day¦break` for two separately timed syllables. The divider disappears in the video and exported subtitles.
2. Place the playhead at the start of the vocal. In the text Inspector, open **Motion → Word timing…**.
3. Choose a timing method. **Evenly to end** spreads the words over the remaining strip. **Beat markers** uses the next [marked beats](beat.html), one per word or syllable. If the choice is disabled, check how many marks fit before the end of the line.
4. Choose how the words should appear. Play the line and listen for the beginning of each syllable.

| Animation | Result | Property to edit |
| --- | --- | --- |
| **Highlight current word** | Only the word being sung has the accent color. | **Karaoke** |
| **Highlight word by word** | The accent color stays on earlier words as the singer continues. | **Karaoke** |
| **Show word by word** | The rest of the line stays hidden until it’s sung. | **Reveal** |

To delay a word or syllable, drag its [keyframe](keyframes.html) to the right. The previous highlight or reveal stays in place until that key. If you change the number of words later, remove the old timing keys before applying a new pattern.

## Save subtitles separately

Open **Text → Captions → Export** in the scene you want to deliver. Leave **Include nested scenes** on to include captions from the scene clips you’ve placed here. Check where those clips start and end. A trim can shorten the first or last subtitle.

Use **SRT** for ordinary subtitles or **VTT** for a web player. **LRC** stores line starts and joins line breaks, which suits many lyric players. These files carry the words and their timing. To keep the typeface, color and moving highlights, [export the video](export.html) with the text visible.

::links|canvas|beat|keyframes

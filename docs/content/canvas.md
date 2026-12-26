# Text, images and shapes

Layers on the **2D canvas** keep their position in the frame when a camera moves. Use the canvas for titles, subtitles and graphics that should stay on screen. To make an image or text respond to the camera’s position and angle, place it on a [3D surface](placements.html).

Use [Puppet pins](puppet.html) to hold one part of a layer in place while you animate another.

## Choosing a layer

| For this part of the picture | Use |
|---|---|
| A title you can reword later | **Text**. The words and type settings stay editable. |
| Timed dialogue | A subtitle file. Each cue becomes text you can adjust. |
| A character drawing, logo or photograph | An image from **Assets**. Transparent regions reveal lower layers. |
| A background or caption box | A **Solid**. Change the color and corners in the Inspector. |
| A circle, oval or ring | An **Ellipse**. Change its width, height and ring width. |

The middle of the canvas is **X = 0, Y = 0**. Increasing X moves the layer to the right. Increasing Y moves it up. See [2D controls](controls.html) for units, crop coordinates and color settings.

## Add a title

1. Open a scene, select **Text** in the left panel and click **Add text**.
2. In the Inspector’s **Text** tab, click the line with the pencil icon. Enter your text. Press `key:Enter` to start a new line, or paste several lines at once. Choose **Apply** or press `key:Ctrl` + `key:Enter`. All lines belong to the same layer.
3. Drag the title in **2D canvas** to place it. Use the corner handles to resize it. Turn on **Guides** above the picture to check alignment.

To look more closely, scroll over the canvas to zoom and drag with the middle mouse button to pan. These controls only change your view. Drag the title itself to change its position in the exported picture.

Double-click a title on the canvas to change the words. If several layers overlap, select the title in the timeline and click its words in the Inspector.

## Try a style

With a title selected, click a card in the **Text** library. The preview changes, and you can still edit every setting in the Inspector. A card applies to the selected text layers. To keep the old title and add a new one, right-click a card and choose **Add as new text**.

::image|type-library|The Text library on the left shows previews of Subtitle, Clean, Charcoal and other styles. The Inspector on the right shows the selected font and layout.|The Text panel holds the styles you can reuse. The Inspector controls the selected title.

| Inspector tab | Use it to |
|---|---|
| **Text** | Edit the wording, change font or weight, wrap a long line and set the line spacing. |
| **Style** | Change the fill, gradient, outline, shadow, glow and background separately. Click a color swatch for a picker. |
| **Motion** | Choose a [motion preset](motion.html) or [time the words to the vocal](captioning.html#time-a-lyric). |
| **Layer** | Position, crop or tilt the title. Add an effect to the whole layer. |

To reuse a style, select a text layer, adjust its **Style** settings and choose **Save style**. Name the style. To apply it, select one or more text layers and click the new card. Clear **Use preset font** to keep each layer’s typeface. Removing a saved style leaves existing layers unchanged.

::alias|keep-two-halves-of-a-lyric-visible
## Time text layers separately

Lines in one text layer share the same start time, end time and position. Use separate layers to control when and where each part appears.

1. Select a text layer and press `key:Ctrl` + `key:D` to duplicate it. Press `key:F2` to rename the copy.
2. Edit the text and position of the new layer.
3. Drag the edges of each layer’s bar to set its start and end times. Both layers are visible where their bars overlap.

To show the same text several times in the same place, use [Visible keyframes](keyframes.html#bring-something-back-after-it-disappears) on one layer.

## Import subtitles

Open the timeline you want to caption. Choose **Text → Captions → Import** and select a UTF-8 SubRip (`.srt`), WebVTT (`.vtt`) or timed lyric (`.lrc`) file. Choose where the file’s clock starts.

| Choose | Use it when… |
| --- | --- |
| **From project start** | Your timestamps match the entire video. |
| **From playhead** | Your timestamps start at zero for a section. Move to the beginning of that section first. |
| **From scene start** | Your timestamps refer to the beginning of a nested scene. This option appears while editing a scene clip. |

Each subtitle becomes a text layer. Rekala Studio trims the subtitles to the open range. Check the first and last lines if you imported them inside a shortened scene clip.

Open [Captions and timed lyrics](captioning.html) to correct several lines together or save a subtitle file for a video player.

## Choose a font

Select a text layer. Click **Font family** just below **Text** in the Inspector. Type part of a name to narrow the list. Click a row to use that typeface.

| Where you’ll edit | What to choose |
|---|---|
| On this computer | **Device** lists installed families. Rekala Studio saves the name. |
| On another computer too | Choose **Import font…** and pick a TTF or OTF file you can include in the project. You can reuse it under **Project**. |
| On a computer missing the chosen font | Rekala Studio uses Segoe UI and keeps the requested name. Install the font or choose a replacement, then check the line lengths. |

::image|typefaces|The Font family chooser shows a search box, Import font and a sample beside each family name.|Type in the search box to find a family. The sample beside each name shows the shape of letters and numbers.

If the words shrink on a long line, widen the text box or put a line break between phrases.

If you see boxes in place of letters, try a font that includes the characters you need. Check a line that contains all the writing systems you plan to use.

**Tracking** changes the space between letters. **Line spacing** changes the gap between lines. Check the longest line and any accented characters at the size you’ll export. If a variable font looks wrong, try a file for one weight, such as Bold.

For hand-drawn type, import a single-page BMFont text file (`.fnt`) with its PNG sheet beside it. Rekala Studio packages the letters into an `.rekalafont` file. Choose that font on a text layer to adjust the letters, arc and variation. For one painted word, a transparent PNG is often simpler.

## Place a picture

Drag an image from **Assets** onto the canvas. Drag inside its rectangle to move it. To crop part of a layer, hold `key:Alt` and drag an edge. For a circular crop, start with a square and set **Corner radius** to `1`.

::alias|make-a-chat-bubble
## Add a background to text

Use the text layer’s **Style** tab for a background that follows the text. For independent control over the shape and size, add a separate **Solid** layer.

1. Choose **Add → 2D layer → Solid**. Drag the new row below the text layer.
2. Resize the solid to surround the text. Adjust **Corner radius** to round its corners.
3. To make one corner less rounded, choose **Bottom left** or **Bottom right** under **Small corner**. For example, this lets you give a caption the shape of a chat bubble.

To move both layers as one, select them and choose [Create scene from selection](scenes.html#make-a-scene-from-a-selection). Open the new Scene and set **Background opacity** on **Scene Output** to `0` so the layers below it remain visible. In a narrow Inspector, the label reads **BG opacity**.

## Check a cutout

Put a solid of a different color under your image so you can see any unwanted edges. On the image, set **Source** to **Original** to use the transparency saved in the file.

For a black-and-white image that defines the shape of a cutout, choose **Luma mask**. White areas show the layer color and dark areas become transparent. Use **Invert** to swap them. Remove the test solid when you’re done.

::links|controls|stack|keyframes

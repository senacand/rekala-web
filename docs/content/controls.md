# 2D controls

Select text, a shape or a piece of footage to see its properties in the Inspector. The controls below apply to ordinary canvas layers. A [camera output or feed](camera-controls.html#output-rectangle) uses a different coordinate system.

## Position and size

The center of the canvas is **X = 0, Y = 0**. Increasing X moves a layer right. Increasing Y moves it up. The top edge is at Y = 1 and the bottom edge is at Y = −1. The left and right edges depend on the canvas shape. On a 16:9 picture, X runs from about −1.78 to 1.78.

A height of 1 covers half the picture at **Scale** 1 and **Depth** 0. Width and height set the layer’s shape. Scale changes both together. Positive depth makes the layer look farther away. Use the [row order](stack.html) to change which layer is in front.

::fields|text|visible x y z width height scale rx ry rz|ranges

Rotation Z turns the layer on the page. Rotation X or Y tips it away from you. For a surface that other 3D objects can pass in front of, see [Canvas layers and 3D surfaces](placements.html).

## Arrange

Open **Transform → Arrange** on a canvas layer. **Fit to frame** keeps the whole image visible. **Fill frame** covers the frame and crops any parts that extend past its edges.

| Command | Result |
|---|---|
| **Fit to frame** · **Fill frame** | Centers the current crop and scales it. Both return the layer to a flat, unrotated position at zero depth. Fill is unavailable for text. |
| **Center** | Moves the layer’s origin to the middle of the frame. |
| **Reset rotation and depth** | Removes tilt, rotation and depth. |
| **Flip horizontal** · **Flip vertical** | Mirrors the image inside its current crop. |
| **Reset crop** | Restores all four source edges. |
| **Place behind** | Puts the graphic behind a [3D object or render layer](stack.html#put-a-graphic-between-3d-objects) in a camera. |

## Color and blending

Red, green and blue together set the color of a drawing or the tint of an image. Set all three to 1 to keep an image’s original colors. Opacity 0 makes the entire layer transparent. A visible layer with zero opacity still has a position and a time range.

::fields|text|r g b opacity blend

**Normal** draws the layer over the picture below. **Add** brightens the picture, **Subtract** removes color and **Multiply** darkens it. For example, black in an Add layer leaves the picture below unchanged. White has the same effect in Multiply.

## Crop and edges

The crop values mark the edges you keep in the source picture. Here the origin is the **top left**. The right and bottom edges start at 1. For example, to keep the middle half of an image horizontally, set **Crop left** to 0.25 and **Crop right** to 0.75.

In **2D canvas**, select the layer, hold `key:Alt` and drag a side or corner. A green line marks each edge you’ve cropped. Drag out again to restore part of the image. For a finer adjustment, hold `key:Shift` during the drag.

To slide the entire crop window, open **Crop & mask → Crop**, drag inside the rectangle, then press `key:Enter`. **Reset crop** reveals the whole layer. On a [camera or feed](camera-controls.html#crop-the-output), cropping affects just that output. Cropping a nested scene affects just that placement.

::fields|image|clipLeft clipTop clipRight clipBottom flipX flipY round feather

**Corner radius** at 1 turns a square into a circle and a wide rectangle into a pill. **Feather** makes the layer fade towards its edges. On a solid, **Small corner** lets you keep one corner sharper than the others. To turn a filled ellipse into a ring, reduce **Ring width**.

::fields|solid|shortCorner

::fields|ellipse|thickness

## Text

The **Text** tab controls the typeface and the lines of text. **Fit** sizes the letters to the space available. For captions that stay the same size across shots, set **Font size** to a number and give the longest line enough room. A size of `54` uses the same fraction of the picture height at 1080p and 4K.

::fields|text|fontSize weight italic underline strike align capital wrap spacing leading arc

### Color and depth

The **Style** tab gives each part of the lettering a color. Set **Fill opacity** to zero to leave an outline. Lower the layer’s **Opacity** to fade the whole title, including its shadow and background.

::fields|text|fillOpacity gradient gradientAngle endR endG endB stroke backR backG backB

Use **Shadow** to separate the letters from a bright image. Blur softens the shadow. A **Glow** extends in all directions.

::fields|text|shadow shadowX shadowY shadowBlur shadeR shadeG shadeB glow glowSize glowR glowG glowB

A **Text box** adds a background. The padding follows the line height, so a larger font also gets more room at the edges.

::fields|text|plate round padX padY boxR boxG boxB

### Reveals and highlights

Under **Motion**, animate **Reveal** to make text appear or **Karaoke** to change its color as it plays. **Current only** returns earlier words to their original color. For an example with a held note, see [Time a lyric](captioning.html#time-a-lyric).

::fields|text|readUnit letters softness highlight currentOnly accentR accentG accentB

## Image and video channels

**Original** keeps the picture and its transparency. **Ignore alpha** makes the picture opaque. A mask uses one channel of the file to decide which parts of the layer color you can see. **Luma mask** uses brightness. White areas show the layer color, black areas become transparent and gray areas are partly transparent.

::fields|image|channel invert

**Invert** reverses the colors of an ordinary image. For a mask, it switches which parts are transparent.

## Inside a camera

**Composite in** puts a graphic on the canvas or inside a camera. **After layer** applies inside the camera. A value of −1 draws the graphic behind objects on render layer 0. A value of 0 puts it in front of them. The camera choices depend on the cameras in the scene.

::fields|text|afterLayer

::links|stack|animation|camera-controls

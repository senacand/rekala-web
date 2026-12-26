# Sets

A **Set** is a reusable 3D environment. You can use the same Set in several [Scenes](scenes.html), each with its own cameras and 2D layers.

Each time you add a Set to a Scene, you create a **placement**. You can move or trim each placement independently. Changes to objects, lights or animation inside the Set apply to every placement.

::alias|set-scene-or-folder
## Set or Scene?

| Type | Purpose |
| --- | --- |
| **Set** | Build a 3D environment to reuse across Scenes. Its objects and lights share the Scene’s 3D space. |
| [Scene](scenes.html) | Compose a video or a shot. You can frame the environment with a camera, add 2D overlays and mix audio. |

A Set has no camera, 2D canvas or soundtrack. A Scene can also be entirely 2D, with no camera.

## Make a Set

1. In the library, choose **Sets → New Set**. Enter a name and choose a duration for the Set’s timeline.
2. Press `key:Shift` + `key:A` to add objects and lights. You can also place another Set inside this one.
3. Open the Scene where you want to use the Set. From **Sets**, drag the Set into the 3D view. To choose when it appears, drag it onto the timeline instead.
4. Add or position a camera in the Scene. Switch to **2D canvas** to see the camera’s picture.

To reuse objects already in a Scene, select the objects and lights on its timeline. Leave cameras and canvas overlays out of the selection. Right-click and choose **Create Set from selection**.

To use a Set in another project, right-click it in **Sets** and choose **Export package…**. The [package](packages.html) includes the files the Set needs.

::alias|what-belongs-in-the-scene
## How a Set appears in a Scene

**Surfaces.** For a flat surface, add a **Plane** and adjust its width and height in the Inspector. Use **Floor** if you need thickness.

**2D layers.** Inside a Set, text, images, videos and nested Scenes appear on [3D planes](placements.html). They move in and out of view as the camera moves. For an overlay that stays in the same place on screen, add it to the Scene’s **2D canvas**.

**Lighting.** Lights in a Set can illuminate other objects in the Scene. **Set preview** controls the ambient light while you edit the Set. The Scene supplies its own ambient light when you view it through a camera.

## When does a Set repeat?

A Set’s timeline determines the length of one loop. If a placement lasts longer, the animation repeats until the placement ends. For example, a four-second Set placed for ten seconds plays twice in full, then repeats the first two seconds.

| To change | What to do |
| --- | --- |
| The loop length for every placement | Choose **Edit Set**, click the Set name above the timeline and choose **Set duration…**. Each placement keeps its start and end times. |
| How long one placement appears | Drag the edge of its layer on the Scene’s timeline. |
| Where one placement starts in the loop | Select the placement and change **Parameters → Loop offset** in the Inspector. |

::alias|try-two-copies-of-one-set
## Example of linked placements

In this example, two Scenes use the same animated Set. You’ll change the timing of one placement, then change the color of an object in both Scenes.

::preview|duet

The video above uses the same Set three times. The first shot shows two placements side by side. The close-up uses a third placement in a different Scene.

::download|Duet.zip|Download the example project|One Set in two Scenes · 4 seconds

Extract the ZIP, choose **File → Open project** and select the **Duet** folder. In the **Scenes** tab, the main Scene named **Duet** plays **Wide** for two seconds, then cuts to **Detail**.

### Change one placement

1. In **Scenes**, open **Wide**. The layers **Left** and **Right** are two placements of the Set named **Bounce**.
2. Select **Right** on the timeline. In the Inspector, **Parameters → Loop offset** is set to 30 [ticks](timing.html#reading-the-clock). That starts the right ball halfway through its one-second bounce.
3. Set **Loop offset** to `0` and play the Scene. The two balls now land together.
4. Undo once to restore the original timing.

::image|duet-pair|The Wide Scene with the Right placement selected and Loop offset set to 30 ticks.|Changing the loop offset on Right leaves the timing of Left unchanged.

::alias|change-every-copy
### Change every placement

Select **Right** and choose **Edit Set**, or open **Bounce** in the **Sets** tab. The Set’s timeline contains a ball, a pad and a light.

Select **Ball**. Under **Appearance**, lower **Red** or raise **Blue**. Return to **Wide**, then open the close-up Scene named **Detail**. All three placements show the new color. The **3 links** label beside **Bounce** counts those placements.

::image|duet-source|The Bounce Set viewed in 3D. Ball, Pad and Pulse each have a timeline row.|The keyframes on Ball control the bounce. The light named Pulse illuminates the pad at each landing.

::links|scenes|views|declarative

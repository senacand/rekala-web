# Pose and animate a model

Use **Transform** to move the entire model, **Bones** to pose individual joints and **Shapes** to adjust stored changes to the mesh. This tutorial includes a sample model with all three controls.

## Open the practice model

The sample model is a small music sampler named **Beat box**. You’ll animate a flexible strip on its front panel. You can also [import your own model](#import-your-own-model).

::download|Beat-box.zip|Download the sample model|Model, Rekala Look and an editable two-second scene

Extract the whole ZIP. In a new project, choose **File → Import scenes** and select **Beat box.rekalascene**. Select the **Beat box** row below **Preview camera**. The scene already has a light and a camera.

## Import your own model

If you opened the sample model, skip ahead to [Move the whole model](#move-the-whole-model).

1. In **Assets**, click **Import** and choose a GLB, VRM or FBX file. For GLB and FBX, include the textures in the file when you export it from your modeling app.
2. Select the file in **Assets**. Click **Add to scene** on the right. If your project is empty, click **New scene with object**.
3. Switch to **3D scene**. Double-click the model’s row on the timeline to see it up close.
4. Switch to **2D canvas** to check the shot. If there’s no camera in the scene, [add a camera and a light](world.html#add-3d-objects-to-a-scene).

For materials you’ve already set up in Unity, [export a preview scene with the Creator SDK](unity.html).

## Move the whole model

1. In **3D scene**, select the model’s name in the timeline. Open **Transform** in the Inspector.
2. Press `key:W` and drag the arrow labeled **Y**. Watch **Position Y** change as the model moves up or down.
3. Press `key:Ctrl` + `key:Z` to undo the move. To set an exact height, click the number beside **Position Y**, type a value and press `key:Enter`.

The following exercises use the bones and blendshapes in the sample model. Leave it at its original height. If you’re using your own model, choose controls from its rig. Some models have no bones or blendshapes.

## Bend the right side

1. At the start of the scene, select **Beat box**. Switch to **3D scene**, press `key:F` to bring it into view and press `key:B` to show the bones.
2. In the Inspector, select **Bones**. Click the bone name and choose **Right**. The **Pose** section shows the controls for this bone. You can also expand **Armature → Right** under the model in the timeline.
3. Click the diamond beside **Rotation Z**. This records the starting angle.
4. Choose **Timeline → Go to time**, enter `0.5` and click **Apply**. Set **Rotation Z** to `-29` and press `key:Enter`.

Switch to **2D canvas**. The right end of the strip should bend. If the whole box tilts, undo the edit and check that **Right** is selected under **Bones**.

## Raise a peak on the left

A **blendshape** is a change to the model that its creator saved, such as a smile. A slider controls how much of that change you see.

1. Return to the start and select **Beat box**. In the Inspector, select **Shapes**. Find **Pulse** under **Blendshapes**.
2. Set **Pulse** to `0` and click its diamond.
3. Go to `0.5` seconds and change **Pulse** to `100`.

::image|box-moved|The Beat box model with a raised peak on the left and a bent strip on the right.|Pulse raises the peak on the left. The Right bone bends the other end. Try Lift to move the whole strip.

To hold a shape over time, set its weight to the same value at both ends of the interval. For example, a character’s mouth can stay open for a sustained note, then close when you lower the weight after the note ends.

## Check a model that looks wrong

**Bones or Shapes is unavailable.** Select the file in **Assets** and check the bone and shape counts. A rigid prop may have neither. For a Unity character, include the skeleton, expose any bones hidden by optimization and check the **Skinned Mesh Renderer** before exporting again.

**The model moves correctly but the colors are wrong.** Toggle **Use material**. If the colors change, check the material names and slot numbers in **Export report.json** from the Creator SDK.

::compare|model

The left side uses the Rekala Look exported from Unity. The right uses the materials in the GLB. Watch the dial change color while the strip keeps its pose.

**The avatar stands still.** Importing a model gives you its geometry and available controls. You’ll need to [add keyframes](keyframes.html) in Rekala Studio. The avatar’s Unity animation controller, tracking, scripts and physics stay in Unity.

::links|rigs|world-controls|unity

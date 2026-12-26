# Models and animation

A 3D model can contain a surface, a skeleton, several preset shapes and materials. The parts included in the file determine which animation controls appear in Rekala Studio.

## What moves?

| Part | What it controls |
| --- | --- |
| Model transform | Position, rotation and scale of the entire model |
| Mesh | The points and faces that define its shape |
| Armature | A hierarchy of bones that moves and bends the mesh |
| Blendshape | A stored change to the mesh. Its weight determines how much of that change to apply. |
| Material | The appearance of a surface, including its color and how it reflects light |

A model can have bones, blendshapes, both or neither. A rigid prop still has a transform. Select the file in **Assets** to check its bone and shape counts.

## Posing and facial animation

Select the placed model on the timeline. In **3D scene**, `key:B` shows the bones. Choose **Bones** in the Inspector and select a joint to see its **Pose** controls. You can also expand **Armature** under the model’s timeline row. A rotation on a parent bone affects the rest of that branch.

Choose **Shapes** in the Inspector. Each slider under **Blendshapes** controls how strongly one saved shape affects the model. The shape names come from the file. Several shapes can affect the same points on the mesh. If the result looks unexpected, check the other active weights. For example, to hold a mouth shape through a sustained note, keep its weight steady and check for other keys that move the mouth.

## How materials transfer

A GLB, VRM or FBX file can bring geometry into Rekala Studio. A custom Unity material may depend on a shader and textures that the model file alone cannot reproduce. The Creator SDK can export a GLB and its material package together.

::compare|model

In the example above, drag the divider to compare the packaged material with the default GLB material. Both images use the same pose. If a model looks different after import, check the material before changing the lights.

## What stays in Unity?

The Unity animation controller, avatar tracking, physics and component scripts stay in Unity. The model’s editable bones and shapes let you animate a performance on Rekala Studio’s timeline. If you need a joint that’s missing, check the source rig and the [SDK export settings](unity.html#choose-what-to-include).

::links|models|unity|lighting

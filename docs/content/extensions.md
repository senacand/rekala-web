# Ways to extend Rekala Studio

You can import editable Scenes, add custom graphics and controls, or connect an AI assistant to the open project. Choose a method based on what you need to create and what should remain editable.

## Which file fits the job?

| What you want to share | What to use | What remains editable |
| --- | --- | --- |
| A timeline of editable layers | [Scene file](scene-format.html) | Individual layers, timing, keys and effects |
| A custom effect, graphic, environment or surface material | [Rekala Look](rekala-look.html) | The controls exposed by the shader’s author |
| A drawing, mesh, effect or transition whose behavior depends on a calculation | [Python script](scripting.html) | Script parameters and the object’s normal controls |
| A model with custom Unity materials | [Creator SDK](unity.html) | The model’s transform, exported bones, shapes and supported material controls |
| Help editing the open project | [MCP connection](collaboration.html) | The same objects and settings you use in the editor |

## How these pieces fit together

A layer keeps its own content, timing and animation when you apply an effect. Several layers can use the same effect with different settings.

For example, you can apply the [Folded note](catalogue.html#fx-pack_foldedNote) effect from the **Paper theatre** pack to several text layers. Each layer keeps its own text and keyframes. You can change the paper effect without retyping or retiming the text.

To share the editable layers across projects, export a [package](packages.html) that includes the Scene and its dependencies.

## What has to be installed?

The Windows app includes the Python runtime used by the example scripts. A script that imports additional libraries needs those libraries to be available.

To [write a Rekala Look](build-look.html), use a text editor. Rekala Studio checks the WGSL shader when you import or reload it. The [Creator SDK](unity.html#install-the-sdk) is for exporting models and supported materials from Unity.

## What changes when you edit the source?

A scene file creates editable project content at import. If you edit the file later, you can import the revised scene separately. For a script or a Rekala Look, several layers can refer to the same project asset. **Reload** updates those uses together. Preserve the IDs of controls that already have animation.

Python scripts can run code on your computer. Review the file in the project before enabling it. If you leave it off, the dependent layers stay in the timeline so you can inspect the rest of the project.

::links|recipes|scripts|build-look

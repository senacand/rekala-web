# Export a model from Unity

The **Rekala Studio Creator SDK** adds an export window to the Unity Editor. It creates an editable Scene, a GLB model and optional material data. The person opening the files in Rekala Studio only needs the exported folder.

::image|box-before|A cream sampler with a teal strip across the front, an orange dial and eight pads.|The exported Scene includes the model, its materials, a camera and a light.

To try an exported model without setting up Unity, [download the sample model](models.html).

## Install the SDK

Open the Unity project that contains the model. Check that its materials and textures display correctly there. The exporter has been tested with Unity 6 and lilToon 2.4.1.

::download|Rekala-Studio-Creator-0.10.0.unitypackage|Download the Creator SDK|Version 0.10.0 · Unity Editor package

1. In Unity, choose **Assets → Import Package → Custom Package**.
2. Select the downloaded `.unitypackage` and import the five files in **Editor**. You can [verify the download](downloads.html#verify-a-download) before importing.
3. Wait for Unity to compile. Open **Tools → Rekala Studio → Export model**.

If the menu is missing, check the Unity Console for compilation errors. If you install from [source](downloads.html#unity-creator-sdk), copy **Editor** to **Assets/Rekala Studio Creator/Editor**. Use only one copy of the exporter in a project.

## Select the model in Unity

Select the GameObject that contains the meshes and the complete skeleton. The pivot of this object becomes the origin of the model. Choose **Use selection** in the export window. Check the reported mesh and material counts. If part of the model is missing, check the selected object and click **Check again**.

## Choose what to include

| Option | When to use it |
| --- | --- |
| **Include lilToon shading and textures** | You want the exported Scene to use supported lilToon settings. The exporter adds a `.rekalalook` file. |
| **Embed base textures in the GLB** | You want the GLB to retain its base textures when used on its own. |
| **Include hidden meshes** | A hidden part of the model will appear later in your animation. |

Rekala Studio implements a subset of lilToon. Other shaders use the base color and texture from the GLB. Unity’s shader programs do not run inside Rekala Studio. For a custom shader, see [Rekala Look](rekala-look.html).

## Export and open the preview

1. Click **Browse** and select a destination outside the project’s **Assets** folder.
2. Resolve any errors in the export window. Click **Export model**, then **Show in folder**.
3. Keep the entire exported folder together. In Rekala Studio choose **File → Import scenes** and select the `.rekalascene` file.
4. Open the imported Scene in **Scenes**. Check the framing in **2D canvas** and [try a bone or a blendshape](models.html#bend-the-right-side).

The Scene refers to the GLB and the optional material file by relative path. Importing only the GLB skips the additional material setup. Each export creates a new folder, so earlier exports stay available.

## Check a toon avatar

Compare fine hair, translucent edges and eye highlights with the model in Unity. Check the lighting before adjusting the material. If a texture is missing, look for a warning in **Export report.json** and make sure that the original material still references the texture.

## Check what transfers

The exporter uses the highest level of detail, up to four bone weights per vertex and the final frame of each blendshape. The blendshapes start at their neutral values. Controllers, animation clips, particle systems, scripts and custom render passes remain in Unity. Use the imported bones and blendshapes to [animate the model](rigs.html) in Rekala Studio.

## Call the Editor API

The SDK exposes an Editor-only C# API in `RekalaStudio.Creator`. Pass the root GameObject and a destination directory to the exporter. Read the actual output folder from the result because the SDK can append a suffix if the folder already exists.

~~~csharp
var options = new RekalaStudio.Creator.ExportOptions { includeMaterials = true };
var report = RekalaStudio.Creator.StudioExporter.Check(root, options);
if (!report.Ready) {
    Debug.LogError(string.Join("\n", report.errors));
    return;
}
var result = RekalaStudio.Creator.StudioExporter.Export(root, destination, options);
Debug.Log(result.folder);
~~~

::links|rigs|rekala-look|downloads

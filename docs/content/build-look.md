# Build a Rekala Look

In this tutorial you’ll change the size of the dots in a print effect and add a **Paper brightness** slider. You need Rekala Studio and a plain-text editor. The shader is written in WGSL and saved directly in a `.rekalalook` file.

## Start with a working effect

::download|Newsprint.rekalalook|Download Newsprint|Editable WGSL effect

Save a copy as **BigDots.rekalalook**. Make sure the editor keeps the `.rekalalook` extension when you save. Open the copy in your text editor.

The first line begins with `// rekala:`. The JSON after it tells Rekala Studio which controls to display. The rest of the file draws the effect.

## Make the dots larger

Find the parameter with the ID `frequency`. Its label is **Rows per frame**. Change its default from `58` to `18`. Fewer rows fit into the same picture, so each dot takes up more space.

The default applies to a newly added effect. If the effect is already on the timeline, set **Rows per frame** to `18` in the Inspector.

## Add the slider

Insert a comma after the last entry in the `parameters` array, then add the following object before the closing `]`. Keep the entire header on one line.

~~~json
{"id":"paper","label":"Paper brightness","min":0.4,"max":1,"default":1,"step":0.01}
~~~

The editor displays **Paper brightness** and makes its value available to the shader through `param_paper()`. At this point the slider exists, but the shader still uses a fixed paper color.

## Connect the slider to the picture

Find the line that begins with `let print=`. Replace that line with the code below. It multiplies the paper color by your slider value and leaves the ink color alone.

~~~wgsl
let print=mix(vec3f(0.066,0.107,0.19),vec3f(1.,0.954,0.83)*param_paper(),coverage);
~~~

Save the file in UTF-8. You can compare it with the finished version here.

::download|BigDots.rekalalook|Download the finished effect|Large dots and an adjustable paper color

## Test your effect

1. Open the [sample animation](start.html#open-the-example). Move to three seconds.
2. Choose **Scripts → Import** and select **BigDots.rekalalook**.
3. Select **Scene Output** in the timeline, then **BigDots** in **Scripts**. Click **Add to selection**.
4. Select the effect in the timeline. Set **Mix** to `1` and move **Paper brightness** between `0.4` and `1`. The light areas should darken and brighten while the ink stays dark.

For further changes, edit the copy in the project and select **Reload** in **Scripts**. If you see a compilation error, check the header for a missing comma or bracket, then check that `param_paper()` matches the ID `paper` exactly.

## Start a different Look

Choose **Scripts → New script → Rekala Look · WGSL**. Pick the type of Look, give it a name and create it. The starter file appears in **Assets/Looks** inside your project folder. The [shader reference](shader.html) explains which inputs each type receives.

::links|rekala-look|shader|looks

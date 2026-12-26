# Edit your first scene

This tutorial uses a six-second sample animation included with Rekala Studio. You’ll edit the title, change the height of a bounce and export a video. Compare the original frame with the result below.

::targets|bounce

## Open the example

Open [Rekala Studio](installation.html#opening-the-windows-app). The example is available in projects that don’t have a Scene yet.

1. Choose **File → New project**. Name it `Practice`, check the folder and click **Create project**.
2. On the empty timeline, choose **Help → Add Daybreak example**.
3. Press `key:Space` to play the animation. Press it again to pause.

Look above the timeline at the bottom left. **At sunrise** is the name of the scene. **Daybreak** is the word you see in the picture.

> **Can’t find the example?** The Help menu offers it only when your project has no scenes. To add it to a project you already have, [download the example Scene](downloads/Daybreak.rekalascene) and choose **File → Import scenes**.

## Change the title

The title fades in, so move ahead to a point where you can read it.

1. Choose **Timeline → Go to time**. Replace the time with `2` and click **Apply**. The orange clock above the timeline should read **00:02:00**.
2. At the bottom left, click the arrow beside the **Title** folder. Select **Headline**. Its settings appear on the right in the **Inspector**.

::image|edit-title|The Headline row is selected in the Title folder. The Text field on the right contains Daybreak.|Look for the word Daybreak beside Text in the Inspector.

3. Click **Daybreak** beside **Text**. In the window that opens, click **Clear**, type `Sunrise` and click **Apply**.

The big title now reads **Sunrise**. The smaller line still reads **FIRST LIGHT** because it has its own layer.

## Make the ball bounce higher

The ball reaches the top of a bounce at three seconds. A **keyframe** stores the ball’s height at that exact time. You can change that height and leave both landings in place.

1. Choose **Timeline → Go to time**, enter `3` and click **Apply**.
2. Press `key:Ctrl` + `key:F` with your pointer over the timeline. Enter `Bouncing ball`, click **Apply** and select the **Bouncing ball** row.
3. In the Inspector, find **Transform → Position Y**. The value should be **3.33**. The solid diamond beside it means there’s already a keyframe here.
4. Click the **number**, type `4.15` and press `key:Enter`. Clicking the diamond would remove the keyframe.

::image|new-ball|At 00:03:00, Bouncing ball is selected and Position Y is 4.15. The entire ball sits above the stripes on the sun.|At three seconds you should see a gap between the ball and the top stripe on the sun.

Click **×** beside the search term to show all the layers again. Go back to `2` seconds and press `key:Space`. Watch the ball rise and land again at four seconds. If the whole path moved, press `key:Ctrl` + `key:Z` and check the time and the selected row before you try again.

## Save the project and export a video

Press `key:Ctrl` + `key:S` to save the project. You can reopen it later and keep editing the title, the ball and the other layers.

1. Click **Export video** in the upper right.
2. Choose **At sunrise** and **Full scene**. For this example, use **1920 × 1080** at **30 fps**.
3. Check the file name beside **Save to**. Click it to choose a different folder, then click **Export MP4**. When the export finishes, click **Show in Explorer**.

You should have a silent six-second video with **Sunrise** in the upper left. If the export stops before it starts, [check the media tools](fixes.html#video-or-audio-will-not-open).

To try a different change, [animate a title from scratch](keyframes.html) or [start with your own footage](media.html).

::links|manual|workspace|animation

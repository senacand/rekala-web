# Connect an AI assistant

For the best results, connect your AI app to the open project and install the Rekala Studio skill. You’ll give directions in chat and see the edits in Rekala Studio.

::assistantSetup

## Connect your AI app

Choose an AI app that supports a local **Model Context Protocol (MCP)** server over **stdio**. This lets your AI app start the server that comes with Rekala Studio on your computer.

1. Open the project you want to edit. For a first test, try the [built-in sample animation](start.html#open-the-example).
2. Open **Help → MCP settings** and choose **Connect MCP**. If you see **Disconnect**, access is already enabled.
3. Choose the option that matches your AI app in the table below. Paste what you copied into that app’s MCP settings, or run the copied Codex command in PowerShell.
4. If the tools don’t appear, reconnect to Rekala Studio from your AI app. Keep the project open in Rekala Studio.

| If your app asks for… | Choose in Rekala Studio |
| --- | --- |
| A JSON configuration with `mcpServers` | **Copy MCP config** |
| A [VS Code MCP configuration](https://code.visualstudio.com/docs/agent-customization/mcp-servers) with `servers` | **Copy VS Code config** |
| One entry for an existing list of servers | **Copy one server** |
| Separate fields for the executable and arguments | **Copy command**, then **Copy arguments** |
| A command to register the server with [Codex CLI](https://developers.openai.com/codex/mcp/) | **Copy Codex command** |

If you already use other MCP servers, keep their entries. Add the Rekala Studio entry to the list.

::alias|give-the-assistant-the-studio-skill

## Install the Rekala Studio skill

The skill teaches your assistant to build editable scenes, time cuts to the soundtrack and check the preview. Install it with the [Skills CLI](#skills-cli), the [Claude Code plugin](#claude-code-plugin) or a [ZIP file](#manual-installation). Choose one method per AI app and [connect MCP](#connect-your-ai-app) for each project.

### Skills CLI

With [Node.js](https://nodejs.org/) and [Git](https://git-scm.com/) installed, open a terminal in the folder where you work with your assistant. Run the [Skills CLI](https://skills.sh/docs/cli) and choose your AI app if prompted.

~~~sh
npx skills add senacand/rekala-studio
~~~

### Claude Code plugin

This command adds the Rekala marketplace from GitHub and installs the skill for your Claude Code user account.

~~~sh
claude plugin install rekala-studio --marketplace senacand/rekala-studio
~~~

If Claude Code reports `unknown option '--marketplace'`, run these two commands instead.

~~~sh
claude plugin marketplace add senacand/rekala-studio
claude plugin install rekala-studio@rekala
~~~

In an open Claude Code session, run `/reload-plugins` to load the skill.

### Manual installation

::download|rekala-studio-skill.zip|Download the Rekala Studio skill|Instructions, examples and tools for your assistant

1. Extract the ZIP. Find the **rekala-studio** folder with `SKILL.md` directly inside it.
2. Copy that whole folder into your AI app’s skills directory. Keep the examples, references and scripts together. If you’ve customized an earlier copy, compare the two folders before replacing it.
3. Open your AI app’s skill picker and look for **rekala-studio**. Restart the app if it hasn’t picked up the new folder.

For [Codex on Windows](https://developers.openai.com/codex/skills/), paste `%USERPROFILE%\.agents\skills` into the File Explorer address bar. Create the folder if needed. After copying, check for `%USERPROFILE%\.agents\skills\rekala-studio\SKILL.md`.

If your AI app can read files but has no skill picker, give it the extracted folder and ask it to read `SKILL.md` before working on the project.

## Check the connection before editing

Move the playhead to a moment you recognize. Select the **rekala-studio** skill in your AI app, then paste the prompt below into the chat.

~~~prompt
Use the Rekala Studio skill to tell me the name of the open Rekala Studio project, the scene I’m in and the current time on the timeline. Leave the project unchanged.
~~~

Compare the answer with the project name at the top of Rekala Studio, the scene name above the timeline and the orange clock. A match confirms that MCP is reading the right project. Check that your AI app shows the skill in use, then [ask for a draft](review.html).

The connection uses the Python program included in Rekala Studio’s **Runtime** folder. Your AI app controls what it sends to its model. Check that app’s data settings before asking it to inspect private footage.

## Ask for a first cut

Open an empty project. Tell the assistant how long the video should run, what you want to see and which media to use.

~~~prompt
Make a 12-second intro for a vinyl radio show. Model a turntable and cut between wide shots and close-ups. Animate a level meter from the music. Make the whole edit first, check the sound and pictures, then leave it open for me.
~~~

When the edit is ready, press **Play** in Rekala Studio. Double-click a Scene clip on the timeline to open it. You can adjust its layers and keyframes by hand.

To compare the first cut with another version, ask for a [project proposal](review.html#review-a-project-proposal). The Manual explains [how the assistant builds an editable timeline](declarative.html).

## If the assistant can’t see the project

- **It connects but can’t find the skill.** If you used the Skills CLI, open the same folder in your AI app. For the Claude Code plugin, run `/reload-plugins`. For a manual install, check that the path ends in `skills/rekala-studio/SKILL.md`.
- **It sees a different project.** Each connection points to one project folder. Open **MCP settings → Copy project path** and compare it with the path in your AI app.
- **It stopped working after a move.** Copy the settings again if the project folder or the app moved. Both paths matter.
- **It connects but has an old list of tools.** Reconnect to the server included with this copy of Rekala Studio. Ask the assistant to try `get_context`, `list_scenes` and `list_controls` in that order.

## Hide the connection button

Choose **File → Preferences → MCP indicator → Hide**, then **Apply**. The connection keeps working. You can still open **Help → MCP settings**.

## Disconnect

Choose **Help → MCP settings → Disconnect** to stop local access. If the assistant suggests a Python script, you decide separately whether to [enable it for this session](scripts.html#review-code-before-running-it).

::links|collaboration|mcp-tools|pins

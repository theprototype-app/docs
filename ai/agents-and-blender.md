# Recipe: Agents + Blender

Claude Code with two MCP servers, theprototype's and [blender-mcp](https://github.com/ahujasid/blender-mcp) (MIT, a separate
project), can do the Blender half of a round trip for you: *"fix the fox's armpit weights in Blender and put it back"*.

You need Blender on the same computer as Claude Code, with the blender-mcp add-on running, and a theprototype session open.

## Set it up

1. Follow blender-mcp's README: install its add-on in Blender, then connect its server in the Blender sidebar.
2. Add it to Claude Code:

    ```bash
    claude mcp add blender -- uvx blender-mcp
    ```

3. In theprototype: **Settings ▸ AI ▸ Coding agents ▸ Set up**, or Connect ▸ Invite ▸ AI agent. Create an
   invite with **Edit** and paste the MCP command it gives you:

    ```bash
    claude mcp add theprototype -- npx -y @theprototype/agent mcp '<your invite link>'
    ```

## What to ask

*Since 2.5.0* an agent can swap its file in itself: `import_asset {path, replace: <object uuid>}` keeps the object
(name, place, flows, physics) and changes the model, in one undo step. To do it by hand instead:

1. **You** press **Edit in Blender…** on the fox. `Fox.glb` lands in your downloads.
2. **Ask Claude Code**, naming the file:

    > Import ~/Downloads/Fox.glb into Blender, fix the armpit weights, and export it to ~/Downloads/Fox-fixed.glb as a GLB with
    > Custom Properties on, +Y Up and Apply Modifiers.

3. **You** drop `Fox-fixed.glb` onto theprototype and answer **Update "Fox"?**

The object keeps its flows, physics and clips, and one Ctrl+Z puts the old model back. See [Edit in Blender](https://docs.theprototype.app/edit-in-blender.md).

!!! warning "blender-mcp runs code in Blender"
    Its server lets the agent run Python in your Blender. Save your work first, and read what it plans before you allow it.

To hand jobs over from Claude on your phone, see [Agents that work together](https://docs.theprototype.app/ai/agents-that-work-together.md).

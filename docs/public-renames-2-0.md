# Public renames in 2.0

!!! warning "Draft"
    This page is a draft for the 2.0 release. It is not in the menu yet and lists only what is known so far. Names and details can still change before 2.0 ships.

Version 2.0 cleans up some names so they say what they do. There are no old-name aliases: after the upgrade, the old name stops working, and anything that used it (a saved note, a script, a prompt you reuse) needs the new name.

## Settings names

Five device settings got clearer names. Your values are not lost; only the name you use to refer to the setting changes.

| Old name | New name | What it does |
|---|---|---|
| `quality` | `quality_preset` | The graphics quality preset |
| `swap_sticks` | `gamepad_swap_sticks` | Swap the left and right gamepad sticks |
| `invert_look_y` | `gamepad_invert_look_y` | Invert the vertical look axis on a gamepad |
| `stick_deadzone` | `gamepad_deadzone` | How far a stick must move before it counts |
| `look_sensitivity` | `gamepad_look_sensitivity` | How fast the gamepad turns the view |

The gizmo style setting (`gizmo_style`) no longer accepts `auto`. Pick one of the named styles instead.

## Tool names

!!! note "Coming later"
    The AI tool renames of 2.0 are still being finished. This section will list each old tool name, its new name and any change to its fields. Until it is filled in, nothing here is final.

<!-- W3 tool renames go here: old name | new name | what changed -->

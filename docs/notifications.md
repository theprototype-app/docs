# Notifications & Notes

The top-right cluster next to your avatar holds two history surfaces: the **notification center** and the **scene-notes drawer**, plus the tools for leaving notes on objects, chatting and pinging things for everyone to see.

## Notification center

A **bell** button sits in the top-right chrome. Click it to open a dropdown listing recent notifications, newest first. When it's collapsed, a red badge shows the unread count (`9+` above nine).

Every toast the app shows (connection events, simulation start/stop, imports, warnings) is recorded here with a relative timestamp (*just now*, *5m ago*, *2h ago*, *1d ago*), so a message you missed while it was on screen is never lost. The list keeps the most recent **50** entries and survives reloads. Opening the panel clears the unread badge; **Clear all** empties the history.

Since 1.30 a message that repeats is **one entry with ×N** and the latest time; click it to see each time it arrived.
Since 1.32 reconnecting to the peer server says nothing at all; only a link that stays down for about a minute leaves
one entry here (see [The status dot](connection.md#the-status-dot)).

The center is a read-only log. Connection requests are actioned from the toast itself (see below), not from here.

## Toasts

Toasts pop up briefly for feedback: the outcome of something you did (*Saved*, *Copied*, *Exported…*). Since 1.32 a
question that needs your decision, such as *Delete flow* or *Restore previous session?*, is a
[dialog](interface.md#dialogs) instead of a toast. Two things are worth knowing:

- **Ordinary toasts sit *below* modals**, so an open Settings or Modules dialog is never blocked by a transient message.
- **Connection requests and approvals stay on top**: a peer asking to join is always visible, even over a modal.

Plain messages auto-dismiss after a few seconds; ones with a button (like a connection request) linger longer. At most **three** toasts stack at once (four before 1.30); when more arrive, a **+N more…** button under the stack
shows how many are hidden and opens them in the Connect drawer's **Toasts** tab; they are in the notification center
too.

### Undo after Clear, Delete, Remove

**Clear scene**, **deleting the selection**, **removing a module** and **Reset all settings** happen at once, and a
toast offers **Undo** for about 8 seconds; a thin bar shows the time left. Undo puts back exactly what was there: for
everyone in the session (the scene and its objects), or on this device (modules, settings).

![The toast after clearing the scene: 3 objects cleared., with Undo, and the thin bar along its bottom draining for the time the offer lasts. 1: Undo.](img/notifications/undo-toast.webp){ .shot width="416" height="82" loading=lazy }
/// caption
A toast with Undo, after clearing the scene.
///

<div class="shot-key" markdown>
1. **Undo** puts back exactly what was there, for everyone in the session.
</div>

After the 8 seconds, <kbd>Ctrl</kbd>+<kbd>Z</kbd> still undoes a delete; a **Clear scene** can no longer be undone.

## Scene notes

Notes are little pinned comments you can attach to any object (feedback, TODOs, labels) and they're visible to everyone in the session.

### Adding a note

Right-click an object ▸ **Add note**. The note is pinned **exactly where you clicked** on the object and follows it as it
moves. To pin a note on no object, right-click empty space in the 3D view and pick **Add note here** (*since 2.3.0*): it stays at that
spot. The card that opens has:

![Editing the note Is this door too narrow? beside the notes drawer, which groups the scene's six notes by label: art, lighting and mechanics. 1: the note being edited. 2: a label group.](img/notifications/note-card.webp){ .shot width="445" height="820" loading=lazy }
/// caption
Editing a note beside the notes drawer.
///

<div class="shot-key" markdown>
1. The **note card**: name, description, pin colour and shape, label, a saved camera view, Follow.
2. The drawer **groups** the notes by label; each group has ‹ › to step through it.
</div>

| Field | What it is |
|---|---|
| **Name** | optional: a short title shown in the drawer, on the card and in the marker's hover tip |
| **Description** | the note itself (<kbd>Enter</kbd> saves, <kbd>Shift</kbd>+<kbd>Enter</kbd> adds a line, <kbd>Esc</kbd> closes) |
| **Pin color** | a swatch for the marker |
| **Pin shape** | round, star or square (used by the pins in VR; on a desktop every note is a badge in its colour) |
| **Label** | a group name such as *mechanics* or *art*; suggestions come from the labels already in the scene; the drawer groups notes by it |
| **Camera ▸ Save camera view** | stores your current view with the note; **Update saved view** replaces it, **✕** forgets it |
| **Follow the pin when opened** | opening the note flies the camera to it and keeps following the pin as its object moves; <kbd>Esc</kbd> stops following |
| **Show to visitors in Play** | *since 1.74*: makes the note an [info point](#info-points-for-visitors) for people who play the scene |
| **Add picture** | *since 1.74*: one picture shown with the note (PNG, JPEG or WebP); **Replace picture** swaps it |

**Save** keeps it, **Delete** removes it. Notes replicate to every peer with your name attached.

**Replies.** An open note has a **Reply** box under it; replies show as a thread, each with its author and time, and
you can delete your own reply (**×**). Adding, editing or deleting a note and replying are each one
<kbd>Ctrl</kbd>+<kbd>Z</kbd>, and the undo reaches everyone in the session.

![The note Is this door too narrow? with a thread of three replies from Mia and Alex, each with its author and time, the Reply box, then Delete, Follow and Edit. 1: the replies. 2: the Reply box.](img/notifications/note-thread.webp){ .shot width="396" height="299" loading=lazy }
/// caption
A note with a thread of replies.
///

<div class="shot-key" markdown>
1. The **replies**, each with its author and time; **×** deletes your own.
2. The **Reply** box: Enter sends.
</div>

Clicking a saved note's marker opens it to read: its text, label, author and date, with **Delete**, **Follow** (fly to
the pin and keep following it) and **Edit**, which brings back the card above.

Since 1.32 an open note has **‹ ›** in its header that step through **all** the scene's notes in pin order (wrapping
round), with *n/N* showing where you are, on a computer and on a phone.

### Resolving notes

*Since 2.3.0.* A note card has **Resolve**, which marks the thread as dealt with, and **Reopen** to take it back. A resolved note says
who resolved it. Resolving reaches everyone in the session (people who join later see it too), is one
<kbd>Ctrl</kbd>+<kbd>Z</kbd>, and is saved with the scene. Every note starts as Open.

A saved scene opened with nobody connected works the same way: read the notes, answer and resolve them, and save.

**Markers.** On a desktop a note is a small badge beside its exact spot, joined to it by a thin leader line. A note that
is behind something stays visible but faded, with a dashed leader. When several notes crowd together they merge into one
badge with a count. Click it and they spread out. In VR, note pins stay on their objects while you grab and move the
world.

### The scene-notes drawer

The **Notes** button in the top-right chrome (just left of the bell) opens a right-docked drawer listing **every note in the scene**, grouped by **label**:

- Each group can be collapsed, and has **‹ ›** arrows to step through its notes one at a time, a review tour.
- Each row shows the note's name and text, which object it is on, and who wrote it. **Click a row** to fly to the note
  and open it; the pencil edits it and the bin deletes it.
- The **Open** / **Resolved** / **All** switch (on this device only) filters the list, the pins in the scene and the
  notes the card's **‹ ›** arrows step through.
- The eye button in the header **shows or hides the note pins** in the viewport (on your screen only).
**On a phone** the notes are the **Notes** tab of the bottom dock (**More ▸ Notes**; see
[The dock on a phone](interface.md#the-dock-on-a-phone)), and the dock's grab bar resizes it. Opening a note shows it as a
**page of the Notes tab**: its ‹ › step through the notes, and closing it (✕, or swiping it down) returns to the list
exactly where you left it. The note page and the list share one height, and neither covers **Play**.

![A note open as a page of the Notes tab on a folded phone: ‹ › and its place among the six notes in its header, the note's text, label and author, Reply, then Delete, Follow and Edit above the bottom bar. 1: ‹ › through the notes.](img/notifications/note-page-phone.webp){ .shot width="390" height="480" loading=lazy }
/// caption
A note as a page of the notes on a folded phone.
///

<div class="shot-key" markdown>
1. **‹ ›** step through all the scene's notes; closing the page returns to the list.
</div>

**Settings ▸ Controls ▸ Double-click to open notes** makes a single click on a marker (and the ‹ › arrows) only fly the
camera to the note, with the card opening on a double click: handy for walking through a scene full of notes without a
card in the way.

If there are no notes yet, the drawer tells you to select an object and add one from its context menu.

### Info points for visitors

*New in 1.74.* A note can be an **info point**: a short text, with a picture if you like, for people who visit your
scene in Play: a museum label, a stop on a tour, a hint in a level.

1. Write a note on any object as usual: name, text and, if you like, **Save camera view**.
2. Switch on **Show to visitors in Play**.
3. Press **Add picture** to add one picture.

In the play view (a shared play link, an embed, an exported game) an **Info points** button with the count sits in the
bottom-left player bar. It lists the points, and each one opens a card with the name, text, picture and **Show the
view**, which flies to the view you saved (not while a game is being played). The pins of info points stay clickable in
the view; other notes are not shown in Play.

- **Keyboard**: <kbd>Tab</kbd> to **Info points**, <kbd>Enter</kbd> opens the list (focus on the first point),
  <kbd>Enter</kbd> opens a point, the previous and next buttons step between points, and <kbd>Esc</kbd> closes and
  returns to the button.
- **Screen readers** hear a named button with the count, a labelled list and a labelled card.
- It works with no live session: the notes travel inside the scene file.

A note holds one
picture, made smaller to fit (longest side 960 px).

## Chat

<kbd>C</kbd> (from the 3D view) or the chat button opens the session's text chat: the **Session** tab of the Chat
window. Since 1.65 the [AI assistant](ai/assistant.md) is the window's other tab, **Assistant**. If the window is open on
the other tab, the button switches to its tab; if its own tab is showing, the button closes the window. A dot on a tab
means something new arrived there while you were on the other tab.

- **@mentions**: type `@` and a name; <kbd>Tab</kbd> takes the first suggestion. The name shows in that person's
  colour, a line that mentions *you* is ringed, and the chat button's badge turns to the accent colour.
- **Emoji shortcodes**: `:tada:`, `:+1:`, `:fire:` … turn into emoji when you send. Type `:` and a few letters for
  suggestions (<kbd>Tab</kbd> picks one); unknown codes are left as typed.
- **Unread badge**: the chat button counts the messages that arrived while the chat was closed.
- **History**: someone who joins the session sees the conversation so far. A session saved in the
  [Sessions manager](saving.md#sessions-manager) keeps its chat; an exported `.tpscene` never contains it.
- **Kept on this device** (*1.65*): the session chat is kept on this device per scene and comes back after a reload.
  The clock button opens **History**, one list for both tabs: under **People**, the chat of each scene you have been
  in on this device, this scene's first (a past scene's chat opens read only; **Back to live chat** returns); under
  **AI**, the assistant's chats. Filter with **All | People | AI**, or search. Rows this device keeps can be removed
  with the bin button.

![The chat: Mia's line that mentions Alex is ringed, the @Alex in a colour, and Alex's answer, where :+1: became an emoji. 1: the ringed line. 2: the emoji.](img/notifications/chat-mentions.webp){ .shot width="500" height="460" loading=lazy }
/// caption
In the chat, a line that mentions you is ringed.
///

<div class="shot-key" markdown>
1. A line that **mentions you** is ringed; the @name shows in that person's colour.
2. **Shortcodes** such as `:+1:` turn into emoji when you send.
</div>

## Pinging

A ping is a momentary "look here!" pulse everyone sees at once, great for pointing during a call.

- **<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+click** anywhere in the scene to ping that exact spot. (Before 1.25 this was
  <kbd>Alt</kbd>+click, which now [cycles the selection](controls.md#inside-and-behind-water).)
- Right-click the viewport ▸ **Ping here**.
- Right-click an object ▸ **Ping this object** (or **Ping selection** for several). This flashes a highlight box around the object as well as the pulse.
- In VR, click the right thumbstick (or **Tools ▸ Ping** in the radial menu) to ping where you're pointing.

Each ping carries a color and a chime. You can set your own **ping color** and **ping sound** (Ding, Chime, Pluck, Pop or Bell) so your pings are recognizably yours. Set them under profile menu ▸ **Customize Character ▸ Ping**, where **Preview** tries it out (see [Your Character](avatars.md)); leaving the color blank uses your peer color. The chime is spatial when spatial voice is on. It sounds like it's coming from the pinged spot.

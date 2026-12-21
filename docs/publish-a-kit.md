---
description: Publish a node, a system or a whole scene to the community library: the checks before a publish, licences, limits, and why a published version never changes.
---

# Publish a kit

*Since 2.5.0.* Publish a node, a set of things that work together, or a whole scene to the
[community library](community-library.md), so anyone can add it to their own scene.

<!-- 2.5.x: stranger publishing. In 2.5.0 the switch is at staff; keep this box until TP_LIB_PUBLISH=review is live, then drop it. -->
!!! note "Who can publish"
    In 2.5.0 only the ThePrototype team can publish kits. Publishing by everyone opens in a later 2.5 update. This
    page describes how it works then.

## What you can publish

| Kind | Made from | What a reader gets |
| --- | --- | --- |
| **Node** | an entry of your [My nodes](node-system.md#my-nodes) | **Add to My nodes**, **Add to scene** |
| **System** | the current selection: objects with their code nodes, scene panels, behaviours and files | **Add to scene**, **Open** |
| **Scene** | the open scene | **Open** |

## The publish panel

Publishing needs a signed-in account with a handle (see [Profiles and handles](community.md#profiles-and-handles)),
the current terms accepted, and an account at least a day old. The **Publish** panel sits next to scene publishing.
Fill in:

- **What**: this node, the selection or the whole scene;
- **Name** (up to 80 characters), **Summary** (up to 200), up to 6 **Tags**;
- **Licence**: CC0-1.0, CC-BY-4.0 or MIT;
- **Readme** (optional, up to 20,000 characters): headings, paragraphs, lists, code, bold, italic and `https:` links;
  no HTML and no images;
- **Pictures**: 1 to 6, taken on your device. You see the exact pictures before you press;
- **Version**: the next number is offered (1.0.0, then 1.0.1, 1.1.0 and so on). It must be higher than every earlier one.

Then **Publish**. Under it: "Everyone can see this kit and its code. A published version cannot be changed, only
followed by a new one."

Your first listing waits for a short look by the ThePrototype team before it is listed. After that your new listings
and versions are listed as soon as they pass the checks.

## What travels, and what never does

Only the parts a kit needs are packed, from a fixed list of fields. These never travel, whatever you select: the
values typed into panels, which panels are yours, the people in your session, chat, notes, AI chats, permissions,
invites and rejoin links, undo history, scene versions, cloud save ids and this device's settings.

A published node gets an id of its own, `by-<handle>-<listing>/<name>` (your `mine/` id never travels). Ids that start
with `by-` are only ever published nodes.

## The checks before a publish

The publish panel runs the checks and lists each finding with its fix. The same checks run when a connected AI
prepares a publish.

1. **Shape.** The kit holds only what a kit may hold: code nodes, panels, objects and files. No modules, no web pages,
   no scripts outside code nodes, no addresses the app would fetch (every file a kit uses is inside it).
2. **Keys and personal data.** The scan reads node code, panels, object names and data, the readme and the summary.
    - **Blocked**, with no "publish anyway": API keys, cloud and source-host tokens, private keys, sign-in tokens,
      addresses with a password in them, and this app's invite links, session ids and rejoin links. Remove them first.
    - **Warned**: e-mail addresses, phone numbers, home-folder paths, private network addresses and street addresses.
      Each warning needs your own tick to go ahead.
3. **Pictures and models.** Pictures are saved again without their metadata (location, device). Text inside a model
   file (`extras`, `copyright`, `generator`) goes through the same scan.
4. **Licence.** Each file with a known licence must fit the one you chose: CC0 files fit any licence, CC-BY files fit
   CC-BY-4.0 with a credit line (added for you), anything else blocks. Files with no known source need your tick
   "I made these or have the right to share them".
5. **Needs.** A kit may need official modules only.
6. **Pictures.** 1 to 6, and you see them before you press.

A connected AI can list the findings and fix them; only you can tick a warning or the right to share, and only you
press **Publish**.

### Limits

| | |
| --- | --- |
| Kit file | at most 25 MB, 400 files, 60 MB unpacked |
| Code nodes | at most 60, 100 KB each |
| Readme | at most 20,000 characters |
| File types | png, jpg, webp, ktx2, glb, ogg, mp3, wav (each must really be that type) |
| Pictures | at most 4096 px a side |
| Models | no outside links, at most 20,000 nodes, 2,000 meshes, 500 materials, 200 animations |
| Sounds | at most 10 minutes |

Fonts, svg, web pages, scripts and other files are not allowed in a kit yet.

## On the server

Every version is checked on our server before anyone can get it. If it is refused you see one sentence that says why;
fix it and publish the next version number.

## Versions never change

A published version never changes: it carries a fingerprint of its files, and every app checks the files against it
before it adds anything. To change a kit, publish a new version. You can delete a listing, but a version's number and
fingerprint stay used, so the same files cannot come back as if new.

Each version keeps its own licence. Code you publish is published under the licence you chose (see the
[terms](https://theprototype.app/terms)).

## If your kit is held or removed

A kit reported by three different people is put on hold until a moderator looks. A moderator can hide a listing,
withdraw one version, remove a kit, or stop an author's publishing. Your listing shows you the notice and the reason,
and you can ask for one review per removal. See [Report a kit](community-library.md#report-a-kit) and the
[content policy](https://theprototype.app/content-policy), which now includes **Harmful code**.

## Your data

**Download my data** includes `library.json`: your listings and their versions (see
[Your account and data](account-and-data.md#download-my-data)). Deleting your account hides your kits at once and
deletes them when the deletion finishes.

---
updated: "2026-12-16"
pagetitle: "Venues"
pageurl: "https://learn.jollify.app/writing/venues/"
pageimage: "https://learn.jollify.app/images/share-card.png"
cheatsheet: "cheat-sheet/venues/"
title: Venues
type: scene
description: How Jollify turns a floor plan into a 3D walk-through of a building.
order: 6
---

# Venues

A venue is a 3D walk-through of a real place, such as a museum, a school or a village hall.
Visitors walk round it in their web browser, or in a VR headset. You don't write a venue in
Markdown: you draw it as a floor plan, seen from above, and Jollify builds the rooms and walls up
from the plan. In Jollify a venue is a **Virtual layout**.

## Drawing the plan {#drawing-the-plan}

Choose **Insert** above the plan, pick what to draw, and draw. It stays chosen, so you can draw several,
until you choose **Select** or press Escape. Every shape you draw becomes part of the building.
**Fit to view** zooms so the whole plan shows.

**Room** draws a room with walls and a floor: drag from corner to corner. **Any shape** draws a room
of any shape: click its corners, then the first one again. **Built-in shapes** has about 40 that come
with Jollify, such as a heart, a star or an arrow: click one and it goes on the plan as a room of that
shape. **My shapes** and **Shape from a file** make a room the shape of an SVG: one you drew or uploaded
on the Assets tab, or a file. Drag it into place and use its corners to size it. **Wall** draws a wall: click along it, then double-click (or
press Enter) to finish.

**Door** makes a door or window: drawn near a wall, or the side between two rooms, it snaps across
it. **Stairs** makes a flight of stairs up to the next storey. **Model** places a 3D model (a `.glb`, or a `.gltf` with
its other files beside it in the same folder, which the venue keeps inside the model) from your files, such as a statue or a display case. **Ground** lays grass or paving under the
building.

You get a building you can walk through, with rooms joined by the doors you drew.

In a walk-through, the arrow keys or W, A, S and D walk, a drag looks round and Space jumps. On a touch screen, tap the floor to walk. The first few steps show a reminder at the bottom of the screen.

## Storeys {#storeys}

The storeys are listed on the left, starting with the ground floor. **+ Storey** adds one above the
top one, and **+ Storey below** adds one under the lowest, such as a basement or a crypt; click a
storey to draw on it, and double-click it to rename it. Stairs join a storey to the one above, so
stairs from a basement are drawn on the basement. Where they come up through the ground, the ground
opens to let them through. **Lift** draws a lift through the storeys: visitors click it and choose a
floor, and its **Properties** panel says which way the doors face and which storeys it stops at. Doors snap to 1 m wide across the wall they're drawn on,
and a selected door's **Width** widens it. With nothing selected, **This storey's height** says how tall the storey you're on is: it's how far its stairs
climb, and where the next floor sits.

While you're on a storey below ground, the scene's Overview leaves out the ground and everything
above it, so you can see what you're drawing. Walk shows the whole place, as a visitor sees it.

You get a building with more than one storey, and stairs that take visitors between them.

## Setting up each shape {#setting-up-each-shape}

Select a shape with **Select** and the **Properties** panel sets it up: every shape has a name (shown on its
card or sign), a height and how far it is raised; a room can have a roof (flat, dome, cone or glass);
stairs say which way they climb; a model says which file to show and how far it is turned.

You get rooms with their names, at the heights you chose, and models turned the right way.

## How big the plan is {#how-big-the-plan-is}

A new layout is drawn in centimetres, with a grid every half metre. **Settings…** (in the logo menu) shows the grid in metres and
how big the whole plan comes out. Tracing a plan from a drawing whose scale you don't know? Draw one thing you know the length
of, such as a wall or a room, select it, and choose **Set the scale from this…** under Properties: type how long it really is, and
the whole plan is scaled to match. The grid stays the same number of metres.

## Brick walls, tile floors and painted domes {#brick-walls-tile-floors-and-painted-domes}

A room, a shop, a wall and the ground each have a **How it looks** part in the **Properties** panel: a row for the
floor, the walls and, once it has one, the roof. A dome has two rows, because its inside and outside can differ.

- **Picture…** chooses one of the pictures that come with Jollify, or **From your files…** for your own.
- **Size across** and **Size up** say how big the picture is in real life, in metres. A picture that comes
  with Jollify fills them in for you (the red brick covers about 1 m, the floor tiles 4 m), so a brick is
  the same size on a short wall and a long one, in a square room or a round one. Make the numbers smaller
  for smaller bricks. Leave them empty to show the picture once, as you would for a painting inside a dome.
  A plan made before November 2026 may say how many times a picture repeats instead: give it a size and
  it shows the same size on every wall.
- The **colour** tints the picture, or stands alone when there isn't one.
- **Clear** puts the surface back to plain.

**Each side on its own** gives one wall of a square-cornered room its own look, so an outer wall can be
white plaster beside brick ones. A round room or an any-shape room has one look for all its walls.

You get a scene that wears them straight away, and a package carries only the pictures you used. The pictures
that come with Jollify are free to use (CC0); `textures/LICENCES.md` beside the app says where each came from.

## Fire and sound {#fire-and-sound}

Select any shape with an area, and the **Properties** panel offers these below its look:

- **Fire or smoke:** fire, smoke or sparks, rising from the middle of the shape.
- **Sound:** a sound from your files that plays at the middle of the shape, louder as a visitor comes
  nearer. **Full volume within** says how far off it stays at full volume, and **Plays** can make it play
  once rather than round and round.
- **Above the floor** lifts both of them: a flame on top of a 2 m column is 2.

The scene beside the plan shows the fire but stays silent while you work. You hear the sound in **Walk
through** and in the package, which carries the file. Browsers wait for a click or a key press before they
play anything, so it starts when the visitor first does something.

## Lights for dark rooms {#lights-for-dark-rooms}

The **Light** tool puts a light at a point on the plan. Select it to set its **Colour**, its **Brightness**, how far
it **Reaches**, and its **Height** above the floor (2.2 m if you leave it empty). A light right beside a wall burns
that wall out to white, so one nearer than half a metre is moved off it, and the **Properties** panel says so. A surface
shows three lights at most, so give a big room fewer lights with a longer reach. A light's dot is small on the
plan: its line under **On this storey** is the easy way to select it.

## Columns, trees, rocks, water and the sky {#columns-trees-rocks-water-and-the-sky}

Each of these has its own tool, and needs no file:

- **Column:** drag out from its middle. Select it to set its **Height**, its **Thickness** and its look. You
  can't walk through one.
- **Trees:** drag over the area they fill. **How many** says how many; they stand 2.5 m apart, so a small area
  has fewer, and the **Properties** panel says so. A different number under **Arrangement** places them differently.
- **Rocks:** the same, with a **Colour**.
- **Water:** drag out from its middle for a still round pool, with a **Colour**. It's a surface only, so a visitor
  can walk across it, and through trees and rocks too.

**The sky** belongs to the whole plan, so it shows in the **Properties** panel when nothing is selected. Give it a colour, or
**Picture…** to wrap a picture from your files all the way round: a wide photograph, twice as wide as it is tall,
fits best. The package carries the picture. **Clear** puts back the plain background.

## Walk round it {#walk-round-it}

The scene beside the plan has two ways to look: **Overview** shows the whole building from above
(drag to look round), and **Walk** puts you inside it at eye height.

You get a live 3D preview beside the plan, which changes as you draw.

A visitor starts in the middle of the plan, looking north. To start them somewhere else, use the **Start** tool: click
where they arrive, then Select it and set **Looks** to the way they face. A package's page takes its title from the name
of your layout.

Visitors walk with the arrow keys or W, A, S and D, and Space jumps. On a phone or tablet they push the stick at the bottom
left or tap the floor to walk, drag to look round, and press the **Jump** button on the right.

## Title, description and author in a package {#title-description-and-author-in-a-package}

The first time you choose **Export**, then **Jollify package…**, Jollify asks for the venue's details. On
**This item**: its title, a description (Jollify shows it under the title when the package is opened), the
author, a version and a language, and a thumbnail: a picture the plan uses, or one from disk. On **Package**:
the same for the `.jollify` file as a whole. **Details…** in the logo menu changes them later. They're kept
in the package only: the scene's own page still takes its title from the name of your layout.

To put the venue in a package with other documents, open its **⋯** menu on Documents and choose **Add to
package…** (see "Put several decks in one package" in the presentation guide: a package takes reports,
websites and venues too). The package keeps its own copy; **Play** in the package editor shows it.

## Slides on a plan {#slides-on-a-plan}

The only Markdown that goes with a plan is the script of a VR presentation (see the VR
presentations guide), which puts slides on platforms you draw.

```markdown
# The Victorian gallery

Toys and games from the 1800s, on the first floor.
```

You get, in a VR presentation, a platform whose card shows this heading and text.

## Start from a template {#start-from-a-template}

New ▸ Virtual layout ▸ From a template offers **Museum** and **Two storeys**; Blank starts you with
the ground and one room. Start from a template and walk round it to see what each tool makes.

<aside class="side-src" data-pagefind-ignore><p class="group"><a href="../../writing/">Writing guide</a></p><ul><li><a href="../../writing/basics/">The basics</a></li><li><a href="../../writing/presentation/">Presentations</a></li><li><a href="../../writing/report/">Reports</a></li><li><a href="../../writing/website/">Websites</a></li><li><a href="../../writing/vr/">VR presentations</a></li><li><a href="../../writing/venues/" aria-current="page">Venues</a></li><li><a href="../../cheat-sheet/">Cheat sheets</a></li></ul></aside>

---
updated: "2026-12-17"
pagetitle: "Presentations"
pageurl: "https://learn.jollify.app/writing/presentation/"
pageimage: "https://learn.jollify.app/images/share-card.png"
cheatsheet: "cheat-sheet/presentation/"
title: Presentations
type: presentation
description: How to write a presentation in Jollify, from the first slide to quizzes and charts.
order: 2
---

# Presentations

A presentation is one Markdown file: each slide starts with a heading, or after three dashes. Everything in
[the basics](../basics/) works here too. Each example below is real: in Jollify, Insert puts it in your deck at
the cursor, and the preview beside it is drawn in your deck's theme.

## Slides and sections {#slides-and-sections}

A heading starts a new slide when it is the slides' own size. With both `#` and `##` headings, a `#`
heading with no words of its own is a section, and the `##` slides under it show its name small above
their own title. If a `#` heading has words under it, the `#` headings are the slides, and a `##` stays on
the slide it is under: put three dashes before it (below) to start a new slide there.

```markdown
# Results

## Ahead on visitors

## Behind on volunteers
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#slides-and-sections-slides-and-sections){.try}


You get two slides, each with "Results" as a small label over its title.

## A slide without a heading {#a-slide-without-a-heading}

Three dashes on a line of their own start a new slide where you don't want a heading.

```markdown
## Our team

Five of us, all volunteers.

---

A quiet slide with only this sentence on it.
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#a-slide-without-a-heading-a-slide-without-a-heading){.try}


You get two slides; the second has no heading.

## The cover {#the-cover}

Put `{.cover}` after the first heading to draw that slide as the title page.

```markdown
# Summer fair 2026 {.cover}

## A day out for the whole village
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#the-cover-the-cover){.try}


You get a cover slide, with the second line as its subtitle.

## A zoom slide {#a-zoom-slide}

**Insert > Zoom slide** adds a slide of pictures, one for each section of your deck (see Slides and sections). When
you present, click a picture and the slide zooms into that section; at its last slide the deck zooms back out, and
that section is ticked. So the room can choose the order. If you only press Next, it goes through every section in
turn, coming back to the zoom slide between them, then on to the slides after them.

```markdown
## Where we're going

::: zoom
:::

# Sales

## Up 12% on last year

# Product

## Three launches
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#a-zoom-slide-a-zoom-slide){.try}


You get a slide with two pictures, Sales and Product. To show only some sections, or another order, list them:
`- Product` and `- Sales` on the lines between `::: zoom` and `:::`.

## While you present {#while-you-present}

These keys work while a presentation is on the screen. The **⋯** button in the corner has the same things, for a
touch screen.

- **→**, **Space** or **Page Down** goes on; **←** or **Page Up** goes back. A presentation clicker sends these.
- **O** shows every slide at once: click one, or pick it with the arrows and press **Enter**, to go there. **Esc**
  or **O** puts them away.
- **L** turns the laser pointer on and off: a red dot follows the mouse.
- **D** turns the pen on and off: drag to draw on the slide. **E** rubs out this slide's drawing. Each slide keeps
  its drawing until the presentation is closed; nothing is saved into it. **Esc** stops the pen or the laser.
- **C** turns live subtitles on and off: what you say appears as text along the bottom of the slides, for people
  who are hard of hearing or at the back of a noisy room. They work in Chrome, on your computer alone: nothing you
  say leaves it. They need a one-time download of about 240 MB first, so get it before your talk: **Present ▾ ›
  Live subtitles…** (or **Preferences…**).
- **B** or **.** blacks out the screen; any key brings it back.
- **S** opens the presenter view (your notes, the next slide and a timer) on a phone or tablet; on a computer it
  opens the **⋯** menu, where **Open console window** puts the presenter view in a window of its own. On a phone
  used as a remote, the presenter view's **Laser** button lets you drag a finger on the slide to move the dot on
  the big screen.
- **Read as one page**, in the **⋯** menu, shows the whole presentation as one long page, to read on a phone.

## Columns {#columns}

Put things side by side with a `columns` block holding one `column` block for each.

```markdown
## Before and after

::: columns
::: column
Paper forms, posted twice a year.
:::
::: column
One online form, open all year.
:::
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#columns-columns){.try}


You get two columns side by side on the slide.

## Big numbers {#big-numbers}

To make a few numbers the point of a slide, put a list in a `numbers` block and start each item
with the number in **bold**. Two to four read best.

```markdown
## The year in three numbers

::: numbers
- **£1.2m** Raised this year
- **312** Customers, 41 of them new
- **97%** Would recommend us
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#big-numbers-big-numbers){.try}


You get the numbers side by side across the slide, each large in the theme's accent colour, with
its caption small underneath.

## Feature cards {#feature-cards}

To put a block inside another, such as a shape inside a column, give each outer block more colons
than the one inside it. Insert ▸ Feature cards writes this for you.

```markdown
## Three things it does

::::: columns
:::: column
::: shape circle {fill=#6366f1 size=30%}
1
:::
### Works offline
Everything you need on the train.
::::
:::: column
::: shape circle {fill=#10b981 size=30%}
2
:::
### Scans receipts
Point the camera and the claim fills itself in.
::::
:::::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#feature-cards-feature-cards){.try}


You get two cards side by side, each with a numbered circle over its heading and sentence.

## Tables at slide size {#tables-at-slide-size}

A table that is alone on its slide (only a heading with it) fills the slide's width in large type.
To make any table large, put `{.large}` on the line just before it. To colour a status column, put
`{.rag}` there instead: each cell that starts with Red, Amber or Green gets that colour.

```markdown
## Where we are

{.rag}
| Project | Owner | Status |
|---|---|---|
| Website | Sam | Green |
| Hiring | Priya | Amber: two roles open |
| Launch | Jo | Red |
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#tables-at-slide-size-tables-at-slide-size){.try}


You get the table across the slide, with a coloured dot and coloured words in each status cell.

## A pull quote {#a-pull-quote}

A quote that is alone on its slide shows large, with a big opening mark. Put who said it in its
own last paragraph, and it shows small underneath.

```markdown
## What a customer said

> It took us an afternoon to move the whole team over.
>
> — Dana Reyes, Head of Operations
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#a-pull-quote-a-pull-quote){.try}


You get the quote across the slide in large type, with the name small under it.

## Fragments and builds {#fragments-and-builds}

Points that appear one at a time, a press at a time: put the list in a `fragments` block. `in=`
says how each one arrives.

```markdown
## Three steps

::: fragments
- We listen {in=fadeInUp}
- We plan {in=fadeInUp}
- We build {in=fadeInUp}
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#fragments-and-builds-fragments-and-builds){.try}


You get the heading first; each press brings in the next point, rising into place.

## A word or picture that arrives {#a-word-or-picture-that-arrives}

`in=` works on any line: a heading, a paragraph or a picture arrives on a press of its own.

```markdown
## The answer is {in=fadeInDown}

Forty-two. {in=zoomIn}
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#a-word-or-picture-that-arrives-a-word-or-picture-that-arrives){.try}


You get a slide that starts empty; the heading drops in, then the answer zooms in.

## Click to play {#click-to-play}

A click on one thing can show, hide or play another, as PowerPoint's triggers do. Give the thing to
click a name with `{#…}`, and put `when=` with that name on what it starts. Those wait for the click,
not a press, and each click plays them again.

```markdown
## Click the logo

![Our logo](https://jollify.app/images/logo-100.png){#logo}

Founded in 1998 by two engineers. {in=fadeInUp when=#logo}

Click the logo to find out. {out=fadeOut when=#logo}
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#click-to-play-click-to-play){.try}


You get the logo and the line under it; a click on the logo brings in the story and takes the hint
away. A sound can wait for the click too: `![](chime.mp3){when=#logo}` has no player on the slide,
and the click plays it. In the Designer, select the logo and use the Animate tab's **When clicked**
(Play a sound…, Show, Hide, Animate): it writes the names for you. Choose what it acts on from
the list, or with **Pick on the slide…** and a click on it in the preview. **Try it** plays what the
click does, there in the preview. **Animate** plays an animation
you recorded on the slide; on the animated thing, the Animate tab's *Plays* menu also offers
"on a click of #logo".

## 3D models {#3d-models}

Put a `.glb` or `.gltf` file on a slide with **Insert › Media…**, or write it as you would
a picture:

```markdown
![A wooden box with a hinged lid](models/box.glb)
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#3d-models-3d-models){.try}


When you present, people can drag to turn it and pinch or Ctrl+wheel to zoom, and that doesn't move
the slide on. In the Designer a click selects it instead, so you can size and place it with the Style
tab. The words in the square brackets are read by screen readers and shown when a browser can't draw
3D, so describe the model.

A `.glb` keeps everything in one file. A `.gltf` often reads other files beside it, such as a `.bin` or its
textures: put those in your files too, in the same folder, and the deck keeps them inside the model, in the
preview and in what you export. Compressed models (Draco or meshopt) work too, and an exported deck carries
what it needs to open them.

Printing and PDFs show a still picture of it. Choose your own with `{poster=box.png}`. Other options:
`{auto-rotate=20}` turns it slowly until someone touches it, and `{background=#f4f1ea}` gives it a
colour behind it. A model can also be the slide's background: see *A model behind the slide* below.

A model file can carry its own animations, such as a lid that opens. Click the model, then open the
**Animate** tab: **The model's animations** lists the ones in the file. **Try it** plays one, and the list beside it
says when it plays in the presentation: **On a press** or **When it's clicked**.

In Markdown, `steps` plays them one for each press of Next, and going back undoes the last one before it goes back
a slide. `play` with `when` plays them on a click, the next one each time. The names are the ones in the file, spelled
the same way:

```markdown
![A wooden box with a hinged lid](models/box.glb){steps="Open, Close"}
![A wooden box with a hinged lid](models/box.glb){#box play="Open, Close" when=#box}
```

## A model behind the slide {#a-model-behind-the-slide}

`![bg]` with a `.glb` or `.gltf` file puts the model behind the whole slide, turning slowly behind the words.
In **Insert › Media…**, choose the model and tick **Use as the slide's background**.

```markdown
## Made to last

![bg](models/box.glb)

Every box is cut from one oak board.
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#a-model-behind-the-slide-a-model-behind-the-slide){.try}


You get the model filling the slide behind the heading and the words, turning by itself. A click on a word
still reaches the word, and a swipe still changes slide. Words you can add after `bg`, as for a picture:

- `still`: the model doesn't turn by itself (**Turning** off in Insert › Media).
- `interactive`: people can drag to turn it when you present (**People can turn it**).
- `dim`: darkened, so light words on it read.
- `hold`: it stays for the next slides, and keeps the way it was turned.
- `left` / `right`: it fills only that half of the slide.

Printing and PDFs show a still picture of it behind the words.

## Charts {#charts}

A chart is a table in a `chart` block. The first column is along the bottom; each other column is a
set of bars, named by its heading. Insert › Chart… writes this for you, from a chart in your files
or from rows you type or paste.

```markdown
## Visitors

::: chart bar {title="Garden visitors" y-label="Thousands"}
| Year | Online | In person |
|------|-------:|----------:|
| 2024 | 12     | 30        |
| 2025 | 18     | 26        |
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#charts-charts){.try}


You get a bar chart in your theme's colours, with a key for Online and In person. The other kinds
are `stacked`, `line`, `area`, `waterfall`, `pie`, `donut` and `scatter`. A `scatter` needs a number
in the first column, because it places each dot to scale; add `joined` for a line through the dots.

## Diagrams {#diagrams}

A diagram is a process, an org chart, a timeline or a flowchart. Insert › Diagram… opens an editor
where you add the boxes; it keeps the diagram in your files and writes the block for you. To change
it later, pick it and choose **Edit diagram…**.

```markdown
## How joining works

::: diagram {title="Joining"}
{ "type": "process", "nodes": [ { "id": "a", "text": "Fill in the form" }, { "id": "b", "text": "Meet the team" }, { "id": "c", "text": "First shift" } ] }
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#diagrams-diagrams){.try}


You get three steps joined by arrows, drawn in your theme's colours.

## Formulas and music on a slide {#formulas-and-music-on-a-slide}

Insert › Formula… or Music… (with the graphics) puts one from your Assets tab on the slide you are
on, or makes a new one. Formulas and music in the basics below says how to make them, keep them and
type them.

```markdown
## The area of a circle

$$
A = \pi r^2
$$
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#formulas-and-music-on-a-slide-formulas-and-music-on-a-slide){.try}


You get a slide with the formula on a line of its own.

## Shapes and icons {#shapes-and-icons}

A `shape` block puts your words on a shape: a circle, an arrow, a star, a speech bubble or an
icon. Insert › Shape… lets you pick one.

```markdown
## Our promise

::: shape circle {fill=#f6c3cb size=46mm}
Free to all, every weekend.
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#shapes-and-icons-shapes-and-icons){.try}


You get a pink circle with the words in the middle.

### Shapes that come with Jollify

About 40 shapes come with Jollify: everyday shapes, arrows, speech bubbles, banners, stars and flowchart boxes.
They're in Insert › Shape…, on the **Built in** tab: click one and it goes in as a picture, and a copy is kept with
your own shapes. They're also on the Dashboard's Assets tab, under Shapes. A built-in shape can't be changed itself:
to change one, pick ⋯ › Duplicate on its card, then click your copy to draw on it.

The fonts that come with Jollify are on the Assets tab too, under Fonts, each one shown in itself. They're free to
use, including in work you sell, and the link on each card has its licence.

### Draw your own

To draw a shape of your own, as you would in Paint, use Draw a shape… in Insert › Shape…, or on the
Dashboard's Assets tab, New › Draw a shape… under Shapes. Press and drag to make a mark. Each mark stays
separate, so you can pick it later and move it, turn it or change its colour. Hover over a tool to see
what it does and its key. Shapes you've saved are at the top of Insert › Shape…, under **Your shapes**: click one to use it again.

**Ready-made shapes** has a heart, a speech bubble, a cloud, arrows and more: choose one, then press and drag.
**Words** turns what you type into a shape, so it looks the same everywhere: you can colour it, but not retype it.
To make one shape out of several, pick them and press **Join**. **Cut out** takes the shapes on top out of the
one underneath, so a circle on a square leaves a hole you can see through. The **Eraser** removes whole marks,
or set Rub out to **Part of a line** and it takes only what you drag across.

Save asks for a name and keeps the shape in your Assets. It goes on a slide as a picture, so it looks
the same in Present, a PDF and an exported file. To change it later, click its card on the Assets tab:
saving changes it everywhere it's used, or Save a copy keeps the one you had. You can open a shape you
uploaded the same way. Anything in its file that could run code or fetch from the internet is left out,
and the editor tells you what went. **Download a picture** gives you a PNG with a see-through background, to
use somewhere else.

## Pictures and backgrounds {#pictures-and-backgrounds}

`![bg]` puts a picture (or a colour) behind the whole slide; `![bg left]` fills the left half.

```markdown
## Spring

![bg](#2e7d32)

The garden opens on the first of April.
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#pictures-and-backgrounds-pictures-and-backgrounds){.try}


You get a slide with a green background behind the words.

If the words are hard to read over a photo, as on a cover, write `![bg dim](photo.jpg)`: the picture
is darkened and the words turn white. On a split, `![bg left dim]` darkens only the picture's half.

## Picture galleries {#picture-galleries}

To fill a slide with photos, put the pictures in a `gallery` block: they are packed edge to edge in
rows, each cropped to fill its share.

```markdown
## Made with Jollify

::: gallery
![A presentation](https://jollify.app/images/demo-deck.png)
![A website](https://jollify.app/images/demo-site.png)
![The editor](https://jollify.app/images/editor.png)
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#picture-galleries-picture-galleries){.try}


You get a mosaic of the three pictures across the slide, with no gaps between them.

## YouTube and Vimeo {#youtube-and-vimeo}

Paste a YouTube or Vimeo link as a picture and you get the video's player. Insert › Media…
(a picture, a sound or a video) takes the link and asks for a title.

```markdown
## Our film

![video: The harbour walk](https://youtu.be/dQw4w9WgXcQ)
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#youtube-and-vimeo-youtube-and-vimeo){.try}


You get the video on the slide, ready to play when you present. With no internet it shows the
video's picture with a play button instead.

## A video behind the slide {#a-video-behind-the-slide}

`![bg]` with a video link plays it silently behind the slide, over and over.

```markdown
## Welcome

![bg](https://vimeo.com/1084537)
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#a-video-behind-the-slide-a-video-behind-the-slide){.try}


You get the video filling the slide, muted and looping, behind the heading.

## Documents on a slide {#documents-on-a-slide}

A PDF, a Word document, a spreadsheet or a PowerPoint can sit on a slide, or open over the
presentation when you click it. Insert › Document… picks the file and writes the line for you. It
looks like a picture, with the document's file in place of the picture's:

- `![Q3 sales report](q3-sales.pdf)` shows the PDF's first page on the slide. Add `{page=4}` to start
  on page 4, or `{pages="4-6"}` to turn one page with each Next. The whole page shows; `{fit=width}` fills
  the slide's width and scrolls instead, for a page too small to read whole.
- `![Terms](terms.docx)` does the same for a Word document, with the same choices.
- `![Sales by region](sales.xlsx)` shows the first sheet as a table. `{sheet="By region" range=A1:F20}`
  picks one sheet and its cells; `{sheets}` shows every sheet, with its tabs.
- A PowerPoint plays inside the slide. Insert › Document… brings it in as a presentation of its own, kept
  beside this one, and writes `![Last quarter's review](import/q2-review/deck.md)`. `{slides="3-5"}`
  keeps only those slides, one with each Next.
- `{open}` on a PDF, a Word document or a PowerPoint shows a card instead: a click opens the document
  over the presentation, and Esc brings you back to the same slide. A spreadsheet always sits on the slide.
- A link, `see [the full report](q3-sales.pdf)`, opens it over the presentation too.

The words in the square brackets are the document's title, and what a screen reader says.

## One background for several slides {#one-background-for-several-slides}

Add `{.background}` to a heading to make that slide a background: its picture (or colour) stays
behind every slide after it, until the next background. Its heading is only a name and isn't shown,
and you never step to it when you present.

```markdown
## Night sky {.background}

![bg](#1e3a8a)

## Arrivals

The first coach gets in at six.

## Departures

The last one leaves at ten.
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#one-background-for-several-slides-one-background-for-several-slides){.try}


You get both slides drawn over the same dark blue, and no slide of its own for the background.

## Shapes that fill as you go {#shapes-that-fill-as-you-go}

A `progress-shape` block fills a little more on each slide, gliding there: `ring`, `pie`, `disc` (a disc that
grows), `fill` (a square filling up), `outline`, `star`, `heart`, `battery`, `thermometer`, `box` (a line round a
box) or `edge` (a line round the slide). On a background slide it stays on screen and counts through every slide
after it.

```markdown
## Countdown {.background}

::: progress-shape battery
:::

## Doors open

## Speeches

## Dancing
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#shapes-that-fill-as-you-go-shapes-that-fill-as-you-go){.try}


You get a battery that is a third full on the first slide, two thirds full on the next and full on the last.

It counts like the progress ring: a part on the first slide, full on the last. Add `from-cover` to start it empty,
or `backwards` to empty it instead (`::: progress-shape ring backwards`). Its colour is the text colour, your
accent unless you change it. In Jollify, Insert ▸ Shape ▸ Progress puts one in, and Effects in the Style panel
changes it. For one on every slide in place of the progress bar, write `paginate: battery top-left` at the top of
the presentation (Theme ▸ Page numbers and progress ▸ Shape).

Anything else can follow the progress too: click it, then Effects ▸ Follow the progress makes it move across, turn,
grow, fade in, uncover or colour in a little more on each slide. Write `progress-moves: in steps` at the top (Theme ▸
Progress moves) to make all of it change at once on each slide instead of gliding.

## Quizzes {#quizzes}

A question with choices: the first line is the question, `[x]` marks the right answer, and a line
starting with `>` explains it.

```markdown
## Planets

::: quiz
Which planet is the largest?
- [ ] Mars
- [x] Jupiter
- [ ] Venus
> Jupiter is bigger than all the other planets put together.
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#quizzes-quizzes){.try}


You get the question with three choices; when you show the answer, Jupiter is marked right and the
explanation appears.

## Quizzes with a class {#quizzes-with-a-class}

Students following the presentation on their own phones or tablets can answer a quiz themselves. They choose, add
their name if they like, and press **Send my answer**, up until you show the answer. Then their own screen says
whether they got it right. In the **Presenter view**, under the quiz, you see how many have answered and how many are
right; the room's screen shows none of it. **Results…** there downloads every answer as a spreadsheet, and **Try
again** clears that quiz's answers.

When you're signed in, **Present**'s menu has **To a class…**: it shows a class code on the screen, and students open
the address with that code from anywhere. **Class results…** lists the classes you've presented, with their answers
as a spreadsheet. Answers are kept in your account for a year.

**Export**, then **Share to Google Classroom…** posts the presentation to a class in Google Classroom. You sign in
with your school account and choose the class there. Students who open it can go through it and answer its quizzes.

## Particles {#particles}

Snow, rain, petals, feathers, confetti or bubbles falling over a slide.

```markdown
## Winter

::: particles snow
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#particles-particles){.try}


You get snow falling gently over the slide while it is shown. On a light slide, the pale
kinds (snow, rain, feathers, bubbles) turn darker so you can still see them.

To choose the colour yourself or add a soft glow, use the **Particles…** dialog, or write
them in: `::: particles snow {colour=#3366cc glow=1}`.

## Make a video {#make-a-video}

Choose **Export**, then **Video…**. You get an MP4, or a WebM in a browser that can't record MP4. Your deck plays from start to finish in the tab and your browser records it. When it asks what to share, choose this tab, and leave its sound on if your deck has any. The video is the size of the window, so make the window large first, and stay on the tab until it's done. Tick **Show speaker notes as subtitles** to have them in the picture. Stop sharing at any time to cancel.

To give slides their own time, choose **Rehearse timings** from the arrow beside Present, run through your talk, and close the window at the end. The app writes each slide's time on its heading, or you can type it:

```markdown
## Our results {data-duration=20}
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#make-a-video-make-a-video){.try}


The slide stays up for 20 seconds, shared between it and its builds. It changes how long a video or an animated picture shows the slide, and nothing when you present.

## Record yourself {#record-yourself}

To put your own voice on a video, choose **Record with my voice…** from the arrow beside Present. Tick **Show me in a circle in the corner** to be seen too, then click **Use my microphone** and choose Allow when your browser asks. The dialog shows a bar that moves when you're heard (and you, if the camera's on). Click **Start recording**: your presentation opens in a window of its own with a red **Recording** badge at the top. Talk over each slide and move on as you would on stage, playing its builds as you go. Close the window at the end.

Each slide keeps its own recording, as a file in the **recordings** folder of your files, and the app writes its name on the slide's heading, with how long you talked and when each build came. Ctrl+Z takes them out. To redo one slide, go to it and choose **Record this slide…**: only that slide is recorded, until you go on to the next, and its old recording is replaced.

**Export**, then **Video…**, then plays your recordings with the slides: your voice, you in a circle in the corner, each build when you played it, and each slide for as long as you talked. Untick **Play my recordings with the slides** for a video without them. When your browser asks what to share, leave **Also share tab audio** on, or the video will have no voice.

**Insert**, then **Screen recording…**, records a window, a tab or your whole screen (whichever you pick when your browser asks) until you click **Stop recording**, and puts the clip on the slide. It's kept in your **recordings** folder too.

## An animated picture, or pictures of the slides {#an-animated-picture-or-pictures-of-the-slides}

**Export**, then **Animated picture (GIF)…**, makes a picture that plays your deck and starts again at the end: one you can drop into a chat, an email or a web page, where a video wouldn't play by itself. It's made the same way as a video (pick this tab when your browser asks), with each slide up long enough to read, 720 pixels wide and with no sound. Speaker notes can be subtitles here too.

**Export**, then **Pictures of the slides…**, saves a picture of each slide, with all its builds shown, in one zip file: `Slide 01.png`, `Slide 02.png` and so on, the size of the window. It goes through the deck quickly, without stopping to read. Both work in Chrome and Edge.

## Speaker notes {#speaker-notes}

Notes are for you, not the audience: they show in the presenter view, and nowhere else.
The easiest way is to type them in the **Notes** box under the slide in the Designer: the app
writes them into the slide as a `::: notes` block, like this one.

```markdown
## Our results

::: notes
Thank everyone for coming. Mention the new volunteers.
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#speaker-notes-speaker-notes){.try}


You get a slide with the heading only; the notes wait in the presenter view. A short note can
also go in a comment:

```markdown
## Thank you

<!-- notes: Remind everyone about the raffle. -->
```

You get a slide with "Thank you"; the note waits in the presenter view.

## Slide transitions {#slide-transitions}

`data-transition` on a heading says how that slide comes in. Theme on the top bar sets one for every
slide.

```markdown
## Next year {data-transition="fade"}
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#slide-transitions-slide-transitions){.try}


You get a slide that fades in instead of sliding. `transition` at the top of the deck does the same
for every slide:

```markdown
---
title: Parents' evening
transition: fade
---

# Parents' evening {.cover}

## Welcome
```

You get a deck whose slides fade into one another.

## Hide a slide {#hide-a-slide}

Add `{.hidden}` to a slide's heading to skip it when you present, without deleting it.

```markdown
## Spare slide {.hidden}

Only if there is time.
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#hide-a-slide-hide-a-slide){.try}


You get a slide that stays in your document but is stepped over in the show.

## Themes {#themes}

The `theme` at the top of the deck picks its look: `plain`, `dusk`, `report`, `dark` or `cinema`,
or one of your own. Theme on the top bar changes it.

```markdown
---
title: Summer fair
theme: dusk
---

# Summer fair {.cover}
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#themes-themes){.try}


You get the whole deck drawn in the dusk theme. `accent` changes the theme's accent colour:

```markdown
---
title: Summer fair
theme: dusk
accent: "#e07a5f"
---

# Summer fair {.cover}
```

You get the dusk theme with an orange accent.

## Slide size {#slide-size}

The `aspect` at the top of the deck sets the shape of every slide: `16:9` (wide, the default), `4:3`
(squarer, for older projectors) or `16:10`. Theme on the top bar changes it.

```markdown
---
title: Staff meeting
aspect: 4:3
---

# Staff meeting {.cover}
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#slide-size-slide-size){.try}


You get slides four wide to three high.

## Page numbers and progress {#page-numbers-and-progress}

`paginate` at the top of the deck shows how far through you are: `true` puts a progress bar along
the top and the slide number in the corner, `bottom` puts the bar along the bottom instead, and
`circle` shows a ring in the corner with the slide number in it (`circle logo` puts the deck's logo in
the ring instead). The cover has no number. Theme on the top bar changes it.

```markdown
---
title: Staff meeting
paginate: bottom
---

# Staff meeting {.cover}

## Agenda
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#page-numbers-and-progress-page-numbers-and-progress){.try}


You get a progress bar along the bottom of every slide, and the slide's number in the corner after the cover.

## Title, description and author {#title-description-and-author}

The first time you **Save as**, Jollify asks for the deck's details. On **This item**: its title, a
description (Jollify shows it under the title when the package is opened), the author, a version and
a language, and its thumbnail, which is the largest picture on the first slide unless you pick another
picture from the deck or one from disk. On **Package**: the same for the `.jollify` file as a whole.
**Details…** in the logo menu changes them later. The title, description and author can also sit at
the top of the deck, and the dialog offers to write them there for you:

```markdown
---
title: Summer fair
description: A day out for the whole village
author: Parish council
---

# Summer fair {.cover}
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=presentation#title-description-and-author-title-description-and-author){.try}


You get the description and author in the page's own details, and filled in when the dialog asks.

## Put several decks in one package {#put-several-decks-in-one-package}

A **package** is one `.jollify` file holding several decks, grouped if you like, as the Jollify
app shows them. On Documents, open a deck's **⋯** menu and choose **Add to package…**: pick a
package (or **A new package**, and give it a title), the group to put it in (or **A new group…**),
and the deck's title and description in the package. The package keeps its own **copy** of the
deck, so changing the deck afterwards doesn't change the package until you choose **Update in
"…"** on the deck's ⋯ menu; **Remove from "…"** takes the copy out. Neither touches the deck itself.
When you change a deck after copying it, its card says, for example, **In Pitches · out of date**, and its Update
in "…" is in bold; the package editor shows **The original has changed** on that item, with an
**Update** button. If the package's copy has been edited too, Update asks before replacing it.
You can also start an empty one: **New** (+), then **Package**, and give it a title.
A package can hold reports, websites and venue layouts as well as decks: their ⋯ menus have
**Add to package…** too, and everything below works for them the same way.

A package has a card of its own on Documents, with its title and how many items it holds. Its
picture moves through its items' thumbnails (it stops while your pointer is on it). If none of them
has a picture, it shows its first deck's first slide instead. Its **⋯** menu
has **Rename…**, **Duplicate** (a second package with its own copies), **Download**, which makes the
`.jollify` file, and **Delete…**, which deletes the
package and the copies in it, never the decks they were copied from.

Click a package's card to open it. On the left is what it holds, in the order the Jollify app shows it;
click the package, a group or a deck to see and change its title, description and other details on
the right. They're kept as you type. **New group** makes a group (inside the one you've picked);
drag a deck or a group onto a group to put it inside, onto a deck to put it just before that deck, or
onto the package at the top to bring it out of every group (**Up**, **Down** and **In** do the same
from the keyboard); **Ungroup** takes a group away and keeps what was
in it; **Remove** takes a deck out of the package (or an empty group). **Edit** opens the package's
copy of a deck in the deck editor, with **‹** and the package's name at the top to go back: what you
change there is in the package, and the deck it was copied from stays as it was. **Play** presents
the package's copy of a deck in a new window; for a report it shows the laid-out pages, for a website
the site, and for a venue the scene to walk round, each as the package will hold it. A deck's **Thumbnail** is its cover picture (the largest
on its first slide) unless you pick another picture it uses, or one from your computer with **A picture from
disk…**; the package and each group can have a
**Thumbnail** too, picked from any of its decks' pictures or, with **A picture from disk…**, from your
computer (it goes into your files, and into the `.jollify` when you download); Jollify shows a group's description
under its heading and its thumbnail among the pictures beside the list. **Download** at the top makes the
`.jollify` file; it reuses each deck it made last time unless that deck, its details or a picture
it uses has changed since, so a second Download is quicker. Decks that use the same version of
Jetty and the same theme share one copy of each in the file, so five decks don't carry Jetty five
times.

In the Jollify app, a package in your library has **Edit** on its card on Home, and on each deck,
report, website or venue when you open it there. Edit on the card opens the whole package; Edit on one of
its items opens that item in its own editor. **Save** in the package editor, Ctrl+S in an item, and
going back to Home all keep your changes in the package in your library. **Present** on one of its
decks plays it in the app, and Esc brings you back to the editor.

On an Android phone or tablet, the Jollify app asks before anything you export or download is kept (a
package, a web page, the plain text): **Save to a file…** saves it on the device, and **Share…** sends it
to another app, such as email, Drive or a message. A PDF goes through the print screen instead, which has
its own **Save as PDF**.

Once you've clicked a row, the list has keys of its own: **↑** and **↓** pick the row above or
below, **Home** the package and **End** the last row; **Alt** with **↑** or **↓** moves the picked
row up or down in its group; **Enter** edits a deck, and **Delete** removes it (after asking) or an
empty group. **?** at the top lists them, and has a short **Tour of this page**.

Opening a `.jollify` file that holds several decks (**New**, then **Open file…**; or dropping it on Documents) makes
a package of it and opens it here, with its groups and details. Its pictures go into Files, in a
folder named after the package (**Pitches**, or **Pitches 2** if that's taken), so two packages
never overwrite each other's pictures. A deck that was saved only to play, without its
Markdown, is kept as it is, in that folder: you can move it, change its details, **Play** it as
it was saved and download it again with the package, but not edit it here. The package's and its groups' own
pictures come along too, into the same folder, and so does a deck's thumbnail that isn't one of its slides' pictures. A file with one deck opens as that deck. In Files, a
picture a package's deck uses says so: **used by Pitches ▸ Q3 review** (its thumbnail too, even one
from disk that no slide shows), and one the package or a group shows as its thumbnail says **used by Pitches**.

## Bring in a PowerPoint {#bring-in-a-powerpoint}

On Documents choose **New**, then **Import PowerPoint or Google Slides**, and pick a `.pptx` file, or drop the
file on Documents. From Google Slides, choose File → Download → Microsoft PowerPoint (.pptx) first;
from Keynote, File → Export To → PowerPoint. Then choose how it looks:

- **Keep the look**: the deck's own colours, fonts and layout, as close as a web page gets. Each
  slide's place for its words and pictures comes with it, and stays with the slide when you add,
  move or delete slides around it.
- **Use a Jollify theme**: your words, pictures and notes, laid out by the theme you pick.

Either way you get a Markdown deck you can change like any other. The **import report** under it
lists anything that didn't come across exactly; click a line to go to its slide, and **Close** when
you've read it. Under a Jollify theme, a slide with more words than the theme's layout holds is
listed as *words run off the slide*: shorten them, split the slide, or press **Import again,
keeping the look**, which makes a second deck from the same file and leaves this one in Documents.

## Bring in a Publisher file {#bring-in-a-publisher-file}

A poster, sign or notice made in Microsoft Publisher can be a presentation: choose **New**, then **Open a file…**, pick
the `.pub` and choose **Presentation**. Each Publisher page becomes a slide, the slides the shape of the pages.
**Keep the look** places each box and picture where it was; **Use a Jollify theme** gives each page's words and
pictures to the theme you pick. The import report lists anything that didn't come across, as for a PowerPoint.

<aside class="side-src" data-pagefind-ignore><p class="group"><a href="../../writing/">Writing guide</a></p><ul><li><a href="../../writing/basics/">The basics</a></li><li><a href="../../writing/presentation/" aria-current="page">Presentations</a></li><li><a href="../../writing/report/">Reports</a></li><li><a href="../../writing/website/">Websites</a></li><li><a href="../../writing/vr/">VR presentations</a></li><li><a href="../../writing/venues/">Venues</a></li><li><a href="../../cheat-sheet/">Cheat sheets</a></li></ul></aside>

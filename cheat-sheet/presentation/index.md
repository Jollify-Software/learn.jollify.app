---
pagetitle: "Cheat sheet: Presentations"
pageurl: "https://learn.jollify.app/cheat-sheet/presentation/"
pageimage: "https://learn.jollify.app/images/share-card.png"
updated: "2026-12-18"
title: "Cheat sheet: Presentations"
description: "Every example from the Writing guide's Presentations page, to print."
template: cheat-sheet
order: 2
---

# Cheat sheet: Presentations

## Slides and sections {#slides-and-sections}

```markdown
# Results

## Ahead on visitors

## Behind on volunteers
```

## A slide without a heading {#a-slide-without-a-heading}

```markdown
## Our team

Five of us, all volunteers.

---

A quiet slide with only this sentence on it.
```

## The cover {#the-cover}

```markdown
# Summer fair 2026 {.cover}

## A day out for the whole village
```

## A zoom slide {#a-zoom-slide}

```markdown
## Where we're going

::: zoom
:::

# Sales

## Up 12% on last year

# Product

## Three launches
```

## Columns {#columns}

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

## Big numbers {#big-numbers}

```markdown
## The year in three numbers

::: numbers
- **£1.2m** Raised this year
- **312** Customers, 41 of them new
- **97%** Would recommend us
:::
```

## Feature cards {#feature-cards}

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

## Tables at slide size {#tables-at-slide-size}

```markdown
## Where we are

{.rag}
| Project | Owner | Status |
|---|---|---|
| Website | Sam | Green |
| Hiring | Priya | Amber: two roles open |
| Launch | Jo | Red |
```

## A pull quote {#a-pull-quote}

```markdown
## What a customer said

> It took us an afternoon to move the whole team over.
>
> — Dana Reyes, Head of Operations
```

## Fragments and builds {#fragments-and-builds}

```markdown
## Three steps

::: fragments
- We listen {in=fadeInUp}
- We plan {in=fadeInUp}
- We build {in=fadeInUp}
:::
```

## A word or picture that arrives {#a-word-or-picture-that-arrives}

```markdown
## The answer is {in=fadeInDown}

Forty-two. {in=zoomIn}
```

## Click to play {#click-to-play}

```markdown
## Click the logo

![Our logo](https://jollify.app/images/logo-100.png){#logo}

Founded in 1998 by two engineers. {in=fadeInUp when=#logo}

Click the logo to find out. {out=fadeOut when=#logo}
```

## 3D models {#3d-models}

```markdown
![A wooden box with a hinged lid](models/box.glb)
```

```markdown
![A wooden box with a hinged lid](models/box.glb){steps="Open, Close"}
![A wooden box with a hinged lid](models/box.glb){#box play="Open, Close" when=#box}
```

## A model behind the slide {#a-model-behind-the-slide}

```markdown
## Made to last

![bg](models/box.glb)

Every box is cut from one oak board.
```

## Charts {#charts}

```markdown
## Visitors

::: chart bar {title="Garden visitors" y-label="Thousands"}
| Year | Online | In person |
|------|-------:|----------:|
| 2024 | 12     | 30        |
| 2025 | 18     | 26        |
:::
```

## Diagrams {#diagrams}

```markdown
## How joining works

::: diagram {title="Joining"}
{ "type": "process", "nodes": [ { "id": "a", "text": "Fill in the form" }, { "id": "b", "text": "Meet the team" }, { "id": "c", "text": "First shift" } ] }
:::
```

## Formulas and music on a slide {#formulas-and-music-on-a-slide}

```markdown
## The area of a circle

$$
A = \pi r^2
$$
```

## Shapes and icons {#shapes-and-icons}

```markdown
## Our promise

::: shape circle {fill=#f6c3cb size=46mm}
Free to all, every weekend.
:::
```

## Pictures and backgrounds {#pictures-and-backgrounds}

```markdown
## Spring

![bg](#2e7d32)

The garden opens on the first of April.
```

## Picture galleries {#picture-galleries}

```markdown
## Made with Jollify

::: gallery
![A presentation](https://jollify.app/images/demo-deck.png)
![A website](https://jollify.app/images/demo-site.png)
![The editor](https://jollify.app/images/editor.png)
:::
```

## YouTube and Vimeo {#youtube-and-vimeo}

```markdown
## Our film

![video: The harbour walk](https://youtu.be/aqz-KE-bpKQ)
```

## A video behind the slide {#a-video-behind-the-slide}

```markdown
## Welcome

![bg](https://vimeo.com/1084537)
```

## One background for several slides {#one-background-for-several-slides}

```markdown
## Night sky {.background}

![bg](#1e3a8a)

## Arrivals

The first coach gets in at six.

## Departures

The last one leaves at ten.
```

## Shapes that fill as you go {#shapes-that-fill-as-you-go}

```markdown
## Countdown {.background}

::: progress-shape battery
:::

## Doors open

## Speeches

## Dancing
```

## Quizzes {#quizzes}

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

## Particles {#particles}

```markdown
## Winter

::: particles snow
:::
```

## Make a video {#make-a-video}

```markdown
## Our results {data-duration=20}
```

## Speaker notes {#speaker-notes}

```markdown
## Our results

::: notes
Thank everyone for coming. Mention the new volunteers.
:::
```

```markdown
## Thank you

<!-- notes: Remind everyone about the raffle. -->
```

## Slide transitions {#slide-transitions}

```markdown
## Next year {data-transition="fade"}
```

```markdown
---
title: Parents' evening
transition: fade
---

# Parents' evening {.cover}

## Welcome
```

## Hide a slide {#hide-a-slide}

```markdown
## Spare slide {.hidden}

Only if there is time.
```

## Themes {#themes}

```markdown
---
title: Summer fair
theme: dusk
---

# Summer fair {.cover}
```

```markdown
---
title: Summer fair
theme: dusk
accent: "#e07a5f"
---

# Summer fair {.cover}
```

## Slide size {#slide-size}

```markdown
---
title: Staff meeting
aspect: 4:3
---

# Staff meeting {.cover}
```

## Page numbers and progress {#page-numbers-and-progress}

```markdown
---
title: Staff meeting
paginate: bottom
---

# Staff meeting {.cover}

## Agenda
```

## Title, description and author {#title-description-and-author}

```markdown
---
title: Summer fair
description: A day out for the whole village
author: Parish council
---

# Summer fair {.cover}
```

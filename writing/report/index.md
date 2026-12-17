---
updated: "2026-12-16"
pagetitle: "Reports"
pageurl: "https://learn.jollify.app/writing/report/"
pageimage: "https://learn.jollify.app/images/share-card.png"
cheatsheet: "cheat-sheet/report/"
title: Reports
type: report
description: How to write a printable report in Jollify, with chapters, callouts, footnotes and charts.
order: 3
---

# Reports

A report is a set of chapters, one Markdown file each, laid out as printed pages. Everything in
[the basics](../basics/) works here too. Each example below is real: in Jollify, Insert puts it in the chapter
you are writing, at the cursor, and the Pages move to it.

## Chapters {#chapters}

Each `#` heading starts a chapter. Chapters run on, one after another, so short ones share a page.
`##` and `###` headings go in the contents under it.

```markdown
# Our year

## Highlights

The harbour walks ran every weekend from April.
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#chapters-chapters){.try}


You get a chapter, listed in the contents with "Highlights" under it. To start a chapter on a new page,
choose Start on a new page in its ⋯ menu in the chapter list, or put `{.new-page}` on its `#` heading.

## A page that isn't counted {#a-page-that-isn-t-counted}

`{.uncounted}` on a chapter's heading puts it before the contents, with no page number: a welcome
or a foreword.

```markdown
# Welcome {.uncounted}

Thank you for reading our plan.
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-page-that-isn-t-counted-a-page-that-isn-t-counted){.try}


You get a page before the contents, without a page number.

## A kicker and a lead {#a-kicker-and-a-lead}

A short line with `{.kicker}` above a heading is printed small and in capitals; a paragraph with
`{.lead}` is printed larger, to open a chapter.

```markdown
Our promise {.kicker}

# Free for everyone

Every walk is free, and always will be. {.lead}
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-kicker-and-a-lead-a-kicker-and-a-lead){.try}


You get a small capital line over the heading, and a larger first paragraph.

## A callout {#a-callout}

A `callout` block is a box that stands out from the text round it, for a key fact or a warning.

```markdown
# Safety

::: callout
Wear boots: the cliff path is muddy after rain.
:::
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-callout-a-callout){.try}


You get the sentence in a coloured box. A `banner` is a strip across the page, and a `card` a
rounded panel:

```markdown
::: banner
Summer camp is back: 4 to 8 August
:::

::: card
**Volunteer of the year:** Sam, who ran the tuck shop every Saturday.
:::
```

You get a coloured banner and a card, each styled by the report's theme. `::: card dark` gives a
dark card.

## Pictures to the edge {#pictures-to-the-edge}

Add `{.bleed}` to a picture to run it out to the edges of the paper.

```markdown
![The team at the summer camp](https://jollify.app/images/logo.svg){.bleed}
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#pictures-to-the-edge-pictures-to-the-edge){.try}


You get the picture across the full width of the page, with no white margin either side.

## Text in columns {#text-in-columns}

A `columns` block flows its text in columns across the page, as in a newsletter.

```markdown
# News

::: columns
The new benches went in at the start of May, paid for by the summer fair.

Volunteers painted them in the harbour's colours, and the school chose the names.
:::
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#text-in-columns-text-in-columns){.try}


You get the paragraphs set in two columns.

## Numbered promises {#numbered-promises}

A `pledges` block around a numbered list prints each item as a big numbered box; a **bold** start
is the box's heading.

```markdown
# Our plan

::: pledges
1. **More walks.** Two a weekend from June.
2. **Better paths.** The cliff path resurfaced.
:::
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#numbered-promises-numbered-promises){.try}


You get two large numbered boxes, each with a bold heading.

## Shapes {#shapes}

Insert › Shape… puts your words on a shape, in a `shape` block. On its **Built in** tab, about 40 that come with
Jollify go in with one click, as a picture.

## A table of figures {#a-table-of-figures}

A `figures` block around a table prints it as a table of figures: no grid, the numbers lined up on
the right, the units above them.

```markdown
# Money

::: figures units="£"
| | 2025 | 2026 |
|---|---:|---:|
| Donations | 4,200 | 5,100 |
| Grants | 2,000 | 2,500 |
| **Total** | **6,200** | **7,600** |
:::
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-table-of-figures-a-table-of-figures){.try}


You get a clean table of figures with a total row under a double rule.

## Charts {#charts}

A chart is a table in a `chart` block, drawn when the report is built, so it prints sharply.
Type it as below, or Insert the example here and change the rows.

```markdown
# Visitors

::: chart line {title="Walkers each month"}
| Month | Walkers |
|-------|--------:|
| April | 120 |
| May   | 180 |
| June  | 240 |
:::
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#charts-charts){.try}


You get a line chart in the report's colours.

## Diagrams {#diagrams}

A diagram is a process, an org chart, a timeline or a flowchart. Put its boxes in a `diagram`
block, or keep them in a file and name it with `src=`, as in `::: diagram {src=assets/diagrams/team.json}`.

```markdown
# How joining works

::: diagram {title="Joining"}
{ "type": "process", "nodes": [ { "id": "a", "text": "Fill in the form" }, { "id": "b", "text": "Meet the team" }, { "id": "c", "text": "First shift" } ] }
:::
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#diagrams-diagrams){.try}


You get three steps joined by arrows, drawn in the report's colours and kept to a modest height on
the page.

## Formulas and music in a report {#formulas-and-music-in-a-report}

Insert › Formula… or Music… on the top bar puts one from your Assets tab where the cursor is, or
makes a new one. Formulas and music in the basics below says how to make them, keep them and type
them.

```markdown
# Our results

Each bed is a circle, so its area is $\pi r^2$ where $r$ is half its width.
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#formulas-and-music-in-a-report-formulas-and-music-in-a-report){.try}


You get the formulas drawn in the sentence, on the page and in the PDF.

## Footnotes {#footnotes}

Put `[^1]` where the note is called and `[^1]:` with its text anywhere in the chapter, as long as it's outside any `:::` block. The call can be inside one. **Insert > Footnote** does this for you, and gives each footnote its own number.

```markdown
# Our year

Walkers rose by half.[^1]

[^1]: From the counts at the harbour gate.
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#footnotes-footnotes){.try}


You get a small number after "half", and the note at the foot of that page.

## References {#references}

Keep the report's sources in its **References list** (in the Outline): **Import…** a file from Zotero, Mendeley, EndNote or Google Scholar, or **Type one in…**. Then **Insert > For a paper > Reference…** finds one and puts it at the cursor, with a page if you give one. You can also type it: `[@smith2020]`, `[@smith2020, p. 12]` with a page, `[@smith2020; @jones2019]` for two, `@smith2020` for "Smith (2020) says", and `[-@smith2020]` for the year only.

```markdown
# Our year

Walkers rose by half [@smith2020, p. 12].
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#references-references){.try}


You get (Smith, 2020, p. 12), linked to its entry in the list of references at the end of the report. **Report settings > References** chooses how they show (in the text, as footnotes, or numbered [1]), the style, and the list's heading, and whether it lists everything or only what's cited. **Insert > For a paper > Bibliography here** puts the list at the cursor instead of at the end.

## Numbered tables and pictures {#numbered-tables-and-pictures}

Give a table a caption and it is numbered: **Insert > Table** asks for one and writes it under the table with a label. A picture with a caption gets one too. **Insert > For a paper > Refer to…** then finds it by its caption and writes `@tbl:` and the label where you're writing.

```markdown
# Visitors

| Month | Walkers |
| ----- | ------- |
| May   | 1,200   |

Table: Walkers by month {#tbl:walkers-by-month}

Most came in May (@tbl:walkers-by-month).
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#numbered-tables-and-pictures-numbered-tables-and-pictures){.try}


You get "**Table 1.** Walkers by month" with the table, and "Table 1" in the sentence, linked to the table. Move tables around and the numbers follow.

## A paper: title, authors, abstract and numbered headings {#a-paper-title-authors-abstract-and-numbered-headings}

In **Report settings**, add the authors (a name, where they work and an email; put `;` between two places), the date
and keywords. Choose **Cover layout > No cover: the title, authors and date at the top of page 1**, and tick **Number the
headings**. **Insert > For a paper > Abstract** writes the abstract: put it first in the first chapter, above its heading, and it sits
under the title. **Insert > For a paper > Appendix** starts a chapter lettered A, B and so on.

```markdown
::: abstract
We asked forty walkers how often they walk, and what changed.
:::

# Introduction

The method is in @sec:method.

## Method {#sec:method}

## Thanks {.unnumbered}
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-paper-title-authors-abstract-and-numbered-headings-a-paper-title-authors-abstract-and-numbered-headings){.try}


You get "1 Introduction" and "1.1 Method", and "Section 1.1" in the sentence. `{.unnumbered}` leaves a heading without
a number. The contents shows the numbers too.

**New > Report > From a template > Scientific paper** starts you with all of this, in two columns, with a figure, a
table, an equation and three example references to replace with your own.

## Two columns {#two-columns}

In **Report settings**, choose **Columns > Two columns**. The chapters flow on down the columns and across the pages;
the title, the abstract and anything wide go across both. **Insert > Picture…** and **Insert > Table** then offer
**Across both columns**, which writes `.wide`:

```markdown
![A map of the routes](https://jollify.app/images/logo.svg){#fig:routes .wide}

The routes along the seafront and the cliff path. {.caption}
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#two-columns-two-columns){.try}


An equation with a label shows its number at the right, "(1)":

```markdown
$$
\Delta r = r_{\text{end}} - r_{\text{start}}
$$ {#eq:change}
```

## An index {#an-index}

Choose words in the Writer, then **Insert > For a paper > Add to index…**. They go in the index as they are, or under
the entry you type: write `routes > cliff path` to put them under "routes". On the pages they look the same as before.
**Insert > For a paper > Index here** puts the index where you're writing, on a page of its own: the entries in
alphabetical order under their letters, in two columns, each with the pages its words are on ("12, 14–16"), and each
page a link. "See" and "see also" entries are typed for now:

```markdown
The [seafront]{.ix} is the most walked route, and [the cliff path]{ix="routes!cliff path"} the least.
The [promenade]{ix="promenade" ix-see="seafront"} is the same walk.

# Index {.unnumbered .new-page}

::: index
:::
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#an-index-an-index){.try}


## A form to fill in {#a-form-to-fill-in}

**Insert > Form field…** puts a box to write in where you're writing: give it the words beside it and choose what kind
it is: a line of words, several lines, an email address, a phone number, a number, a date, a tick box, a choice (a tick
box for each answer: type the answers with a comma between them) or a signature. On paper each is a box sized for
handwriting; on screen it can be typed into.

```markdown
Full name: [ ]{.field name=full-name}

[ ]{.field type=check name=consent} I agree to take part.

Town [ ]{.field type=choice name=town choices="Felixstowe, Southwold"}
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-form-to-fill-in-a-form-to-fill-in){.try}


## A new page {#a-new-page}

`{.new-page}` on a heading starts it on a new page: on a `#` heading, the chapter; on a `##` or `###`, inside the
same chapter.

```markdown
# Costs

The summary comes first.

## The details {.new-page}

Line by line.
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-new-page-a-new-page){.try}


You get "The details" at the top of a new page.

## A coloured page {#a-coloured-page}

`page-background=` on a chapter's `#` heading colours its pages from edge to edge, and `page-color=` colours its
words. Give a colour's name or its code. A chapter in colour starts on a page of its own.

```markdown
# Welcome {page-background=#1f3a5f page-color=white}

Thank you for reading our plan.
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-coloured-page-a-coloured-page){.try}


You get a navy page with white words, and the chapter after it starts on a new page.

## A video {#a-video}

Paper can't play a video, so a YouTube or Vimeo link prints as its title, with its address in a footnote at
the foot of the page. Both are links in a PDF or on screen. With no title it prints the address alone, on the line.

```markdown
![video: The lake walk](https://youtu.be/dQw4w9WgXcQ)
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-video-a-video){.try}


You get "The lake walk", and the video's address at the foot of the page. To let people scan it from the
page, turn on **A QR code beside each video** in Report settings: every video gets one, and it's off until
you do. It's the `VideoQr: true` line in the settings file.

For one video to differ from the rest, put `{.qr}` or `{.no-qr}` straight after its line:

```markdown
![video: The lake walk](https://youtu.be/dQw4w9WgXcQ){.qr}
```

## A QR code {#a-qr-code}

A `qr` block with a web address prints a QR code people can scan with a phone.

```markdown
# Join us

::: qr https://jollify.app
:::
```

[Try it in Jollify](https://jollify.app/app/#/report?example=report#a-qr-code-a-qr-code){.try}


You get a QR code that opens the address.

## Moving between pages on a phone {#moving-between-pages-on-a-phone}

On a narrow screen the Pages give up the row of small pages, so each page gets the whole width. Use the
arrows above the page to go to the page before or after, or choose a page from the list between them.

## Styling something on the page {#styling-something-on-the-page}

Click anything on the Pages to get its tools, then Style for its colours, font, size and border. Your
Markdown stays as you wrote it: the style is kept beside it, and stays with that block when you add
or remove text around it. If you delete the block, its style waits under Unattached styles in case you
bring the block back.

You can also move and turn a block with the handles on its toolbar. **A moved block still leaves its
gap**: the text around it stays where it was, so a moved block can sit on top of other words. It stops
at the edge of the page, so it can always be clicked again. Reset puts it back.

A paragraph that runs across two pages can be styled and moved here, but its words change in the Writer.

A report is for paper, so a 3D model, a quiz or falling particles copied in from a presentation won't work
here: the model and the particles show as nothing, and a quiz is a plain list with its answer ticked. Click
one and its tool takes you to it in the Writer. A video prints as its title and a link: see "A video".

## A theme for the whole report {#a-theme-for-the-whole-report}

**Report settings** has a **Theme** gallery: **None** keeps the report's plain look, then come the built-in themes
(Harbour, Meadow, Ember and Slate) and any you've made. In the Outline, **Theme** under **Look** opens the same place,
and **Brand** puts your organisation's colours, fonts and logo on top. To make your own theme, go to the **Assets** tab
on the home page and choose **New** under Themes. The same theme works on presentations and websites too.

## From a Word document {#from-a-word-document}

A report you already have in Word comes in as it is: on the Dashboard, choose **New**, then **Open a file…** and pick
the `.docx` (or drop it on the Dashboard). Each Heading 1 becomes a chapter, and its words, lists, tables, pictures,
links and footnotes come with it. The report's theme decides the look. A list of things to check opens beside the
report, naming anything that didn't come across exactly, such as a text box or a comment. An older Word file (`.doc`)
has to be saved as a `.docx` in Word first.

## From a Publisher file {#from-a-publisher-file}

A newsletter, bulletin, leaflet or flyer made in Microsoft Publisher comes in too: choose **New**, then **Open a
file…** and pick the `.pub` (or drop it on the Dashboard), then **Report**. Each Publisher page becomes a page of the
report. **Keep the look** keeps each page as it was laid out, with its boxes, pictures, colours and fonts in place;
**Use a Jollify theme** keeps the words and pictures in reading order and lets the theme lay them out. The list of
things to check names anything that didn't come across, such as WordArt or a font this computer hasn't got.

## Title, description and author in a package {#title-description-and-author-in-a-package}

The first time you choose **Export**, then **Jollify package…**, Jollify asks for the report's details. On
**This item**: its title, a description (Jollify shows it under the title when the package is opened), the
author, a version and a language, and a thumbnail: a picture the report uses, or one from disk. On
**Package**: the same for the `.jollify` file as a whole. **Details…** in the logo menu changes them later.
The title and author are the report's settings too, and the dialog offers to write them there; the
description stays in the package.

To put the report in a package with other documents, open its **⋯** menu on Documents and choose **Add to
package…** (see "Put several decks in one package" in the presentation guide: a package takes reports,
websites and venues too). The package keeps its own copy; **Play** in the package editor shows it.

<aside class="side-src" data-pagefind-ignore><p class="group"><a href="../../writing/">Writing guide</a></p><ul><li><a href="../../writing/basics/">The basics</a></li><li><a href="../../writing/presentation/">Presentations</a></li><li><a href="../../writing/report/" aria-current="page">Reports</a></li><li><a href="../../writing/website/">Websites</a></li><li><a href="../../writing/vr/">VR presentations</a></li><li><a href="../../writing/venues/">Venues</a></li><li><a href="../../cheat-sheet/">Cheat sheets</a></li></ul></aside>

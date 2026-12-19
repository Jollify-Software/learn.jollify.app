---
updated: "2026-12-18"
pagetitle: "The basics"
pageurl: "https://learn.jollify.app/writing/basics/"
pageimage: "https://learn.jollify.app/images/share-card.png"
cheatsheet: "cheat-sheet/basics/"
title: The basics
type: presentation
description: The Markdown that works in every Jollify document, from headings and lists to blocks and shapes.
order: 1
---

# The basics

Everything in Jollify is written in Markdown: plain text with a few marks for headings, lists,
links and pictures. These marks work the same in presentations, reports and websites. Each example below is real: in Jollify, Insert puts it in your document at the cursor.

## Quick notes {#quick-notes}

For thoughts that aren't a document yet, make a note: New, then Note. A note is Markdown with no design to
think about, and it's free. When you're ready, **Make a presentation**, **Make a report** or **✨ AI presentation** on its toolbar
makes a new document from it, and the note stays as it was. Notes have their own group on the Dashboard.

On an Android phone with the Jollify app, you can share a note from another app (Keep, Samsung Notes and others):
choose **Share**, then **Jollify**. It waits in Jollify's **Inbox**, where you can read it offline. When it opens
here, **Shared into Jollify** asks what it becomes: a **Note**, a **Presentation** made from it now, or an **✨ AI presentation**.
**Not now** leaves it out. The other way round, in the Jollify app on Android every **Export** asks first:
**Save to a file…** or **Share…**, to send it straight to another app.

## Keeping a copy of everything {#keeping-a-copy-of-everything}

Your documents live in this browser. On the home page, **Backup**, then **Back up everything…** saves them
all in one file, with your pictures, fonts and other files, and **Restore from backup…** brings everything back. To
save only your files, go to the **Files** tab, select them all (Ctrl+A in the list), then **Download**. When you're signed in,
**Profile**, then **Export my data**, gives you all of it in one file: what your account keeps, your documents, and
your files and folders.

**Delete my account** is at the end of the same page. Your account, and what Jollify keeps for it online, go after 7 days;
sign in before then and nothing is deleted. The documents in this browser stay. A paid plan ends then too, and
a shop on your website stops selling.

## Writing without the preview {#writing-without-the-preview}

On a phone, or a computer short of memory, the editor is **Write only**: just the Markdown, with no live
preview beside it, so typing stays quick. Press **Preview** on the top bar to see your work: it shows the
slide or page you're writing (over the text on a phone, with **Back** to return to where you were). When you
change the text after that, the preview says it's out of date: press **Refresh** to build it again.
Present, Export and the pictures in Insert › Chart… and Diagram… still work; they start the preview when
you ask for them. To choose for yourself, open Preferences › **Editor on this device**: Automatic,
Write only or Full editor.
Preferences also says what Automatic picked for this device. Turn a phone to portrait and Automatic goes to
Write only at once; turning it back keeps Write only until you open the next document. On **Light**, between
the two, the preview still follows your typing but waits until you pause; a 3D model on a slide, and a VR
presentation's or venue's 3D scene, wait for **Show 3D**; and a brand's samples wait for **Show the preview**,
one at a time.

## Headings {#headings}

A line starting with `#` is a heading. In a presentation a heading starts a new slide (three dashes
on a line of their own always do); in a report a `#` heading starts a new chapter.

```markdown
# Our year

## What went well
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#headings){.try}


You get a big heading, then a smaller one under it.

## Bold and italic {#bold-and-italic}

Put two stars round words to make them bold, and one star to make them italic.

```markdown
This is **important**, and this is *a little different*.
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#bold-and-italic){.try}


You get: This is **important**, and this is *a little different*.

When you're typing on a report's pages or a website's preview, select the words and press Ctrl+B for bold, Ctrl+I
for italic or Ctrl+K for a link. On a Mac, use ⌘ in place of Ctrl.

## Keeping lines apart {#keeping-lines-apart}

Lines typed one under the other run together into one paragraph. For song words, addresses and poems, end a
line with `\` to keep the next one under it: **Shift+Enter** writes it for you, in the editor and while you
change words on a slide, a report's pages or a website's preview. A blank line between two lines starts a new
paragraph, with a gap.

```markdown
Mary had a little lamb,\
Its fleece was white as snow.
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#keeping-lines-apart){.try}


You get the two lines one under the other, with no gap between them.

## Lists {#lists}

Start each line with `-` for a bulleted list, or with `1.` for a numbered one. Indent a line by two
spaces to put it under the one above.

```markdown
- Apples
- Pears
  - Conference
  - Williams

1. Preheat the oven
2. Mix the flour and butter
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#lists){.try}


You get a bulleted list with two pears under "Pears", and a numbered list.

## Checklists {#checklists}

Start a list item with `[ ]` for an empty tick box, or `[x]` for a ticked one.

```markdown
- [x] Book the coach
- [x] Send the letter home
- [ ] Collect the consent forms
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#checklists){.try}


You get a list with tick boxes, the first two ticked.

## Links {#links}

Put the words in square brackets and the web address in round brackets straight after them.

```markdown
Read more on [our website](https://jollify.app).
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#links){.try}


You get "our website" as a link: clicking it opens the page.

## Pictures {#pictures}

A picture is a link with `!` in front. The words in square brackets describe the picture for
people who can't see it. In a presentation or a website, the Insert menu writes this for you from
your files; in a report, typing `](` lists your pictures.

```markdown
![The team at the summer fair](https://jollify.app/images/logo.svg)
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#pictures){.try}


You get the picture, with its description for screen readers.

## Tables {#tables}

Draw a table with `|` between the cells. The second line, of dashes, separates the heading row.

```markdown
| Month | Visitors |
|-------|---------:|
| May   | 1,200    |
| June  | 1,850    |
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#tables){.try}


You get a table with a heading row. A `:` on the right of the dashes lines that column's numbers up
on the right.

## Classes and attributes {#classes-and-attributes}

Curly brackets at the end of a line give it a class (`.name`) or a setting (`name=value`). The
themes use classes for special looks; a class needs two letters or more.

```markdown
Every walk is free. {.lead}
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#classes-and-attributes){.try}


You get the paragraph with the class `lead`. What a class looks like is up to the theme: the guide
for your document type lists the classes its themes draw (a presentation's `.cover`, a report's
`.kicker` and `.lead`).

## Highlight a few words {#highlight-a-few-words}

Put square brackets round some words and a class in curly brackets straight after, to style just
those words. This works in presentations and reports.

```markdown
The coach leaves at [8:45 sharp]{.accent}.
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#highlight-a-few-words){.try}


You get "8:45 sharp" styled on its own by the theme, often in the theme's accent colour.

## Blocks {#blocks}

Three colons open a block and three colons close it. The word after the colons says what the block
is: columns, notes, a quiz, a chart, a diagram and more (see the guide for your document type).

```markdown
::: columns
::: column
On the left.
:::
::: column
On the right.
:::
:::
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#blocks){.try}


You get two columns side by side.

## Formulas and music {#formulas-and-music}

A formula or a tune can be kept on the Assets tab, so one serves every document that uses it:
a presentation, a report, a website or a VR presentation. Under Formulas or Music, press **New**
to make one in its editor (buttons for fractions, powers and roots; fields for a tune's Key, Time
and Speed, and buttons for its notes), or **Import** to bring in tunes you have: a file of several
tunes comes in as one asset per tune, named by its title. Change one later from ⋯ on its card ▸
Edit: every document that uses it changes too.

In a document, Insert › Formula… or Music… lists yours to choose from, or makes a new one. A
formula can go **In the sentence**, where the cursor is, or **On its own line**; a tune is always on
its own line. Insert writes it like a picture, with the formula's or tune's name, for example
`![Quadratic formula](<assets/formulas/Quadratic formula.tex>)`. Double-click one in the preview to
change it.

For a quick one that only this document needs, type it instead: dollars round a formula put it in
the sentence, and two dollars on lines of their own put it on its own line.

```markdown
Pythagoras: $a^2 + b^2 = c^2$ for every right-angled triangle.

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#formulas-and-music){.try}


You get the first formula drawn in the sentence and the second on its own line. A tune typed in
goes between a line of three backticks with `music` after them and a line of three backticks, in
the notation musicians share (the tunes in books and online are in it), and is drawn on a stave.
Double-click a typed one to change it in the editor; **Save as an asset** there keeps it on the
Assets tab for other documents. Money stays money: `$5 and $10` is just words. Where a price would
still read as a formula, write `\$` for its dollar sign.

## Word art {#word-art}

Word art draws a few words as a picture: on an arch, a wave or a circle, slanting or fading away,
with an outline, a shadow, a glow or a 3D edge. It is for a title, a banner or a poster. Make one
on the Assets tab (Word art ▸ **New**) or with Insert › Word art… in a document: type the words,
then choose a **ready-made style** (Fairground, Neon sign, Chalk board, Wedding, Rocket and twenty
more, each in one of the themed fonts) or pick a font, a shape and a finish yourself. **Colours
from** a brand gives it that brand's colours; they stay in the picture, so press it again after
changing the brand.

Insert writes it like a picture, its words as the picture's description, so a screen reader still
reads them:

```markdown
![Summer Fair](<assets/word-art/Summer Fair.svg>)
```

[Try it in Jollify](https://jollify.app/app/#/edit?example=basics#word-art){.try}


Change one later from ⋯ on its card ▸ Edit, or put the cursor on it and press Insert › Word art…:
every document that uses it changes too, and so does a brand whose logo it is.

<aside class="side-src" data-pagefind-ignore><p class="group"><a href="../../writing/">Writing guide</a></p><ul><li><a href="../../writing/basics/" aria-current="page">The basics</a></li><li><a href="../../writing/presentation/">Presentations</a></li><li><a href="../../writing/report/">Reports</a></li><li><a href="../../writing/website/">Websites</a></li><li><a href="../../writing/vr/">VR presentations</a></li><li><a href="../../writing/venues/">Venues</a></li><li><a href="../../cheat-sheet/">Cheat sheets</a></li></ul></aside>

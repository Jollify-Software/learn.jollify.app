---
pagetitle: "Cheat sheet: Reports"
pageurl: "https://learn.jollify.app/cheat-sheet/report/"
pageimage: "https://learn.jollify.app/images/share-card.png"
updated: "2026-12-18"
title: "Cheat sheet: Reports"
description: "Every example from the Writing guide's Reports page, to print."
template: cheat-sheet
order: 3
---

# Cheat sheet: Reports

## Chapters {#chapters}

```markdown
# Our year

## Highlights

The harbour walks ran every weekend from April.
```

## A page that isn't counted {#a-page-that-isn-t-counted}

```markdown
# Welcome {.uncounted}

Thank you for reading our plan.
```

## A kicker and a lead {#a-kicker-and-a-lead}

```markdown
Our promise {.kicker}

# Free for everyone

Every walk is free, and always will be. {.lead}
```

## A callout {#a-callout}

```markdown
# Safety

::: callout
Wear boots: the cliff path is muddy after rain.
:::
```

```markdown
::: banner
Summer camp is back: 4 to 8 August
:::

::: card
**Volunteer of the year:** Sam, who ran the tuck shop every Saturday.
:::
```

## Pictures to the edge {#pictures-to-the-edge}

```markdown
![The team at the summer camp](https://jollify.app/images/logo.svg){.bleed}
```

## Text in columns {#text-in-columns}

```markdown
# News

::: columns
The new benches went in at the start of May, paid for by the summer fair.

Volunteers painted them in the harbour's colours, and the school chose the names.
:::
```

## Numbered promises {#numbered-promises}

```markdown
# Our plan

::: pledges
1. **More walks.** Two a weekend from June.
2. **Better paths.** The cliff path resurfaced.
:::
```

## A table of figures {#a-table-of-figures}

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

## Charts {#charts}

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

## Diagrams {#diagrams}

```markdown
# How joining works

::: diagram {title="Joining"}
{ "type": "process", "nodes": [ { "id": "a", "text": "Fill in the form" }, { "id": "b", "text": "Meet the team" }, { "id": "c", "text": "First shift" } ] }
:::
```

## Formulas and music in a report {#formulas-and-music-in-a-report}

```markdown
# Our results

Each bed is a circle, so its area is $\pi r^2$ where $r$ is half its width.
```

## Footnotes {#footnotes}

```markdown
# Our year

Walkers rose by half.[^1]

[^1]: From the counts at the harbour gate.
```

## References {#references}

```markdown
# Our year

Walkers rose by half [@smith2020, p. 12].
```

## Numbered tables and pictures {#numbered-tables-and-pictures}

```markdown
# Visitors

| Month | Walkers |
| ----- | ------- |
| May   | 1,200   |

Table: Walkers by month {#tbl:walkers-by-month}

Most came in May (@tbl:walkers-by-month).
```

## A paper: title, authors, abstract and numbered headings {#a-paper-title-authors-abstract-and-numbered-headings}

```markdown
::: abstract
We asked forty walkers how often they walk, and what changed.
:::

# Introduction

The method is in @sec:method.

## Method {#sec:method}

## Thanks {.unnumbered}
```

## Two columns {#two-columns}

```markdown
![A map of the routes](https://jollify.app/images/logo.svg){#fig:routes .wide}

The routes along the seafront and the cliff path. {.caption}
```

```markdown
$$
\Delta r = r_{\text{end}} - r_{\text{start}}
$$ {#eq:change}
```

## An index {#an-index}

```markdown
The [seafront]{.ix} is the most walked route, and [the cliff path]{ix="routes!cliff path"} the least.
The [promenade]{ix="promenade" ix-see="seafront"} is the same walk.

# Index {.unnumbered .new-page}

::: index
:::
```

## A form to fill in {#a-form-to-fill-in}

```markdown
Full name: [ ]{.field name=full-name}

[ ]{.field type=check name=consent} I agree to take part.

Town [ ]{.field type=choice name=town choices="Felixstowe, Southwold"}
```

## A new page {#a-new-page}

```markdown
# Costs

The summary comes first.

## The details {.new-page}

Line by line.
```

## A coloured page {#a-coloured-page}

```markdown
# Welcome {page-background=#1f3a5f page-color=white}

Thank you for reading our plan.
```

## A video {#a-video}

```markdown
![video: The lake walk](https://youtu.be/aqz-KE-bpKQ)
```

```markdown
![video: The lake walk](https://youtu.be/aqz-KE-bpKQ){.qr}
```

## A QR code {#a-qr-code}

```markdown
# Join us

::: qr https://jollify.app
:::
```

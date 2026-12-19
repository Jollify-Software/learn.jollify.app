---
pagetitle: "Cheat sheet: Websites"
pageurl: "https://learn.jollify.app/cheat-sheet/website/"
pageimage: "https://learn.jollify.app/images/share-card.png"
updated: "2026-12-18"
title: "Cheat sheet: Websites"
description: "Every example from the Writing guide's Websites page, to print."
template: cheat-sheet
order: 4
---

# Cheat sheet: Websites

## A page's title and order {#a-page-s-title-and-order}

```markdown
---
title: About us
description: Who we are and how to reach us.
order: 2
---

# About us

We are a small team in the village.
```

## Menus {#menus}

```markdown
---
title: Cakes
order: 3
parent: Our menu
---

# Cakes
```

## Panels {#panels}

```markdown
# Welcome

## What we do {#what}

Walks, talks and a summer fair.

## Opening times {#times}

Saturdays, ten till four.
```

## Links to your other pages {#links-to-your-other-pages}

```markdown
# Contact

See [who we are](about/) or email [hello@example.com](mailto:hello@example.com).
```

## Footnotes {#footnotes}

```markdown
# Our cakes

All our cakes are made on site.[^1]

[^1]: Apart from the gluten-free brownies, which come from a local bakery.
```

## Pictures on a page {#pictures-on-a-page}

```markdown
# Our garden

![The garden in June](https://jollify.app/images/logo.svg)
```

## Shapes {#shapes}

```markdown
# Summer sale

::: shape star-8 regular {fill=#f6c3cb size=46mm}
Open **now**
:::
```

## Formulas and music on a page {#formulas-and-music-on-a-page}

```markdown
# Maths club

This week: why $a^2 + b^2 = c^2$ works for every right-angled triangle.
```

## Tables on a page {#tables-on-a-page}

```markdown
# Prices

| Ticket | Price |
|--------|------:|
| Adult  | £5    |
| Child  | Free  |
```

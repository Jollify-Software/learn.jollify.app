---
updated: "2026-12-18"
pagetitle: "Websites"
pageurl: "https://learn.jollify.app/writing/website/"
pageimage: "https://learn.jollify.app/images/share-card.png"
cheatsheet: "cheat-sheet/website/"
title: Websites
type: site
description: How to write the pages of a website in Jollify, and how the menu is made from them.
order: 4
---

# Websites

A website is a set of pages, one Markdown file each, laid out by the site's theme. Everything in
[the basics](../basics/) works here too. Each example below is real: in Jollify, Insert puts it in the page you
are writing, at the cursor.

If you haven't put the cursor anywhere yet, it goes at the end of the page, and the Preview moves to it. A Home page's template shows only some of
what's above its first `##` heading, so words put there may not show, whether from Insert or typed: the bar at the foot of the window says so, and
moving them below a `##` heading brings them onto the page.

## A page's title and order {#a-page-s-title-and-order}

The lines between `---` at the top of a page are its settings: `title` is its name in the menu and
the browser tab, `description` is what search engines show, and `order` places it in the menu.

```markdown
---
title: About us
description: Who we are and how to reach us.
order: 2
---

# About us

We are a small team in the village.
```

[Try it in Jollify](https://jollify.app/app/#/site?example=website#a-page-s-title-and-order){.try}


You get a page called "About us", second in the site's menu. The page's file name becomes its web
address, so a page called `about` is at `about/`.

## Menus {#menus}

Every page goes in the menu, in `order`. Give pages the same `parent` to group them under one menu
heading, or `menu: false` to leave a page out.

```markdown
---
title: Cakes
order: 3
parent: Our menu
---

# Cakes
```

[Try it in Jollify](https://jollify.app/app/#/site?example=website#menus){.try}


You get a "Cakes" item grouped under "Our menu". A page with `menu: false` is still built and can be
linked to, but is not in the menu.

## Panels {#panels}

Each `##` heading starts a panel of the page. `{#name}` gives it a short name, so a link can jump
straight to it.

```markdown
# Welcome

## What we do {#what}

Walks, talks and a summer fair.

## Opening times {#times}

Saturdays, ten till four.
```

[Try it in Jollify](https://jollify.app/app/#/site?example=website#panels){.try}


You get two panels; a link to `#times` jumps to the second.

## Links to your other pages {#links-to-your-other-pages}

Link to another page by its file name, without the `.md`. A web address links out of the site.

```markdown
# Contact

See [who we are](about/) or email [hello@example.com](mailto:hello@example.com).
```

[Try it in Jollify](https://jollify.app/app/#/site?example=website#links-to-your-other-pages){.try}


You get a link to the About page, and one that opens an email to you. Jollify writes the email
address in a way that spam robots find hard to read, but visitors see it as normal.

## Footnotes {#footnotes}

Put `[^1]` where a note belongs, and the note on a line of its own starting `[^1]:`.

```markdown
# Our cakes

All our cakes are made on site.[^1]

[^1]: Apart from the gluten-free brownies, which come from a local bakery.
```

[Try it in Jollify](https://jollify.app/app/#/site?example=website#footnotes){.try}


You get a small number after "on site", and the note at the bottom of the page with a link back.

## Pictures on a page {#pictures-on-a-page}

A picture is written as in the basics. Insert › Picture from your files… adds one from your files and writes the
path for you.

```markdown
# Our garden

![The garden in June](https://jollify.app/images/logo.svg)
```

[Try it in Jollify](https://jollify.app/app/#/site?example=website#pictures-on-a-page){.try}


You get the picture on the page, with its description for screen readers.

## Shapes {#shapes}

A `shape` block puts your words on a shape: a star, a circle, an arrow or an icon. Insert › Shape…
lets you pick one. On its **Built in** tab, about 40 that come with Jollify go in with one click, as a picture.

```markdown
# Summer sale

::: shape star-8 regular {fill=#f6c3cb size=46mm}
Open **now**
:::
```

[Try it in Jollify](https://jollify.app/app/#/site?example=website#shapes){.try}


You get a pink eight-pointed star with "Open now" in the middle.

## Formulas and music on a page {#formulas-and-music-on-a-page}

Insert › Formula… or Music… on the top bar puts one from your Assets tab where the cursor is, or
makes a new one. Formulas and music in the basics below says how to make them, keep them and type
them. The website carries each one itself, so it needs nothing else when it is online.

```markdown
# Maths club

This week: why $a^2 + b^2 = c^2$ works for every right-angled triangle.
```

[Try it in Jollify](https://jollify.app/app/#/site?example=website#formulas-and-music-on-a-page){.try}


You get the formula drawn in the sentence.

## Tables on a page {#tables-on-a-page}

A table is written as in the basics, and the theme draws it to match the site.

```markdown
# Prices

| Ticket | Price |
|--------|------:|
| Adult  | £5    |
| Child  | Free  |
```

[Try it in Jollify](https://jollify.app/app/#/site?example=website#tables-on-a-page){.try}


You get a table of prices, the prices lined up on the right.

## Styling something on the page {#styling-something-on-the-page}

Click anything in the Preview to get its tools, then Style for its colours, font, size and border. Your
Markdown stays as you wrote it: the style is kept beside it, and stays with that block when you add or
remove text around it. Changing page doesn't lose it, and renaming a page keeps it. Deleting a page takes
its styles with it. If you delete a block, its style waits under Unattached styles in case you bring it back.

A click on a link picks the block it's in, so you can style it. Click the link again to follow it. Links
in the website's own menu are followed straight away.

Some things show in more than one place: a heading that also makes a button at the top of the home page,
say. They're one block, so a style changes all of them, and the Style panel says so.

Words the template writes itself (a footer, a menu) aren't on any page, so a click there says that's in the
template. They're under Files for web designers.

A YouTube or Vimeo video plays on a visitor's page. In the Preview, a click picks it rather than playing it,
so Edit video… and Style can reach it: press F5 (**View site**) to play it in the website's own window.

Insert ▸ 3D model from your files… puts a .glb or .gltf file on the page, as wide as the page's column, and visitors can
turn it. A click on it in the Preview picks it, for Replace… and Style. Only a page with a model loads what draws it, and
the website carries that with it. A visitor needs the website on the internet, or on a web server: a browser won't load a
model for a page opened straight from a folder on your computer, so its description shows there instead. F5 shows it working.
A .gltf often reads other files beside it, such as a .bin or its textures: put those in your files too, in the same folder, and
the website keeps them inside the model. If one is missing, the bar at the foot of the window names it.

Insert has a quiz and falling particles, ready to change. A quiz works on a visitor's page: they pick an answer and press Check, and it tells them whether they're right. Nothing
is sent anywhere and no score is kept. Its question and answers change in the Writer. Press F5 to try it, as a click in the
Preview picks it rather than answering it.

Falling particles fall across the whole window, in front of the page, and a click goes straight through them. So they
can't be clicked in the Preview: find the `::: particles` lines in the Writer to change them or take them out.

## Changing a template {#changing-a-template}

A template is the layout your pages share. Open **Files for web designers** in the Outline and choose one, and
the Preview shows it with made-up words, so you can see what it does without any one page's words in the way.
The made-up words are only there to show the template. They never go on your website. To leave the template, choose
a page in the Outline, or in the list above the Preview, which says **Go back to a page…** while a template shows.

Click anything on it and the Style panel comes up (on a phone, press **Style** on the small toolbar instead). **A style here changes every page that uses the template**,
not just one page, and the panel says so. Undo takes it back. Something the template repeats, such as a heading
on each section, changes everywhere it shows. A template with no stylesheet of its own gets one when you first
style it, and it reaches every page that uses the template, however deep in folders. Undo takes the stylesheet out again.

A website's brand or theme wins over a style set on a template. If one of them sets the same thing more strongly, the
page goes on showing theirs, and the Style panel says your style didn't take.

Double-click words the template writes itself, such as "Made with Jollify" in the footer, to type over them. Words that come
from your pages or from Site settings can't be typed over here: change them there. If a line mixes the two, the bar at the
bottom says so, and the template's part of it can be changed in the template's text in the Writer.

A click also brings up a small toolbar that names the block. **Move up** and **Move down** change its place,
**Add below** puts in a new heading, words, a button, a line, a picture or a section, and **Remove** takes it out. If you
clicked something inside a block, **Pick what's round it** chooses the block it sits in, so that you can move or
remove all of it. Each of these changes every page that uses the template, and Undo takes it back.

A click on the made-up words outlines the block round them, as that's what these buttons move and remove. A style still
goes on the words you clicked, and the Style panel says so.

Your pages keep their words either way, but a block that showed part of a page, such as the home page's heading,
leaves that part with nowhere to show unless the template has a place for the rest of the page's words. The bar at
the bottom says so when that happens. The block where a page's own words go can't be removed. A new button's link
goes nowhere until you change it in the template's text in the Writer.

Choose a page in the Outline to go back to your own pages, which show the change.

You can also move and turn a block with the handles on its toolbar. **A moved block still leaves its gap**:
the text around it stays where it was, so a moved block can sit on top of other words. A move is the same
distance on any screen, so **on a phone a moved block can run off the screen**: look at it in a narrow
window. It stops at the edge of the page, so it can always be clicked again. Reset puts it back.

## Animating something on the page {#animating-something-on-the-page}

Click a block, then Style, then the **Animate** tab. Choose an animation from the list, or press **Record**:
change its styles, each change is a step, then press Stop. **Plays** says when it runs:

- **As the page opens.**
- **When it scrolls into view.**
- **On a click of…** another block: choose this, then click that block on the page. It has to be another block on the
  same page. If you delete it later, the animation goes back to playing as the page opens, and Plays says so.

The Preview holds animations still so you can work on the page, and **Play** plays one there. To see scrolling
and clicks work, open the website in its own window (**View site**, F5). Someone whose computer is set to reduce motion sees your page with
nothing moving, and a printed page shows everything.

## A theme for the whole website {#a-theme-for-the-whole-website}

**Site settings** has a **Theme** gallery: **None** keeps the template's own look, then come the built-in themes
(Harbour, Meadow, Ember and Slate) and any you've made. In the Outline, **Theme** under **Look** opens the same place.
**Brand** beside it puts your organisation's colours, fonts and logo on top of the theme.

To make your own theme, go to the **Assets** tab on the home page and choose **New** under Themes. Click anything on
the sample presentation, report or website and the Style panel changes it; choose the **Template** above the
website sample (Starter, School or club, or Shop) to see it on that one. One theme can style presentations, reports
and websites alike. A theme's card has **Export as CSS** and **Export as a zip**, to pass it to someone else, who
brings it in with **Import** or by dropping the file on the Assets tab.

## A shop {#a-shop}

**New**, **Website**, then the **Shop** template makes a website that sells things: a Home page with your opening
hours, a **Shop** page with three sample things and a donation, an About page, and a Thank you page that buyers see
after paying. Every page has a **Basket** at the top.

To add something for sale, open the Shop page and choose **Insert**, then **Something for sale…**. Give its name, price
and how many you have (leave it empty for no limit), choose a picture from your files, and write a few words about it.
It shows as a card with its price and an **Add to basket** button. When it has sold, tick **Sold**: the card greys out
and can't be bought. To change one, put the cursor in it in the Writer and choose the same **Insert** again.

**Insert**, then **Donation…** adds a card where buyers give any amount, between the least and the most you set. They
choose the amount in their basket.

**Site settings** has a **Shop** part:
- the **currency**;
- **postage**: one flat price, so buyers choose in their basket whether to collect or have it posted (leave it empty
  for collection only);
- **where and when to collect**, shown when they pay.

Jollify takes 1% of each sale (not of donations), and Stripe takes its own fee.

To be paid, you need a Jollify account on the paid plan, and Stripe. In **Site settings**, put the website's
address in **Web address** (where it will be online, such as `https://your-shop.netlify.app`), then choose **Connect
Stripe…**. Stripe's own pages ask for your details and your bank. The money goes to your Stripe account, and you see
your sales, refunds and payouts there. When you come back, Site settings says whether buyers can pay. **Put it online…**
then sends your things for sale to Jollify before you download the website, so the basket knows the real prices and
how many are left. Until then, the website still works, and its basket says it isn't taking payments yet.

If you delete your Jollify account, your shop stops selling when the account goes. Your website stays online wherever you
put it, so take it down or remove the things for sale. Jollify keeps a record of what the shop sold, for its own accounts,
with none of your buyers' details. Your Stripe account stays yours.

## From a Publisher newsletter {#from-a-publisher-newsletter}

A newsletter or leaflet made in Microsoft Publisher can become a website: on the Dashboard choose **New**, then **Open a
file…**, pick the `.pub` and choose **Website**. A printed page doesn't fit a phone, so the website takes the words and
pictures and lays them out in its own design, with the newsletter's colours and fonts. One page makes a one-page site,
its headings the sections; more pages make a page each, in the menu. When a story carries on from one page to another,
it all goes on one long home page instead, so no story is cut in two. The list of things to check names anything that
didn't come across, and pictures need a description adding, for people who can't see them.

## Putting it online {#putting-it-online}

Choose **Export**, then **Put it online…**. If your website came from a template and a page still has the template's
sample words, Jollify says which first: **Go to it** opens that page so you can type over them, and **Put it online
anyway** carries on. Download the website, unzip it, and follow the steps there for Netlify, Cloudflare Pages or GitHub Pages. Each is separate from Jollify, with its own terms. GitHub says Pages isn't for running an online business or a shop, so choose another host for those. Do it again whenever you change something.

The zip carries your website's fonts and Juel with it, so it doesn't depend on another site staying the same. **Website, ready to upload…** gives you the same file, for any other company that hosts static websites.

## Title, description and author in a package {#title-description-and-author-in-a-package}

The first time you choose **Export**, then **Jollify package…**, Jollify asks for the website's details. On
**This item**: its title, a description (Jollify shows it under the title when the package is opened), the
author, a version and a language, and a thumbnail: a picture your pages use, or one from disk. On
**Package**: the same for the `.jollify` file as a whole. **Details…** in the logo menu changes them later.
The title, description and author are your Site settings too, and the dialog offers to write them there.

To put the website in a package with other documents, open its **⋯** menu on Documents and choose **Add to
package…** (see "Put several decks in one package" in the presentation guide: a package takes reports,
websites and venues too). The package keeps its own copy; **Play** in the package editor shows it.

<aside class="side-src" data-pagefind-ignore><p class="group"><a href="../../writing/">Writing guide</a></p><ul><li><a href="../../writing/basics/">The basics</a></li><li><a href="../../writing/presentation/">Presentations</a></li><li><a href="../../writing/report/">Reports</a></li><li><a href="../../writing/website/" aria-current="page">Websites</a></li><li><a href="../../writing/vr/">VR presentations</a></li><li><a href="../../writing/venues/">Venues</a></li><li><a href="../../cheat-sheet/">Cheat sheets</a></li></ul></aside>

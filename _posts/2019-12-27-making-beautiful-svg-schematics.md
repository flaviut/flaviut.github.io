---
tags: [design, hardware]
title: "Making beautiful SVG schematics"
---

I really enjoy the way that the following schematic looks, so I might as well
document the process of creating it before I forget.

<figure>
  <a href="/assets/images/2019-12-27-making-beautiful-svg-schematics/schematic.svg"><img src="/assets/images/2019-12-27-making-beautiful-svg-schematics/schematic.svg" alt="Example schematic"></a>
  <figcaption>Example schematic</figcaption>
</figure>

## Software Used

- [Inkscape](https://inkscape.org/)
- [KiCad](https://www.kicad-pcb.org/)
- [SVGOMG](https://jakearchibald.github.io/svgomg/)

## Steps

Export the KiCad schematic to SVG by navigating to "File" → "Plot...".

Then select the output directory, SVG output, and output mode. Then "Plot
Current Page" to export the SVG:

<figure>
  <a href="/assets/images/2019-12-27-making-beautiful-svg-schematics/step1.png"><img src="/assets/images/2019-12-27-making-beautiful-svg-schematics/step1.min.png" alt="Export settings"></a>
  <figcaption>Export settings</figcaption>
</figure>

The, in Inkscape, open the exported SVG. Delete everything but the schematic.
Then navigate to "File" → "Document Properties...":

<figure>
  <a href="/assets/images/2019-12-27-making-beautiful-svg-schematics/step2.png"><img src="/assets/images/2019-12-27-making-beautiful-svg-schematics/step2.min.png" alt="Document Properties in menu"></a>
  <figcaption>Document Properties in menu</figcaption>
</figure>

For you, the document properties might pop up as a docked pane, but in my case
it came up as a floating window.

Click on "Resize page to content...", and then "Resize page to drawing or
selection":

<figure>
  <a href="/assets/images/2019-12-27-making-beautiful-svg-schematics/step3.png"><img src="/assets/images/2019-12-27-making-beautiful-svg-schematics/step3.min.png" alt="Document Properties window"></a>
  <figcaption>Document Properties window</figcaption>
</figure>

Save the SVG file.

At this point, you're done, but to minify the SVG, upload the file to
[SVGOMG](https://jakearchibald.github.io/svgomg/) and play around with the
settings.

One particularly nice setting is "Prefer viewbox to width/height". This makes
the SVG scale to fit the window.

Alternatively, this can be done by just deleting the `width` and `height`
attributes of the `<svg>` element.

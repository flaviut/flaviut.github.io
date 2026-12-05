---
tags: [teardown, power-supply, hardware]
title: "Taking apart a failed 10W LED bulb"
---

## The bulb

I've had a GE LED11DAV3/827W bulb in the hallway for quite a while, but it has
the habit of flickering on & off almost immediately after flipping the switch.

I was curious about what was causing this, so I decided to take it apart.

## PSU PCB

Here are some shots of the power PCB after carefully removing the glass cover &
the heat transfer potting:

<figure>
  <a href="/assets/images/2019-04-02-failed-led-teardown/pic_1.jpg"><img src="/assets/images/2019-04-02-failed-led-teardown/pic_1.min.jpg" alt="Bottom of main PCB"></a>
  <figcaption>Bottom of main PCB</figcaption>
</figure>

<figure>
  <a href="/assets/images/2019-04-02-failed-led-teardown/pic_4.jpg"><img src="/assets/images/2019-04-02-failed-led-teardown/pic_4.min.jpg" alt="Top of main PCB, with BJT model number"></a>
  <figcaption>Top of main PCB, with BJT model number</figcaption>
</figure>

<figure>
  <a href="/assets/images/2019-04-02-failed-led-teardown/pic_5.jpg"><img src="/assets/images/2019-04-02-failed-led-teardown/pic_5.min.jpg" alt="Top of main PCB, with coupled inductor model number"></a>
  <figcaption>Top of main PCB, with coupled inductor model number</figcaption>
</figure>

<figure>
  <a href="/assets/images/2019-04-02-failed-led-teardown/pic_7.jpg"><img src="/assets/images/2019-04-02-failed-led-teardown/pic_7.min.jpg" alt="Side view of main PCB, with bulk capacitor model number"></a>
  <figcaption>Side view of main PCB, with bulk capacitor model number</figcaption>
</figure>

<figure>
  <a href="/assets/images/2019-04-02-failed-led-teardown/pic_2.jpg"><img src="/assets/images/2019-04-02-failed-led-teardown/pic_2.min.jpg" alt="Top of rectification PCB"></a>
  <figcaption>Top of rectification PCB</figcaption>
</figure>

<figure>
  <a href="/assets/images/2019-04-02-failed-led-teardown/pic_3.jpg"><img src="/assets/images/2019-04-02-failed-led-teardown/pic_3.min.jpg" alt="Bottom of rectification PCB"></a>
  <figcaption>Bottom of rectification PCB</figcaption>
</figure>

<figure>
  <a href="/assets/images/2019-04-02-failed-led-teardown/pic_6.jpg"><img src="/assets/images/2019-04-02-failed-led-teardown/pic_6.min.jpg" alt="Side view of rectification PCB, with output filter model number"></a>
  <figcaption>Side view of rectification PCB, with output filter model number</figcaption>
</figure>

## Cause of failure

<figure>
  <a href="/assets/images/2019-04-02-failed-led-teardown/pic_8.jpg"><img src="/assets/images/2019-04-02-failed-led-teardown/pic_8.min.jpg" alt="Heat discoloration of bulk capacitor heatshrink"></a>
  <figcaption>Heat discoloration of bulk capacitor heatshrink</figcaption>
</figure>

It's hard to say what the real cause of failure was here. The bulk capacitor
obviously doesn't look too great, but measuring it gives the correct value. The
BJTs also seem to measure correctly.

I'm unable to connect the board to power and test it that way since I broke it
during disassembly.

Unfortunately it looks like there's no way to figure out what failed.

## Schematic

<figure>
  <a href="/assets/images/2019-04-02-failed-led-teardown/schematic/schematic.svg"><img src="/assets/images/2019-04-02-failed-led-teardown/schematic/schematic.svg" alt="Power supply schematic"></a>
  <figcaption>Power supply schematic</figcaption>
</figure>

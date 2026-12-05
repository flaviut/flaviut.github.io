---
tags: [hardware, fluid-dynamics, fan, coffee]
title: "Designing a fan for a coffee roaster"
---

I'm trying to improve the airflow through my repurposed popcorn popper coffee
roaster. At the moment, I need to continuously shake the roaster to get even
roasts, but I'd like to just set it and let it run.

The popcorn popper's fan is a small impeller on a 12V DC motor. The heating
element is used as a voltage divider to supply the motor.

<figure>
  <a href="/assets/images/2022-12-23-blower-fan-shape/original.jpg"><img src="/assets/images/2022-12-23-blower-fan-shape/original.min.jpg" alt="The original impeller and (damaged) fan housing"></a>
  <figcaption>The original impeller and (damaged) fan housing</figcaption>
</figure>

My first attempt was a propeller using [the Multipropv6.scad tool][multipropv6]
and the [goe244-il airfoil][goe244-il]. This came out far too small, had too
fine a pitch, and details too difficult to print.

[multipropv6]: https://www.techmonkeybusiness.com/articles/Parametric_Propellers.html

[goe244-il]: http://airfoiltools.com/airfoil/details?airfoil=goe244-il

<figure>
  <a href="/assets/images/2022-12-23-blower-fan-shape/rev1.jpg"><img src="/assets/images/2022-12-23-blower-fan-shape/rev1.min.jpg" alt="The first attempt at a propeller"></a>
  <figcaption>The first attempt at a propeller</figcaption>
</figure>

A second, scaled up attempt came out much better, although the details and pitch
were still problematic:

<figure>
  <a href="/assets/images/2022-12-23-blower-fan-shape/rev2.jpg"><img src="/assets/images/2022-12-23-blower-fan-shape/rev2.min.jpg" alt="The second attempt at a propeller"></a>
  <figcaption>The second attempt at a propeller</figcaption>
</figure>

However, once the popper is put back together, it becomes very clear that these
axial fans cannot perform with very restricted airflow in the popper.

## Alternate fan types

All the Google results are unfortunately useless sales pitches. I
did come across [a paper from the US Department of
Energy](https://www.nrel.gov/docs/fy03osti/29166.pdf)
which covers the different kinds of fan, as well various design considerations.

I also came across
some [fascinating experiments with different blower housings](https://woodgears.ca/dust_collector/housing.html)
and [impeller shapes](https://woodgears.ca/dust_collector/impeller.html).

## Impeller design

Switching to an impeller fan yielded much better results. One interesting thing
I found was that bigger is not always better. With the RS-365SH-2080 motor that
I've been using, I get much better results with a smaller impeller:

<figure>
  <a href="/assets/images/2022-12-23-blower-fan-shape/comparison.jpg"><img src="/assets/images/2022-12-23-blower-fan-shape/comparison.min.jpg" alt="Suction for of these two impellers"></a>
  <figcaption>Suction for of these two impellers</figcaption>
</figure>

I measured the suction force using a kitchen scale and holding the blower as
close as possible to the scale. These impellers are 3d printed, and
made [using this OpenSCAD script][impeller].

[impeller]: https://www.printables.com/model/332344-parametric-centrifugal-blower-impeller

I then came across [The Fan Handbook][fanhandbook], which is a great resource
and provides design guidance & equations. I haven't gotten to performing these
equations yet, but they seem like a good next step when I pick this project up
again.

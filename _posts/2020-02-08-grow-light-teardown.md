---
tags: [teardown, power-supply, hardware, lights]
title: "LED Grow Light Teardown"
---

<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/01_back_cover.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/01_back_cover.min.jpg" alt="The rear of the GLS-54W5F grow light from superbrightleds.com."></a>
  <figcaption>The rear of the GLS-54W5F grow light from superbrightleds.com.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/03_fan_case.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/03_fan_case.min.jpg" alt="The inside of the back cover, where all the electronics are. There are 4 constant-current power supplies for the LEDs, and another constant-current (115mA) power supply for the fans. The fans are two 80×80×15mm fans, 24V, 150mA, wired in serial. The aluminum circuit board is cleverly designed to wedge in under the fan lip and apply pressure on the power supply cases in order to keep everything in place."></a>
  <figcaption>The inside of the back cover, where all the electronics are. There are 4 constant-current power supplies for the LEDs, and another constant-current (115mA) power supply for the fans. The fans are two 80×80×15mm fans, 24V, 150mA, wired in serial. The aluminum circuit board is cleverly designed to wedge in under the fan lip and apply pressure on the power supply cases in order to keep everything in place.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/02_led_board_back.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/02_led_board_back.min.jpg" alt="The rear of the LED PCB. It&#x27;s an aluminum PCB for better heatsinking."></a>
  <figcaption>The rear of the LED PCB. It&#x27;s an aluminum PCB for better heatsinking.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/04_led_pcb.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/04_led_pcb.min.jpg" alt="The front of the LED PCB. Each constant-current power supply is attached to 24 LEDs in series."></a>
  <figcaption>The front of the LED PCB. Each constant-current power supply is attached to 24 LEDs in series.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/05_reflectors.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/05_reflectors.min.jpg" alt="The construction of the reflectors on the other side of the board. I&#x27;m not certain what the point of these is, since the light would function exactly the same without them."></a>
  <figcaption>The construction of the reflectors on the other side of the board. I&#x27;m not certain what the point of these is, since the light would function exactly the same without them.</figcaption>
</figure>

## Fan Power Supply

<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-fan_01.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-fan_01.min.jpg" alt="The circuit board for the fan constant-current power supply. This is a non-isolated power supply, and will go all the way up to line voltage if there is no load."></a>
  <figcaption>The circuit board for the fan constant-current power supply. This is a non-isolated power supply, and will go all the way up to line voltage if there is no load.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-fan_02.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-fan_02.min.jpg" alt="The input filtering section, featuring the MOV (blue), pre-rectification capacitor (yellow), fuse (F1), and post-rectification capacitor (red)."></a>
  <figcaption>The input filtering section, featuring the MOV (blue), pre-rectification capacitor (yellow), fuse (F1), and post-rectification capacitor (red).</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-fan_03.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-fan_03.min.jpg" alt="The X2 input filtering capacitor (yellow), and the fuse (F1)."></a>
  <figcaption>The X2 input filtering capacitor (yellow), and the fuse (F1).</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-fan_04.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-fan_04.min.jpg" alt="The BM10F full bridge rectifier."></a>
  <figcaption>The BM10F full bridge rectifier.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-fan_05.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-fan_05.min.jpg" alt="The Bright Power Semiconductor Co. BP2338J constant-current LED driver. Pins 6 &amp; 7 are not connected--it&#x27;s unclear why this was done, but pins 8 &amp; 7 and 5 &amp; 6 are connected internally to the chip. You can also observe the current measurement: R2=1.8Ω, Vref=0.2V, and therefore the output current is Vref/R2=111mA. This matches the observed output current."></a>
  <figcaption>The <a href='/assets/files/2020-02-08-grow-light-teardown/BP2338J.pdf'>Bright Power Semiconductor Co. BP2338J</a> constant-current LED driver. Pins 6 & 7 are not connected--it's unclear why this was done, but pins 8 & 7 and 5 & 6 are connected internally to the chip. You can also observe the current measurement: R2=1.8Ω, Vref=0.2V, and therefore the output current is Vref/R2=111mA. This matches the observed output current.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-fan_06.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-fan_06.min.jpg" alt="The output inductor and filtering capacitor. The transformer provides no isolation here."></a>
  <figcaption>The output inductor and filtering capacitor. The transformer provides no isolation here.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-fan_07.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-fan_07.min.jpg" alt="The bottom of the board. Note the 100uF, 100V output capacitor: this will cause problems in open-circuit situations where the output voltage will be equal to line voltage (120V or 250V)."></a>
  <figcaption>The bottom of the board. Note the 100uF, 100V output capacitor: this will cause problems in open-circuit situations where the output voltage will be equal to line voltage (120V or 250V).</figcaption>
</figure>

## LED Power Supply

<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-led_01.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-led_01.min.jpg" alt="Each of the 4 LED CC power supplies are identical and output 230mA each."></a>
  <figcaption>Each of the 4 LED CC power supplies are identical and output 230mA each.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-led_02.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-led_02.min.jpg" alt="The MB10F full-bridge rectifier, as well as the fuse (F1) and input filtering capacitor (C3, red)."></a>
  <figcaption>The MB10F full-bridge rectifier, as well as the fuse (F1) and input filtering capacitor (C3, red).</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-led_03.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-led_03.min.jpg" alt="The VDR 07D561K MOV (blue)."></a>
  <figcaption>The VDR 07D561K MOV (blue).</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-led_04.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-led_04.min.jpg" alt="This power supply makes use of the Kiwi Instrument Corporation KP1062 constant-current LED driver."></a>
  <figcaption>This power supply makes use of the <a href='/assets/files/2020-02-08-grow-light-teardown/Kiwi-KP1062C.pdf'>Kiwi Instrument Corporation KP1062</a> constant-current LED driver.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-led_05.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-led_05.min.jpg" alt="The 100V, 68uF output filtering capacitor."></a>
  <figcaption>The 100V, 68uF output filtering capacitor.</figcaption>
</figure>
<figure>
  <a href="/assets/images/2020-02-08-grow-light-teardown/cc-led_06.jpg"><img src="/assets/images/2020-02-08-grow-light-teardown/cc-led_06.min.jpg" alt="The bottom side of the power supply. Note that two transformer pins are tied together: it is being used as an non-isolated inductor, and was likely chosen over a regular inductor for cost reasons."></a>
  <figcaption>The bottom side of the power supply. Note that two transformer pins are tied together: it is being used as an non-isolated inductor, and was likely chosen over a regular inductor for cost reasons.</figcaption>
</figure>

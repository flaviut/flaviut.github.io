---
tags: [radio, iot]
title: "Cloning RF remotes using open source radio"
---

I've recently purchased a RF LED strip controller, and it came with a remote.
I thought it'd be interesting to see if I could use my SDRs to capture the
signal and emulate it.

## The remote

The remote is a marvel of cost engineering. It operates around 434MHz. One side has a 3 by 7 array of pads for rubber dome buttons (molded into the top plastic on the remote), and the other side has the circuitry for the radio.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/remote-buttons.jpg"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/remote-buttons.min.jpg" alt="The labels"></a>
  <figcaption>The labels</figcaption>
</figure>

This circuit is clearly used for more than just this specific remote. The button array is designed to allow for different labels to be glued on top for different applications.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/remote-pcb-top.jpg"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/remote-pcb-top.min.jpg" alt="The button contact surface"></a>
  <figcaption>The button contact surface</figcaption>
</figure>


"WSH21-RF-1" is printed into the copper on PCB, and there is a crystal marked "R433". The IC is a 14-pin SOIC and is black-topped so that nothing can be read, but I suspect it is a microcontroller, since it needs to decode the button presses and repeatedly send them to the radio transmitter. The transistors that drive the radio are both SOT-23 packages. The left transistor is marked "R25." and the right is marked "1AM". The antenna wraps around the left and bottom of the board.

The whole thing is powered by a single CR2032 coin cell.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/remote-pcb-bottom.jpg"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/remote-pcb-bottom.min.jpg" alt="The circuit that does all the work"></a>
  <figcaption>The circuit that does all the work</figcaption>
</figure>

## Tools

There's only one tool really needed, an SDR with receive and transmit capabilities. However, a separate receiving SDR is also useful for viewing the signal and making sure that everything is working right.

For me, this meant:

- HackRF One
- RTL-SDR
- 2 telescoping antennas, extended to $$\textrm{c} / 433\textrm{MHz} / 4 = 17.3\textrm{cm}$$

And for software, I made use of: 

- [SDRangel] to view the signals
- [Universal Radio Hacker][urh] to capture, interpret, and retransmit the signals. This is a really cool piece of software, but for this, we'll only be touching the tip of the iceberg.

[SDRangel]: https://github.com/f4exb/sdrangel
[urh]: https://github.com/jopohl/urh

## Procedure

### Viewing the remote's signal

Open up SDRangel, and change the input to the HackRF One. The HackRF One is pref over the RTL-SDR due to its greater bandwidth, which makes it easier to find the signal since it is unlikely that the remote outputs exactly on 433MHz.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/sdrangel-input.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/sdrangel-input.min.png" alt="Changing the input in SDRangel"></a>
  <figcaption>Changing the input in SDRangel</figcaption>
</figure>

Then it's time to tune the SDR to 433MHz, and see what happens when a button is pressed:

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/sdrangel-remote-signal.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/sdrangel-remote-signal.min.png" alt="The signal from the remote in SDRangel"></a>
  <figcaption>The signal from the remote in SDRangel</figcaption>
</figure>

It looks like our signal is more around 434MHz.

### Capturing the signal

Anyway, it's time to capture that signal. Let's close SDRangel, and open up [Universal Radio Hacker][urh]. And as it suggests, we should jump straight to recording:

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-record.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-record.min.png" alt="Opening the recording screen in URH"></a>
  <figcaption>Opening the recording screen in URH</figcaption>
</figure>

Record the data using the frequency determined before. Save this data once it is recorded.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-record-data.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-record-data.min.png" alt="Using the recording screen in URH to capture the remote&#x27;s transmission"></a>
  <figcaption>Using the recording screen in URH to capture the remote&#x27;s transmission</figcaption>
</figure>

### Interpreting the signal

Once the data is open in URH, view the waveform. The way that it uses on/off state to transmit data is known is [on/off keying][ook], which is a specific form of [amplitude shift keying or ASK][ask].

[ask]: https://en.wikipedia.org/wiki/Amplitude-shift_keying
[ook]: https://en.wikipedia.org/wiki/On%E2%80%93off_keying

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-waveform.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-waveform.min.png" alt="The captured waveform"></a>
  <figcaption>The captured waveform</figcaption>
</figure>

Tell URH that this is ASK, and click the "Autodetect Parameters" button to automatically figure out how to read this data.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-interpret.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-interpret.min.png" alt="Measuring the captured waveform"></a>
  <figcaption>Measuring the captured waveform</figcaption>
</figure>

Select one of the transmitted signals in the text pane, and then right click in the wave pane and save that signal as its own file. Having the signal in its own file will come in handy later.

Make sure that the new signal has the exact same parameters as the original signal, and rename it to something more readable.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-create-signal.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-create-signal.min.png" alt="Isolating one instance of the transmitted signal"></a>
  <figcaption>Isolating one instance of the transmitted signal</figcaption>
</figure>

### Generating a new signal

Switch to the "Generate" tab and drag the newly created signal into the "Generated Data" pane. Click on "Edit..." to begin changing the parameters that we'll be using to transmit the message.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-starting-generate.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-starting-generate.min.png" alt="Starting with the &#x27;Generate&#x27; pane"></a>
  <figcaption>Starting with the &#x27;Generate&#x27; pane</figcaption>
</figure>

Select all the bits in the "Generated Data", copy them, and paste them into the "Data (raw bits)" field on the "Edit..." screen. Make sure that:
- the "Samples per Symbol" value is the same as the "Samples per Symbol" value in the "Interpretation" tab,
- the signal generated is ASK,
- and the Sample Rate is the same as the sample rate used to record the data

Drag the trimmed signal from the "Original Signal" pane into the waveform viewer on the left, and click on the "Auto detect from original signal" button in the "Carrier" area. Make sure that the generated and the original signal match.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-generation-settings.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-generation-settings.min.png" alt="Configuring signal generation"></a>
  <figcaption>Configuring signal generation</figcaption>
</figure>

Make sure that there's a pause of an appropriate length between signal repetitions.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-pause.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-pause.min.png" alt="Configuring post-signal pauses"></a>
  <figcaption>Configuring post-signal pauses</figcaption>
</figure>

Make sure all the parameters are correct, and start transmission! If you've done everything right, the receiver should get the signal and do whatever it is supposed to do.

<figure>
  <a href="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-transmit.png"><img src="/assets/images/2020-09-20-cloning-rf-remote-sdr/urh-transmit.min.png" alt="Transmitting the generated signal"></a>
  <figcaption>Transmitting the generated signal</figcaption>
</figure>

You may wish to have SDRangel open and listening using another SDR. This is very helpful for debugging, since it's possible to compare the relative power and frequencies of the SDR transmission with the remote's transmission.
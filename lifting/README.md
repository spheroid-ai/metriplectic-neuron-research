# Learning by doing

Spheroid Research · 24 December 2026 · Simulation note

[Watch and compare the brains](https://spheroid.ai/research/#lifting) · [Video](learning-by-doing.mp4) · [Counts of every brain](brains.csv)

Newborn networks learned to pick up a standing light bulb with a simulated UR5e arm and Sharpa Wave hand. Each has 140 spiking oscillator cells. 56 feel, 84 command, and the two groups meet only in eight shared patterns. There were no demonstrations, joint targets or finger timings, and no backpropagation through time.

We ran two studies with 16 networks each. Cells, senses and learning rule are the same in both. In the second, each hand practised its way in from many sides and all over the table, could add a second way, and learned from what happened after its own failures. Settings and pass marks were written down before the networks were born. In each study every network then faced the same 240 new bulbs, alone. One run each, no reruns.

## Second study: better practice

| Mean of 16 brains | Lifted | Behind the socket |
| --- | ---: | ---: |
| **After practising alone** | **84.8%** | 72.0% |
| Half as much practice again | 78.2% | 64.3% |
| Another trainer rule: close before going up | 86.0% | 73.6% |
| Another trainer rule: keep the usual order | 87.7% | 73.3% |
| Same learning time, without practising alone | 54.8% | 44.1% |
| After first lessons only | 46.0% | 39.9% |
| Hand with one way only, everything repeated | 81.8% | 63.9% |
| Fingertips report no load | 43.7% | 33.1% |
| Every cell reset at every decision | 0.0% | 0.0% |
| No photo | 0.0% | 0.0% |
| Photo of another table | 1.4% | 0.7% |
| Physics steps of 2 ms instead of 5 ms | 85.3% | 72.0% |
| Not a brain: the trainer leads the same hands | 94.1% | 85.6% |

The best brain lifts 94.2%, the weakest 54.2%. Practising alone added 30.1 points over brains with the same learning time, and 12 of 16 brains gained (exact sign-flip test, p = 0.0015). It mostly rescues weak starters. Five of the six marks were met. The missed one asked for a clear advantage of the second way: over the whole table it is 3.1 points (p = 0.15), behind the socket 72.0% against 63.9%.

We compared three rules for the trainer that chooses the lesson after a failure. The one that always takes the quickest way that works, fixed beforehand as the main rule, makes brains hasty: after half as much practice again they lift 78.2%, with the usual order 88.6% (14 of 16 brains better, p < 0.001).

**Photo of another table.** This row is a cross-check, and a low number is the good answer. The brain gets the photo of a table where the bulb stands somewhere else, and it reaches for that place. In 15 repeated visits the fingertips came down 16 to 54 mm from the spot in the photo (15 to 63 mm in 181 lifts with the right photo). The 1.4% are lucky coincidences: in all 54 lifts of the 3,840 visits both bulbs happened to stand within 35 mm of each other. On the 230 tables where they stood more than 4 cm apart, the brains lifted none.

The row without fingertip load cuts two things, the brain's sense of touch and the easing-off we built into the fingers. We separated them after the test, on another computer. Cut for the brain only, 72.9% remain, for the easing-off only 46.4%, for both 43.8%.

## First study

| Mean of 16 brains | Lifted |
| --- | ---: |
| **After practising alone** | **57.5%** |
| Same learning time, without practising alone | 45.8% |
| After first lessons only | 43.8% |
| Fingertips report no load | 10.8% |
| No photo | 0.7% |
| Photo of another table | 0.1% |
| Physics steps of 2 ms instead of 5 ms | 57.7% |
| Not a brain: the trainer leads the same hands | 64.8% |

The best brain lifts 79.6%, the weakest 27.1%. Practising alone helped 14 of 16 brains (exact sign-flip test, p = 0.002). Four of the five marks were met. The weakest brain needed 30%. Behind the socket the brains lifted 38%, on the open side 74%.

The two studies differ in several things at once. Hands and networks are new, practice is judged differently, and the bulbs are another draw from the same generator. The comparison between them measures all of this together.

**What counts.** The lowest point of the bulb is at least 3 cm above the table, only the hand touches it, for one second in one stretch, and it is still so when the 8.5 seconds end. A visit fails if two bodies overlap by more than 2.5 mm, if hand or arm press on the table or socket, or if the bulb is lost. In the first study our program first forgot the overlap rule for bulbs already in the air and counted 166 failures as lifts (61.8%). All numbers here use the written rule.

**How they practise.** Random play, bulbs lifted by chance, variation and selection of the hand's own grips, first lessons from its own lifts, then practice alone. In the second study the network moves by itself and a lift becomes a lesson. After a failure the scene goes back a moment, the hand tries its own ways from there, and the most reliable one that lifts becomes the lesson. 89,000 movements per brain. In practice a trainer knows where bulb and socket stand, which of the hand's ways worked at similar places, and in which order the hand's own positions follow. In the test there is no trainer.

**How they learn: global and local.** *Global:* each command cell hears the errors of its own motors. When it spikes, it pushes back on the eight shared patterns it reads from. All feeling cells write into these patterns, so all of them hear the push. *Local:* every connection keeps a trace of what came through it and how its cell answered, and it changes by this trace times the push that its cell hears. A connection without a trace stays as it is.

One real lesson, computed again step by step (first round of practising alone, the brain of the film): the lift that worked goes up now, the brain's own command is less than a fifth of the way there. The feeling cell that hears the push most has five connections from the fingertips. All five hear the same push. Only thumb and middle finger have touched the bulb, so only their connections carry a trace and only these two grow, the thumb's one and a half times as much. With just these two connections changed in that direction (enlarged ten times), the command to lift gets stronger with the touch and stays exactly the same without it. We picked this case because it is easy to see. Of all moments with a touch that we looked at, the connection of this cell that changed most grew in 53 and shrank in 49. In training 16 moments are averaged and every connection smooths its own changes.

The push goes one step back, through the same couplings that carry the patterns forward, and nothing is sent back in time. After the same lessons, brains of the first study with the right way back lifted 50.1%, with a scrambled way back 37.6%, with feeling cells that are never taught 13.3%.

**Supplied by us.** The body, a fixed motor stage, 8,192 fixed eye cells, the plan of two regions and eight patterns, the form of the easing-off at each fingertip, a list of 45 sides to try first, and the trainer in practice.

**Not shown.** Physical hardware, lying bulbs, carrying to the socket and screwing in. We did not compare the cells with ordinary ones, so we cannot say that their rhythm is needed.

**Kinds of bulbs never practised.** In the second study, 120 bulbs that are large and heavy at once: 86.9%. 120 bulbs that are thinner and more slippery than any in practice: only 45.6%, where the trainer still lifts 85.9% with the same hands.

The cells are Landau–Phasor neurons, an architecture we develop alongside metriplectic neurons. `brains.csv` holds the lifted bulbs out of 240 for every brain and condition of both studies. The film was simulated in MuJoCo and rendered in Blender. The original [Sharpa Wave](../assets/LICENSE_SHARPA.txt) and [UR5e](../assets/LICENSE_UR5E.txt) notices accompany the rendering.

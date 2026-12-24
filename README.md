# Computing with Metriplectic Neurons

Spheroid Research · Dan Oprisa and Peter Toth · 24 December 2026

[Interactive article](https://spheroid.ai/research/) · [Computing with Metriplectic Neurons · working paper 0.7](paper/main.pdf) · [LaTeX source](downloads/paper-source.tar.gz) · [Bibliography](paper/references.bib)

Spheroid is developing a neural architecture inspired by biology and physics. Our goal is a single network that can see, hear, feel and move, learning from the consequences of its own actions.

## Connecting vision, touch and movement

In our simulated arm and hand, groups of neurons oscillate, exchange spikes and dissipate energy. Their timing coordinates the fingers with the arm. Moving the bulb before a trial changed the reach. Moving the socket changed where the hand carried it.

[Inside the circuit](https://spheroid.ai/research/#scale) · [Watch the hand](https://spheroid.ai/research/#demo) · [How a connection changes](https://spheroid.ai/research/#interaction)

**Can the interactions that guide a movement also change what a machine remembers?** Think of a glass slipping in your hand. Tightening your grip keeps you from dropping it. Gripping it differently on the next attempt shows that something from the first movement persisted.

Our network is built from groups of metriplectic neurons. Their rhythms help determine when signals get through, their connections can change with experience and their energy stores constrain how far they can adapt. We want the network to learn which relationships remain useful as its tasks and surroundings change.

[![Simulated grasp alongside the activity of the controller and its energy stores](assets/hand.jpg)](https://spheroid.ai/research/#demo)

[Watch the experiment](https://spheroid.ai/research/#demo) · [Compare the hand movements](https://spheroid.ai/research/#comparison) · [Inspect the measurements](data/README.md)

## Learning by doing · 24 December 2026

[![A simulated five-finger hand lifts a glowing bulb](lifting/lifting.jpg)](https://spheroid.ai/research/#lifting)

Small newborn networks found their own way to pick up a standing light bulb in simulation. Each has 140 spiking oscillator cells and started with random movements. There were no demonstrations and no backpropagation through time.

Alone with 240 new bulbs each, 16 networks lift **84.8%** on average, the best 94.2%, the weakest 54.2%. In our first study with the same kind of network it was 57.5%. Since then we changed how they practise. Shown the picture of another table, they lift 1.4%. In practice a trainer knew where the bulb was. In the test there was none.

The cells are Landau–Phasor neurons, an architecture we develop alongside metriplectic neurons. We have not compared them with ordinary cells. Bulbs behind the socket are still harder, 72.0%, and thin, slippery ones much harder, 45.6%.

[Watch the film and compare the brains](https://spheroid.ai/research/#lifting) · [Methods and limits](lifting/README.md) · [Counts of every brain](lifting/brains.csv)

## Turning by touch · 21 December 2026

[![A simulated hand turns a bulb while the panel shows touch, grip updates and joint commands](turning/turning.jpg)](https://spheroid.ai/research/#turning)

In a separate experiment, the bulb starts partway in the socket. A circuit of **232 metriplectic neurons** uses fingertip forces to adjust the grip as the fingers turn. We supplied the rhythm, starting pose, joint calibration and a force rule that guides the arm down.

With limited socket guidance, 12 of 20 cases passed with grip updates and 5 without them at a 2 ms timestep. An additional check requiring less than 2.5 mm overlap across all simulated parts reduced those counts to 3 and 4. One network that learns the whole movement, from pickup to final seating, remains open.

[Watch the film and compare the trials](https://spheroid.ai/research/#turning) · [Methods and limits](turning/README.md) · [Aggregate results](turning/counts.csv)

## Smaller studies · December 2026

Five short simulation studies. Each used its own controller.

| Question | Result | Limit |
|---|---|---|
| Does a gentler grip keep the benefit of learning while turning? A follow-up to Turning by touch. | 240 metriplectic neurons turned 11 of 20 new bulbs with grip updates and 4 of 20 without them at a 2 ms timestep, 13 and 3 at 5 ms. No two parts overlapped by more than 2.2 mm. | We supplied the start and the finger rhythm. At 2 ms the difference could still be chance. |
| Can fingers learn their timing from touch? | A rhythm learned on one bulb turned 7 of 12 new bulbs. With the learned timing erased it was none. | The rest of the turning controller was supplied. A rhythm set by hand turned 10 of 12. |
| Can a network learn to touch without a trainer? | 84 Landau–Phasor cells kept fingers on 79 to 88% of 24 new objects near the hand. Without touch signals they failed in all 12 visits. | They did not lift anything and failed from distant starts. |
| Can one blank network learn to lift many shapes? | 2,371 metriplectic neurons lifted single objects 11 to 14 cm high and held them for more than two seconds. | This worked for 1 of 16 practised shapes, for none of 8 new shapes and for 2 of 8 in a test with heavy, slippery or pulled objects. |
| Can a controller do the whole job? | A controller with rules we wrote took the standard bulb from the table to its seat in 17 of 20 new placements at 5 ms and 16 at 2 ms. | Nothing here was learned from experience. With other bulbs it was 5 of 12. |

## From separate controllers to a shared network

The [cube](https://spheroid.ai/#cube), [Mozart](https://spheroid.ai/#piano) and [bulb](https://spheroid.ai/research/#comparison) simulations use separate controllers. The [research article](https://spheroid.ai/research/#controllers) reports their sizes and the additional timing and memory resources used in the musical task.

We expect larger networks as we combine vision, hearing, touch and movement. Our goal is continuous learning and control on the robot. The [onboard power target](https://spheroid.ai/research/#hardware) applies to the computer, excluding motors and offline training. We still need to measure the power it draws in operation.

- **Training through evolution and experience.** Across simulated trials, selection favours circuits that improve the movement. Within a piano practice trial, motor and pressure signals change selected connections. We set the learning rate η to 0.25 per 50 ms update. The [calculation](interaction.py) shows how the local evidence and energy factor scale it.
- **More self-play, less human data.** We want to learn across simulated tasks with a few demonstrations, then test how much knowledge carries over to physical hands.
- **Computing with physical oscillators.** Digital electronics could read and steer rhythms generated by the hardware itself. We currently simulate the oscillations in software.

Neuron counts alone cannot establish efficiency. We plan to compare memory, human data, simulation effort and energy at matched task performance.

## Why we started with the hand

Robotic manipulation lets us measure how sensory information changes a movement and what survives into a later attempt. Our simulations test these mechanisms in separate circuits.

| Question | What the experiments tell us |
|---|---|
| Can the controller adjust as it moves? | Moving a bulb changed the reach. Moving its socket redirected the carry. The bulb reached the opening. The thread did not catch in these runs. |
| Can practice change a later movement? | Retaining a memory of touch changed when a trained hand released a key after a reset. The benefit on a familiar exercise has yet to transfer to a changed instrument. |
| Which signals matter? | Shifting the timing of selected populations changed motor commands. Removing a specific pathway eliminated that effect. |

For the full story, open **index.html** locally. The studies come first, the newest on top, then the main article. Expand each study and chapter to see the traces, methods and competing explanations. The [measurement guide](data/README.md), [analysis code](analyze.py) and [local rule](interaction.py) support closer inspection.

Our first proposed industrial trial would compare the engineering effort needed to adapt an existing robot cell to a new connector. We would hold inspection quality, cycle time and force limits fixed. The [team and proposed trial](https://spheroid.ai/research/#company) are part of the article. The results here come from simulation.

The research builds on [Criticality & Deep Learning I](https://arxiv.org/abs/1702.08039), an unpublished 2018 draft about network geometry, [Hamiltonian Generative Networks](https://arxiv.org/abs/1909.13789) and [Metriplector](https://arxiv.org/abs/2603.29496).

## Read offline

Download a repository snapshot, extract it and open index.html in a browser. The video, diagrams, tables and styles load from the same directory. No build, third-party web scripts or remote data calls are required. If serving it over HTTP, use a local static server in this folder only. Links to the Spheroid homepage, GitHub and external papers require a connection. The wave field at the head of the article, ideal tree maze, clock diagrams, signal path and budget example are illustrations. The main film pairs the Wave motion with fingertip loads and sensory spikes from that run. Its expandable companion shows an earlier run. The [synchronised hand diagrams](https://spheroid.ai/research/#comparison) reconstruct three layouts and a separate matched replay from recorded poses. Twelve CSVs cover circuit interventions, practice, paired piano comparisons and the Wave displacement study. The five simulated fingertip pads provide forces and torques. No physical-hand calibration or hardware transfer is claimed.

## Reproduce the analysis

Run these commands from this folder. The numerical summaries require only Python 3.11. The plots were produced with Matplotlib 3.11.2. The paper uses pdfLaTeX, BibTeX, unsrtnat and the same NeurIPS 2025 style file as the earlier Metriplector paper. The style is used for typography. No conference submission is implied.

```sh
python3 -B analyze.py
python3 -B interaction.py
python3 -B plots.py
python3 -B prepare.py
cd paper
pdflatex -halt-on-error main.tex
bibtex main
pdflatex -halt-on-error main.tex
pdflatex -halt-on-error main.tex
```

With a bundled main.bbl, two passes of pdfLaTeX alone are enough. From the project root, run `python3 -B bundle.py` after rebuilding to refresh the downloads. The manuscript, tables and curves permit reanalysis. Circuit code, state checkpoints, simulator assets and raw trajectories are private.

## Versions and citation

Dan Oprisa and Peter Toth. *Computing with Metriplectic Neurons*. Spheroid Labs, working paper 0.7, 24 December 2026. [Version 0.7](https://github.com/spheroid-ai/metriplectic-neuron-research/tree/v0.7) · [Changes](CHANGELOG.md)

This is a working paper. The results are from simulation. The public history begins with version 0.6. Refer to a release tag or a specific commit when citing a result. We maintain this repository as a public record of our research. Please send questions and corrections to [Peter Toth](mailto:peter@spheroid.ai).

## Credits

The included style file retains its original notices. The bulb films use visual models from [MuJoCo Menagerie](https://github.com/google-deepmind/mujoco_menagerie/tree/98a70c569c4c1b6da467a20012f766ee1f8dc521). Preserve the [Sharpa](assets/LICENSE_SHARPA.txt) and [UR5e](assets/LICENSE_UR5E.txt) notices.

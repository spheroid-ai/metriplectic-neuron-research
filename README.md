# Computing with Metriplectic Neurons

Spheroid Research · Dan Oprisa and Peter Toth · 20 December 2026

[Interactive article](https://spheroid.ai/research/) · [Computing with Metriplectic Neurons · working paper 0.6](paper/main.pdf) · [LaTeX source](downloads/paper-source.tar.gz) · [Bibliography](paper/references.bib)

Spheroid is developing a neural architecture inspired by biology and physics. Our goal is a single network that can see, hear, feel and move, learning from the consequences of its own actions.

**Can the interactions that guide a movement also change what a machine remembers?** Think of a glass slipping in your hand. Tightening your grip keeps you from dropping it. Gripping it differently on the next attempt shows that something from the first movement persisted.

Our network is built from groups of metriplectic neurons. Their rhythms help determine when signals get through, their connections can change with experience and their energy stores constrain how far they can adapt. We want the network to learn which relationships remain useful as its tasks and surroundings change.

[![Simulated grasp alongside the activity of the controller and its energy stores](assets/hand.jpg)](https://spheroid.ai/research/#demo)

[Watch the experiment](https://spheroid.ai/research/#demo) · [Compare the hand movements](https://spheroid.ai/research/#comparison) · [Inspect the measurements](data/README.md)

## Why we started with the hand

Robotic manipulation lets us measure how sensory information changes a movement and what survives into a later attempt. Our simulations test these mechanisms in separate circuits.

| Question | What the experiments tell us |
|---|---|
| Can the controller adjust as it moves? | Moving a bulb changed the reach. Moving its socket redirected the carry. The bulb reached the opening. Engaging the thread remains open. |
| Can practice change a later movement? | Retaining a memory of touch changed when a trained hand released a key after a reset. The benefit on a familiar exercise has yet to transfer to a changed instrument. |
| Which signals matter? | Shifting the timing of selected populations changed motor commands. Removing a specific pathway eliminated that effect. |

For the full story, open **index.html** locally. The main article leads with the architecture. Expand each study to see the traces, methods and competing explanations. The [measurement guide](data/README.md), [analysis code](analyze.py) and [local rule](interaction.py) support closer inspection.

Our first proposed industrial trial would compare the engineering effort needed to adapt an existing robot cell to a new connector. We would hold inspection quality, cycle time and force limits fixed. The [team and proposed trial](https://spheroid.ai/research/#company) are part of the article. The results here come from simulation.

The research builds on [Criticality & Deep Learning I](https://arxiv.org/abs/1702.08039), an unpublished 2018 draft about network geometry, [Hamiltonian Generative Networks](https://arxiv.org/abs/1909.13789) and [Metriplector](https://arxiv.org/abs/2603.29496).

## Read offline

Download a repository snapshot, extract it and open index.html in a browser. The video, diagrams, tables and styles load from the same directory. No build, third-party web scripts or remote data calls are required. If serving it over HTTP, use a local static server in this folder only. Links to the Spheroid homepage, GitHub and external papers require a connection. The hero, ideal tree maze, clock diagrams, signal path and budget example are illustrations. The main film pairs the Wave motion with fingertip loads and sensory spikes from that run. Its expandable companion shows an earlier run. The [synchronised hand diagrams](https://spheroid.ai/research/#comparison) reconstruct three layouts and a separate matched replay from recorded poses. Twelve CSVs cover circuit interventions, practice, paired piano comparisons and the Wave displacement study. The five simulated fingertip pads provide forces and torques. No physical-hand calibration or hardware transfer is claimed.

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

Dan Oprisa and Peter Toth. *Computing with Metriplectic Neurons*. Spheroid Labs, working paper 0.6, 20 December 2026. [Version 0.6](https://github.com/spheroid-ai/metriplectic-neuron-research/tree/v0.6) · [Changes](CHANGELOG.md)

This is a working paper. The results are from simulation. The public history begins with version 0.6. Refer to a release tag or a specific commit when citing a result. We maintain this repository as a public record of our research. Please send questions and corrections to [Peter Toth](mailto:peter@spheroid.ai).

## Credits

The included style file retains its original notices. The film uses visual models from [MuJoCo Menagerie](https://github.com/google-deepmind/mujoco_menagerie/tree/98a70c569c4c1b6da467a20012f766ee1f8dc521). Preserve the [Sharpa](assets/LICENSE_SHARPA.txt) and [UR5e](assets/LICENSE_UR5E.txt) notices.

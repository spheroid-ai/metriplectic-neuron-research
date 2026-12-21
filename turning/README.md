# Turning by touch

Spheroid Research · 21 December 2026 · Simulation note

[Watch and compare the trials](https://spheroid.ai/research/turning/) · [Video](turning-by-touch.mp4) · [Aggregate results](counts.csv)

Five fingertips sense contact as a simulated hand turns a bulb that starts partway in the socket. A circuit of 232 metriplectic neurons can change its grip during the turn. We supplied the rhythm and mapping to the finger joints. A separate force rule guides the arm. The hand is positioned using inverse kinematics before each trial.

The same 20 cases were tested at two physics timesteps. Each entry counts cases meeting the indicated rule. The movement rule checks net turning, advance, finger repositioning and numerical conditions. It allows continued movement after a contact violation. The guide rule also requires the absence of specified contact and alignment violations. The extra peak screen was applied retrospectively to all contact pairs. The legacy rule disallows wall contact.

| Test | Adaptive 2 ms | Updates off 2 ms | Adaptive 5 ms | Updates off 5 ms |
| --- | ---: | ---: | ---: | ---: |
| Rotation ≥60° alone | 20 | 13 | 20 | 13 |
| Movement | 20 | 8 | 20 | 8 |
| Movement with guide checks | 12 | 5 | 9 | 4 |
| Guide checks plus peak overlap below 2.5 mm | 3 | 4 | 0 | 2 |
| Legacy check | 0 | 0 | 0 | 0 |

Adaptation improved the guide score. That advantage disappeared with the added overlap screen. These tests do not establish full insertion, cross-task transfer or physical hardware performance. Every adaptive run recorded rejected state changes. The final CSV column applies a further zero-refusal screen. The CSV provides aggregate reanalysis only. The video combines four selected excerpts with circuit activity sampled every 50 ms. The clocks show trial time. The comparison boxes report the full 15-second runs. “Limit” marks a contact violation and we omit the subsequent measurements. Mass labels give the simulator body mass field. Original motion was simulated in MuJoCo and rendered in Blender.

This is a supplementary note, separate from the pickup study in working paper 0.6. See the [research article and model credits](https://spheroid.ai/research/#resources). The original [Sharpa Wave](../assets/LICENSE_SHARPA.txt) and [UR5e](../assets/LICENSE_UR5E.txt) notices accompany the studio rendering.

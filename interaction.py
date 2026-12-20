"""Reference for the local timing rule, independent of the simulator.

The measured channels come from the ring-finger terminal during E-D-C practice.
Replace the unknown per-packet resource multiplier with an explicit, fixed gain.
The script tests coordinate equivalence, not the robot's motion or resource law.
"""
import csv
from math import atan2, cos, exp, hypot, pi, sin, sqrt
from pathlib import Path


def evidence(packets):
    X = Y = 0.0
    alpha = exp(-0.25)
    for x, y in packets:
        yield x * y, X * y - Y * x
        X = alpha * X + (1 - alpha) * x
        Y = alpha * Y + (1 - alpha) * y


def proposal(theta, h, c, d, g):
    """Three equivalent proposals. A physical implementation must also check payment."""
    assert -pi/2 <= theta <= pi/2 and abs(h) <= 1 and 0 <= g <= 1
    R = hypot(c, d)
    delta = 0.25 * g * (d*cos(theta) - c*sin(theta))
    polar = 0.25 * g * R * sin(atan2(d, c) - theta) if R else 0.0
    assert abs(polar - delta) < 1e-14
    cosine = sqrt(max(0.0, 1 - h*h))
    step = 0.25 * g * (d*cosine - c*h)
    if abs(theta + delta) > pi/2:
        raise ValueError("outside the stored arc")
    updated = h*cos(step) + cosine*sin(step)
    return theta + delta, updated


def verify():
    with (Path(__file__).parent / 'data/practice.csv').open() as f:
        rows = list(csv.DictReader(f))
    assert [int(r['ms']) for r in rows] == list(range(0, 4001, 50))
    # Row 0 is the initial state, each following row describes a completed packet.
    inputs = [(float(r['motor7']), float(r['touch7'])) for r in rows[1:]]
    for gain in (0., .5, 1.):
        theta = h = worst = 0.
        for c, d in evidence(inputs):
            theta, h = proposal(theta, h, c, d, gain)
            worst = max(worst, abs(sin(theta) - h))
        assert worst < 1e-13
        print(f"Fixed gain {gain:.1f}, 80 packets, max sine-coordinate error {worst:.3g}")
    # Identical local phase labels applied to a two-path signal leave its power invariant.
    def power(source, relay_a, relay_b, dest, shift):
        def route(relay, angle):
            return (.4 + relay - source) + (angle + dest - relay)
        return .5 * (1 + cos(route(relay_a, .1) - route(relay_b, .1 + shift)))
    for offset in (0., pi/4, pi/2, pi):
        direct = power(0., 0., 0., 0., offset)
        assert abs(power(.7, -.1, 1.3, -2., offset) - direct) < 1e-14
        assert abs(direct - cos(offset/2)**2) < 1e-14
    print("Two paths, four offsets, invariant power verified")


if __name__ == '__main__':
    verify()

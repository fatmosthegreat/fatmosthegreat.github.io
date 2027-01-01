"""Every horse the race can draw, numbered from horse0: real names stay out of this public code. To add one:
1. Describe it here, then run `python3 race/drawing/draw.py`, which draws it into race/horses/<name>/.
2. Add its name to the list in race/race.js.
"""

HORSES = {
    "horse0": dict(
        coat=dict(body="#8F3F22", far="#682C18", shine="#AD5632", points="#2A2120", edge="#6B534B"),  # edge: keeps black points visible on a dark page
        socks=["near hind", "far hind"],  # near is the side facing us; also "near fore" and "far fore"
        blaze=True,
        number=3,  # each digit used needs a shape in DIGITS in draw.py
        silks=dict(body="#8446AE", sleeves="#8446AE", cap="#8446AE", shade="#5E2F80"),
    ),
}

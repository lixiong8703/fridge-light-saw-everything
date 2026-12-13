# Your Fridge Light Saw Everything at 3 A.M.

![make.fun](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)
![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/lixiong8703/fridge-light-saw-everything/rank.svg)
![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/lixiong8703/fridge-light-saw-everything/reward.svg)

A small program that outputs a single line (135 of 160 characters) spoken by
the fridge light at 3 a.m.:

> 3 a.m. and you're eating the last cold pepperoni slice 'so it won't go to waste' — leave me the crust, I'll blame the dog at breakfast.

## How the line meets the brief

- **Voice** — the fridge light itself, first person, at 3 a.m., watching
  somebody eat at the open door.
- **Concrete leftover** — the last cold pepperoni slice: specific food,
  last-of-it stakes, eaten cold the way 3 a.m. leftovers are.
- **Mumbled excuse** — 'so it won't go to waste', quoted mid-bite, the
  exact thing a person says to a fridge door.
- **Breakfast blame** — the dog, named outright.
- **Final-clause turn** — the witness stops witnessing and negotiates:
  the crust is the light's price for framing the dog. The blame and the
  light's long night of watching are both reframed in one clause.

## Run

Zero dependencies, no network. Requires Node with TypeScript support
(the make.fun harness runs `main.ts` directly):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` guards the gate before writing (1–160 characters counted as code
points, not only white space, single line) and writes `entry.txt` as UTF-8
with no trailing newline, deterministically on every run.

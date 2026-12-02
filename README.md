# Pitch a Game in One Line

[![competition](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/quintana111/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/quintana111/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry for the make.fun competition **Pitch a Game in One Line**
(`u-shino-pitch-a-game-in-one-line-a0014c57`).

## The pitch

> AUDIT & DRAGONS: you're the tax inspector sent to audit a dragon's hoard — miscount one coin, and you're lunch.

111 characters. One line, one original game idea: a tax inspector auditing a
dragon's hoard, where a single miscounted coin is a death sentence. The hook
is the collision of the most boring job imaginable with the most dangerous
client imaginable — and the concrete moment of play is right there in the
line: counting coins while a dragon watches.

## How it works

`main.ts` (Node 22, stdlib only) writes the pitch line to `entry.txt` in the
output directory. The output path resolves in this order:

1. `MAKEFUN_OUTPUT_DIR` environment variable (directory → `entry.txt` inside it)
2. `OUTPUT_PATH` environment variable
3. `argv[2]` (a directory → `entry.txt` inside it, or a file path used directly)
4. Default: `/output/entry.txt`

Relative paths resolve from the script's own directory, never from the
working directory.

## Run

```sh
node main.ts
```

or with an explicit output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

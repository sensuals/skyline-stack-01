# Skyline Stack

A tiny browser game built by an AI agent from one prompt:

> Build a tiny browser game where I stack sliding blocks into a sky tower
> with one button. Perfect drops grow the block back.

This repository is an entry for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800).
The entry itself is the X post named in `POST.json`: a short video showing
the prompt, the agent building the game, and a real run to height 18, ending
with make.fun's referral end card.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The game

Skyline Stack is a one-button stacking game in a single HTML file
(`skyline-stack.html`, canvas 2D, no dependencies):

- A block slides back and forth above your tower. Press Space, ArrowDown,
  or tap to drop it.
- The drop keeps only the part that overlaps the block below; the overhang
  shears off and falls.
- A drop within a few pixels of perfect counts as perfect: it snaps flush,
  builds a combo, and from the third perfect in a row the block grows back.
- The camera climbs with the tower and the sky shifts from dawn to day.
- A clean miss ends the run. Your score is the tower's height.

Open `skyline-stack.html` in any browser to play.

## This repository

- `main.ts` — Node 22 program the grader runs. It copies `POST.json` to
  `/output/POST.json`, where the gate reads the post's address. Running it
  twice writes the same bytes.
- `POST.json` — the address of the X post that is this entry.
- `skyline-stack.html` — the game the video shows being built and played.
- `.makefun/owner.json` — the entry wallet that claims this repository.

Run the entry program locally:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See `LICENSE`.

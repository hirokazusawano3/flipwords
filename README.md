[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) [![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/hirokazusawano3/flipwords/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) [![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/hirokazusawano3/flipwords/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# FLIPWORDS — The Backwards Word Hunt

A small, self-contained browser word game. Serve it locally and play —
no build step, no library, no network connection needed:

```
node serve.ts        # then open http://localhost:8080
```

(or just open `game/index.html` in a browser.)

## The wordplay at its heart

Most anagram games only ask "can you make a word?" FLIPWORDS also asks
"does it survive being read backwards?"

- **FLIP WORD (×2):** if your word spelled backwards is also a real word,
  it scores double — DRAW ↔ WARD, LOOP ↔ POOL, STAR ↔ RATS, LIVE ↔ EVIL.
- **PALINDROME (×3):** a word that reads the same both ways — LEVEL,
  RADAR — scores triple.
- **FULL RACK (+50):** use every tile in a single word.

That one twist changes how you look at a rack of letters: you stop seeing
single words and start seeing pairs hiding inside each other.

## Rules

- 3 racks, 60 seconds each.
- Build words of 3 or more letters. Each tile can be used at most as many
  times as it appears on the rack.
- A word scores `length × length`. Flip words double it, palindromes
  triple it. Finding words back-to-back builds a streak counter.
- Each word can only be scored once per rack.

## Controls

- Click / tap letter tiles to build a word, click a lit tile to remove it.
- Or just type on the keyboard. `Enter` submits, `Backspace` deletes.
- **Clear** empties the current guess, **Shuffle** rearranges the rack,
  **Next rack →** skips ahead when you have squeezed a rack dry.

## The racks

The three racks are hand-built so flips and palindromes are genuinely
there to be found:

1. `S T A R P O O L E D W` — STAR/RATS, LOOP/POOL, DRAW/WARD, STOP/POTS…
2. `L I V E T E A M S O N` — LIVE/EVIL, VEIL/VILE, TEAM/MEAT, TIME/MITE…
3. `R A D A R L E V E L S` — two palindromes, RADAR and LEVEL, shuffled
   into one rack, plus DEER/REED and LEES/SEEL.

Word validation uses a built-in word list (about 1,400 common English
words plus every flip pair and palindrome the racks can make), so the
game works fully offline.

## Files

- `game/index.html` — the whole game: markup, styles and logic in one file.
  It also stages screenshot scenes for the judge via `?shot=start|play|end`
  (see `shots.json`).
- `screenshots/` — 1-start.jpg (the intro), 2-play.jpg (a rack in play,
  flips found), 3-end.jpg (the final grade screen).
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored library.
- `serve.ts` — a tiny local server for `game/` (development only).
- `vendor/makefun-game.ts` — the make.fun dossier library from the kit.

![Start screen](screenshots/1-start.jpg)
![A rack in play](screenshots/2-play.jpg)
![Final grade](screenshots/3-end.jpg)

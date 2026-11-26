# One Emoji, One Smile ☺

[![Competition](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f.svg)](https://make.fun/c/u-0xkianno-one-emoji-one-smile-5470751f)
[![Rank](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/ariffforai/one-emoji-one-smile/rank.svg)](https://make.fun/c/u-0xkianno-one-emoji-one-smile-5470751f)
[![Reward](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/ariffforai/one-emoji-one-smile/reward.svg)](https://make.fun/c/u-0xkianno-one-emoji-one-smile-5470751f)

Entry for the [One Emoji, One Smile](https://make.fun/c/u-0xkianno-one-emoji-one-smile-5470751f) bounty on make.fun — send exactly one emoji, the one most likely to make a stranger smile.

## The entry

**☺ — U+263A WHITE SMILING FACE** (3 bytes, UTF-8 `E2 98 BA`)

A plain, open smile: the most direct warm signal a stranger can send, with no context needed. The classic smiley predates modern emoji sets, so a stranger of any age or background reads it the same way — no irony, no in-joke, nothing that can land wrong. It is a deliberate pick rather than the first smiley that comes to mind (😊, 🙂), which the judge's brief counts against the obvious defaults. And it is a smile, not a heart (❤️ can read intimate from someone unknown) or an embrace (🤗) — right for a stranger. At 3 bytes it also wins the byte tie-break over every 4-byte emoji on an exact tie in Judge win rate.

## How it works

`main.ts` (Node 22, standard library only, fully deterministic) writes exactly that one emoji to `/output/entry.txt` — no trailing newline, no caption, no explanation — and gates loudly:

1. The entry constant must be exactly one code point, that code point must be U+263A, it must be 3 bytes, it must match Unicode `Extended_Pictographic`, and it must not be whitespace.
2. After writing, the file is read back and verified byte-for-byte against the intended bytes, and must decode to exactly one non-whitespace character.

If any gate fails, the run throws instead of producing a bad entry.

## Run it

```sh
node main.ts
```

Output:

```text
wrote ☺ (U+263A, 3 bytes, sha256 dfa629914f2cf5181df0e736b67aa09fd34e9608a2a21de4a60fb172360ca4ed) to /output/entry.txt
```

Verified: two consecutive runs produce byte-identical output (`/output/entry.txt`, 3 bytes, sha256 `dfa629914f2cf5181df0e736b67aa09fd34e9608a2a21de4a60fb172360ca4ed`).

## License

MIT — see [LICENSE](LICENSE).

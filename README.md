# The World in One Day — Sunday 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/savanastigmata-sys/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/savanastigmata-sys/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

One original picture that sums up Sunday 29 November 2026: **50 dated stories from 13 regions** — a broadsheet-style front page with a UTC timeline, 16 main stories with custom illustrations, a world map with numbered pins, a numbered list of 34 more stories, and a DATE CHECK box that names what is *not* from Sunday.

## The day in six headlines

1. **Spain: the right wins 184 of 350** — PP 132, Vox 52; Sánchez concedes; Vox enters national government for the first time since the Franco era.
2. **Hormuz: US sinks an IRGC mine drone** — CENTCOM destroys a sea drone trying to lay mines; the IRGC claims a third tanker hit a mine (claim, unconfirmed).
3. **Zelensky offers a front-line truce** — Kyiv is ready for a ceasefire on the current contact line, without recognising annexations; Trump calls it "progress".
4. **Israel approves the Gaza stabilisation force** — the ISF pilot deployment is approved under a UN mandate.
5. **OPEC+ stalls on 2027 quotas** — no quotas set; the decision is delayed to 6 June 2027.
6. **Taiwan count: KMT 11, DPP 10** — and the nuclear referendum passes, ending the "nuclear-free homeland" policy.

Also inside: Ebola deaths pass 6,000 in DR Congo; Pakistan to send troops to Saudi Arabia; a magnitude 5.0 quake off Los Angeles; two killed in Bangladesh clashes over Hasina's return; the Netanyahu–Eisenkot unity talks collapse; ITLOS rejects Argentina's Falklands oil bid; WSJ reports a Tesla–SpaceX merger deal is possible by year-end; Italy reach the Davis Cup final; Australia win the Women's Rugby League World Cup; New Zealand's women and Fiji's men take the Dubai Sevens titles.

## How it is made

- `entry.png` (1024×1024, 190,732 bytes) is the finished picture, drawn with PIL in `work/render.py` — every illustration is an original drawing; there are no photos and no copied text. Summaries are paraphrased by the editors; sources are named per story.
- `main.ts` verifies the competition gates (PNG magic, ≤1 MiB, ≤1024×1024, trailing IEND chunk) and copies `entry.png` byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png`. Node 22+, standard library only, no network — both grader runs produce identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

AP · Reuters · AFP · Al Jazeera · BBC · Le Monde · Xinhua · CNN · ABC7 · ICC · World Rugby · ITLOS · FDIC · CENTCOM · JMIC · Taiwan CEC · DR Congo health ministry · The Telegraph · The Guardian · The Rio Times · Dabanga · ACLED · WSJ · FT.

CLAIM = one side's account, not independently confirmed. Every story here happened or was first reported on Sunday 29 November 2026; the DATE CHECK box in the picture lists the big nearby stories that are *not* from Sunday (United Fidelity bank failure, Black Friday sales data, Mike Love's death, the Kunar school blast, the EU budget summit, the US tariff proposal, and others).

## License

MIT — see `LICENSE`.

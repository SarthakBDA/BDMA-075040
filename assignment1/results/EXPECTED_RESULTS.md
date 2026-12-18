# Reference Results

These numbers were independently calculated from the provided synthetic records. They are expected outputs, not captured MongoDB execution logs.

## Validation

12 valid players, 6 valid matches, 40 raw batting rows, 36 clean batting rows, 4 quarantined rows. Expected broken references, invalid batting statistics and invalid team membership in clean data: zero.

| Raw ID | Reason |
| --- | --- |
| R037 | Duplicate performance ID |
| R038 | Missing required ID |
| R039 | Invalid batting values |
| R040 | Broken reference |

## Query 1 — Half-centuries

| Performance | Player | Match | Runs |
| --- | --- | --- | ---: |
| B016 | P007 | M003 | 73 |
| B007 | P007 | M002 | 66 |
| B032 | P005 | M006 | 62 |
| B019 | P004 | M004 | 61 |
| B028 | P010 | M005 | 58 |
| B014 | P002 | M003 | 55 |
| B001 | P001 | M001 | 52 |

Seven of the 36 observations reached at least 50 runs (19.44%).

## Query 2 — Dismissals

| Outcome | Count |
| --- | ---: |
| Dismissed | 24 |
| Not out | 12 |

This demonstrates a basic count query; the proportions are synthetic generation choices.

## Query 3 — Player and match lookup

| Player | Team | Match date (UTC) | Runs |
| --- | --- | --- | ---: |
| Player 07 | Royals | 2026-01-14 | 73 |
| Player 07 | Royals | 2026-01-12 | 66 |
| Player 05 | Titans | 2026-01-20 | 62 |
| Player 04 | Titans | 2026-01-16 | 61 |
| Player 10 | Warriors | 2026-01-18 | 58 |
| Player 02 | Falcons | 2026-01-14 | 55 |
| Player 01 | Falcons | 2026-01-10 | 52 |

This demonstrates how the performance documents can be joined to both referenced collections.

## Query 4 — Sampled batting runs by team

| Team | Runs | Balls | Observations |
| --- | ---: | ---: | ---: |
| Royals | 315 | 218 | 9 |
| Falcons | 304 | 212 | 9 |
| Titans | 294 | 205 | 9 |
| Warriors | 283 | 200 | 9 |

Royals led the sample by 11 runs over Falcons. These totals are not complete team innings scores.

## Query 5 — Top three run scorers

| Player | Runs | Balls | Observations | Strike rate |
| --- | ---: | ---: | ---: | ---: |
| Player 07 | 188 | 121 | 3 | 155.37 |
| Player 04 | 147 | 100 | 3 | 147.00 |
| Player 10 | 132 | 92 | 3 | 143.48 |

Player 07 scored the most runs and had the highest strike rate among these top three run scorers. The strike rate calculation uses total runs divided by total balls faced, multiplied by 100.

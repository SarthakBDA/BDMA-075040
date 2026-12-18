# Cricket Batting Performance — Analysis

Sarthak | 075040 | Assignment 1

## Scope

The fictional four-team T20 tournament is a small dataset for practising document design, data preparation and queries. Six round-robin fixtures cover 10–20 January 2026. There are three observed batters per team per fixture. The analysis concerns only the recorded performances, not full innings or match scores.

## Data preparation

There are 12 players, six matches and 40 raw batting rows. The source deliberately contains a duplicate performance ID, a missing player ID, a negative score and an unknown match reference. These four rows are quarantined, leaving 36 valid observations. Role and format labels are standardized and numeric/date strings converted to their intended types. Raw records are retained so the changes can be traced.

The [data-quality report](DATA_QUALITY.md) gives before-and-after counts. The [database design](DATABASE_DESIGN.md) explains the references between batting, players and matches and the embedded fields. The [data dictionary](DATA_DICTIONARY.md) records the field rules.

## Query evidence and interpretation

The [query script](../scripts/02_queries_and_validation.js) includes validation followed by these five queries.

| Query | MongoDB operations | Reference finding | Interpretation |
| --- | --- | --- | --- |
| 1. Half-centuries | find, projection, descending sort | 7 performances of at least 50 runs, out of 36 | Identifies stronger individual innings in the sample |
| 2. Dismissal status | countDocuments with Boolean filter | 24 dismissed, 12 not out | Demonstrates counts; the proportion follows the synthetic generation rule |
| 3. Join player and fixture details | match, lookup twice, unwind, project, sort | Player 07 scored 73 on 14 January | Attaches meaningful player and match information to performance IDs |
| 4. Team comparison | lookup, unwind, group/sum, sort | Royals 315; Falcons 304; Titans 294; Warriors 283 | Royals lead the observed batting totals by 11 runs |
| 5. Top run scorers | group, sort, limit, lookup, project | Player 07: 188; Player 04: 147; Player 10: 132 | Identifies the leading scorers among the recorded appearances |

Query 5 calculates strike rate from aggregated runs and balls, preventing each innings from receiving equal weight regardless of balls faced. Player 07 faced 121 balls and achieved 155.37 runs per 100 balls. The other two ranked players recorded strike rates of 147.00 and 143.48.

## Validation

40 raw batting rows = 36 accepted + 4 rejected. Six observations per fixture give 6 × 6 = 36. The dismissed and not-out counts sum to 36. The grouped team totals each represent nine observations; their counts also sum to 36. Clean records have no broken references, invalid batting values or team-membership mismatches in the independent source check.

The [expected results](../results/EXPECTED_RESULTS.md) contain detailed output tables and the [source-check log](../results/source_check_output.txt) is the result of an independent calculation on the provided data. These are reference outputs for comparison with MongoDB; no live MongoDB capture was verified when preparing this report.

## Conclusion

Player 07 is the strongest run scorer in the observed sample. A coach could use the recorded performances as an example of what to investigate when comparing players. However, three recorded appearances per player are not sufficient to infer long-term form. Team totals are incomplete and the dataset excludes bowling, extras and match outcomes, so it cannot establish tournament winners or real sporting performance.

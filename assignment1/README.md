# Assignment 1 — Cricket Batting Performance

**Sarthak | Roll number: 075040**

## Objective

The objective is to design a MongoDB database for a fictional T20 cricket tournament and use it to study batting performance. The assignment demonstrates how related data can be organized using references and embedded documents, how common data-quality problems can be addressed, and how basic MongoDB queries can produce meaningful summaries.

## Dataset and design

All records are synthetic and were created for this assignment. The four fictional teams play a six-match round robin. Three batters per team are recorded in each match; the observations are a sample of batting performances, not full scorecards.

| Entity | Raw records | Clean records | Unit of observation |
| --- | ---: | ---: | --- |
| Players | 12 | 12 | Individual batter |
| Matches | 6 | 6 | T20 fixture |
| Batting performances | 40 | 36 | One batter's performance in one match |

The batting collection references player and match records through their identifiers. Player profile, match venue and teams, and batting statistics are embedded objects because their attributes belong to one record.

[Database design](docs/DATABASE_DESIGN.md) · [Data dictionary](docs/DATA_DICTIONARY.md) · [Synthetic data](data/)

## Data cleaning

Raw records are preserved. Role labels and match format are standardized, numeric strings are converted to numbers, and match dates are converted to BSON dates. Four invalid batting rows are quarantined instead of guessing their values.

| Issue | Count | Treatment |
| --- | ---: | --- |
| Duplicate performance ID | 1 | Retain the first valid record; quarantine the duplicate |
| Missing player ID | 1 | Quarantine |
| Negative runs | 1 | Quarantine |
| Unknown match reference | 1 | Quarantine |
| Role case variants | 3 | Standardize |
| Format case/whitespace variant | 1 | Standardize |
| Numeric strings | 3 | Convert to numbers |
| Date strings | 6 | Convert to BSON dates |

Reconciliation: **40 raw = 36 accepted + 4 rejected**. Clean reference snapshots and the source-check output are included.

[Data quality report](docs/DATA_QUALITY.md)

## Query results

| Question | MongoDB operations | Source-derived finding |
| --- | --- | --- |
| Which performances reached 50 runs? | Find, projection, sort | Seven half-centuries |
| How many batting performances ended in dismissal? | Count | 24 dismissed, 12 not out |
| Who scored the half-centuries, and when? | Lookup, match, unwind, project | Highest: Player 07, 73 runs on 14 January 2026 |
| Which team recorded the most sampled batting runs? | Lookup, group, sum, sort | Royals, 315 runs |
| Who were the top three sampled run scorers? | Group, sort, limit, lookup | Player 07 (188), Player 04 (147), Player 10 (132) |

Player 07 was the top run scorer and also had a strike rate of 155.37 runs per 100 balls in the sampled appearances. Royals recorded 315 aggregate runs. These figures describe only the synthetic observations, not actual team totals or match winners.

[Detailed analysis report](docs/ANALYSIS_REPORT.md) · [Full reference results](results/EXPECTED_RESULTS.md) · [Independent source verification](results/source_check_output.txt)

## Running the assignment

Database: `bdma075040_assignment1_cricket`.

1. Connect to a running MongoDB deployment in MongoDB Compass (embedded mongosh) or use the standalone mongosh CLI.
2. Run the setup script once; it creates raw, clean and quarantine collections and indexes.
3. Run the query script to validate the data and display five query outputs.

From the repository root using a valid MongoDB connection string:

```bash
mongosh "$MONGODB_URI" --file assignment1/scripts/01_create_and_clean.js
mongosh "$MONGODB_URI" --file assignment1/scripts/02_queries_and_validation.js
```

To independently check the raw data and reference snapshots without MongoDB:

```bash
python3 assignment1/scripts/check_source.py
```

Both JavaScript files pass syntax checks, and the independent source verification passes. The included source-check log is from independent Python verification. The numerical reference tables are not MongoDB console captures; actual MongoDB execution evidence is separate.

## Limitations

Only three batters per team are observed in each fixture. The dataset does not contain complete innings, bowling, wickets by bowler, extras, match outcomes or real cricket statistics. No winner or league table is inferred.

**AI-use disclosure:** AI assistants were used to support requirement research, script development, debugging and drafting the report and viva notes. The independent Python checks were executed and their outputs retained; MongoDB console captures have not been independently verified. The student is responsible for understanding and defending the work.

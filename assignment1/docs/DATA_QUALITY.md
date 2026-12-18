# Data Quality and Cleaning

Raw records remain unchanged and valid records are stored in separate collections.

| Check | Before | Treatment | After |
| --- | ---: | --- | ---: |
| Non-standard role labels | 3 | Trim/lowercase | 0 |
| Non-standard T20 format | 1 | Trim/uppercase | 0 |
| Age stored as string | 1 | Convert to number | 0 |
| Runs stored as string | 2 valid business rows | Convert to number | 0 |
| Match date strings | 6 | Convert to BSON Date | 0 strings in clean matches |
| Duplicate performance ID | 1 extra row | Retain first accepted key; isolate R037 | 0 |
| Missing player ID | 1 | Isolate R038 | 0 |
| Negative run count | 1 | Isolate R039 | 0 |
| Broken match reference | 1 | Isolate R040 | 0 |

The duplicate source row R037 repeats the original numeric-string score, so the raw batting collection contains three string-valued runs fields including the duplicate. Two accepted batting records need numeric conversion.

| Collection | Raw | Accepted | Quarantined |
| --- | ---: | ---: | ---: |
| players | 12 | 12 | 0 |
| matches | 6 | 6 | 0 |
| batting | 40 | 36 | 4 |

The setup script checks player and match identifiers, player membership in a fixture, numeric values, date types and accepted role/format categories. It writes rejected rows with explicit reasons. It does not silently replace a missing player or invalid score.

The query script checks reconciliation, data types, relationship integrity and whether each batter's team participated in the fixture. The independent Python check reconciles records, compares the reference clean snapshots, verifies each match has six observations and reproduces summary calculations.

The source-level checks pass; database-side validation should be executed after connecting to MongoDB.

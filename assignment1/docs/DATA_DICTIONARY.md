# Data Dictionary — Cricket Batting Performance

The database records a fictional T20 tournament. One batting document represents one player's batting performance in one fixture. Identifiers are strings, not numeric measures.

## players (12 documents)

| Field | BSON type | Meaning / unit | Allowed values or rule | Missing allowed? |
| --- | --- | --- | --- | --- |
| `_id` | String | Player identifier | Unique; P001–P012 in the sample | No |
| `name` | String | Fictional player label | Non-empty | No |
| `team` | String | Team name | Falcons, Titans, Royals, Warriors | No |
| `role` | String | Player role | opener, middle order, all-rounder | No |
| `profile` | Object | Embedded player attributes | Contains batting_hand and age | No |
| `profile.batting_hand` | String | Batting hand | right or left | No |
| `profile.age` | Number (integer) | Age in years | 18–50 accepted by setup; 22–28 observed | No |

## matches (6 documents)

| Field | BSON type | Meaning / unit | Allowed values or rule | Missing allowed? |
| --- | --- | --- | --- | --- |
| `_id` | String | Fixture identifier | Unique; M001–M006 | No |
| `date` | Date | Fixture date, UTC | Valid calendar date; 10–20 Jan 2026 observed | No |
| `format` | String | Cricket format | T20 | No |
| `teams` | Object | Two teams playing | Contains home and away | No |
| `teams.home` | String | Home team | One of four fictional teams | No |
| `teams.away` | String | Away team | Different from home team | No |
| `venue` | Object | Match location | Contains name and city | No |
| `venue.name` | String | Fictional ground | Non-empty | No |
| `venue.city` | String | Host city | Non-empty | No |

## batting (36 documents)

| Field | BSON type | Meaning / unit | Allowed values or rule | Missing allowed? |
| --- | --- | --- | --- | --- |
| `_id` | String | Performance identifier | Unique; B001–B036 | No |
| `player_id` | String | Batter | Existing players._id; team participates in fixture | No |
| `match_id` | String | Fixture | Existing matches._id | No |
| `batting` | Object | Embedded performance statistics | Contains runs, balls and dismissed | No |
| `batting.runs` | Number (integer) | Runs scored | At least 0 | No |
| `batting.balls` | Number (integer) | Balls faced | 1–120 | No |
| `batting.dismissed` | Boolean | Whether batter was dismissed | true = dismissed; false = not out | No |

The pair (player_id, match_id) is unique, enforced with a compound index. The table describes the intended clean schema. The setup script enforces key checks on IDs, roles, age, match dates, format and performance values; it is not a complete MongoDB JSON Schema validator for every textual field.

## Raw and rejected records

The raw_players, raw_matches and raw_batting collections preserve the source. Raw batting uses a distinct row _id and a potentially duplicated performance_id. String-valued ages, runs and dates occur before cleaning. The batting_quarantine collection holds the original row ID, a rejection reason and the embedded source record. Missing/invalid business fields are permitted only in raw or quarantined data.

## Calculated measures

- Sampled runs: sum of batting.runs over selected performances.
- Sampled balls: sum of batting.balls.
- Aggregate strike rate: 100 × total runs / total balls (runs per 100 balls). This is weighted by balls faced, not an average of the individual strike rates.

[Design and sample documents](DATABASE_DESIGN.md) · [Cleaning checks](DATA_QUALITY.md)

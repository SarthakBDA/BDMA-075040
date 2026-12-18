# Data Dictionary

## players (12 documents)

| Field | Type | Meaning |
| --- | --- | --- |
| _id | String | Unique synthetic player ID |
| name | String | Fictional player label |
| team | String | Team name |
| role | String | opener, middle order or all-rounder |
| profile.batting_hand | String | right or left |
| profile.age | Number | Fictional age in years (22–28) |

## matches (6 documents)

| Field | Type | Meaning |
| --- | --- | --- |
| _id | String | Unique fixture ID |
| date | BSON Date | Fixture date at midnight UTC |
| format | String | T20 |
| teams.home | String | Home team |
| teams.away | String | Away team |
| venue.name | String | Fictional ground name |
| venue.city | String | Host city |

## batting (36 documents)

| Field | Type | Meaning |
| --- | --- | --- |
| _id | String | Unique performance identifier |
| player_id | String | Reference to players._id |
| match_id | String | Reference to matches._id |
| batting.runs | Number | Non-negative integer runs |
| batting.balls | Number | Integer balls faced, 1–120 |
| batting.dismissed | Boolean | true for dismissed; false for not out |

## Raw and quarantine collections

raw_players, raw_matches and raw_batting preserve the source records. Raw batting uses _id for the unique source row and performance_id for the potentially duplicated business key. batting_quarantine holds the raw row identifier, rejection reason and embedded source record.

**Derived metric:** Aggregate strike rate = 100 × sum of runs / sum of balls faced. It is not an unweighted average of individual strike rates.

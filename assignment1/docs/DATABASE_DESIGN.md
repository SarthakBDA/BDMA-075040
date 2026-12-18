# Database Design

**Domain:** A fictional four-team T20 tournament.

A player belongs to one team and can participate in multiple matches. Each fixture contains two opposing teams. A batting performance connects a player with a match and contains the individual batting statistics.

```mermaid
erDiagram
    PLAYERS ||--o{ BATTING : player_id
    MATCHES ||--o{ BATTING : match_id
    PLAYERS {
        string _id PK
        string name
        string team
        string role
        object profile
    }
    MATCHES {
        string _id PK
        date date
        string format
        object teams
        object venue
    }
    BATTING {
        string _id PK
        string player_id FK
        string match_id FK
        object batting
    }
```

## Design decisions

| Relationship or attribute | Approach | Reason |
| --- | --- | --- |
| Player to batting | One-to-many reference | Avoid repeating player information for every appearance |
| Match to batting | One-to-many reference | Avoid repeated fixture dates and venues |
| Player profile | Embedded document | Age and batting hand describe the same batter |
| Match teams and venue | Embedded documents | Small fixture-specific groups read together |
| Runs, balls and dismissal | Embedded document | Statistics belong to one performance |

The application checks foreign references during cleaning because MongoDB does not automatically enforce them. Clean identifiers are unique through the default _id indexes; a unique compound index on player_id and match_id ensures each player is recorded at most once in each match. Further indexes support team/role, match date and match-specific queries.

## Synthetic data generation

- Four fictional teams: Falcons, Titans, Royals and Warriors. Each team has three fictional batters; player IDs P001–P012.
- Six fixtures (M001–M006) form a single round robin from 10 to 20 January 2026, with two-day intervals. Two fictional venues are used.
- In each fixture, three batting performances are recorded for each team, producing 36 valid observations. Synthetic runs and balls were chosen to represent varied batting outcomes.
- One of the three observed batters per team is marked not out in every fixture. This is a generation rule, not a claim about actual cricket.
- Four extra source rows (R037–R040) intentionally contain a duplicate performance identifier, missing player identifier, negative run count and unknown match identifier.
- All match dates are interpreted at midnight UTC. Raw rows use distinct R-prefixed IDs so duplicates can remain available for auditing.

## Sample documents after cleaning

```json
{"_id":"P001","name":"Player 01","team":"Falcons","role":"opener","profile":{"batting_hand":"right","age":22}}
```

```json
{"_id":"M001","date":{"$date":"2026-01-10T00:00:00Z"},"teams":{"home":"Falcons","away":"Titans"},"venue":{"name":"Central Oval","city":"Delhi"},"format":"T20"}
```

```json
{"_id":"B001","player_id":"P001","match_id":"M001","batting":{"runs":52,"balls":34,"dismissed":true}}
```

The date example uses Extended JSON to represent a BSON date. The raw input files are ordinary JSON.

# Assignment 2 — Restaurant Menu Analytics

**Sarthak | Roll number: 075040**

## Dataset and quality

The restaurant menu dataset contains 7,344 listings across 306 restaurants, with 6,890 available and 454 unavailable (6.18%). A listing is one menu item at one restaurant, not a sale or a customer order. The source is the student-supplied Kaggle file `restaurant_menu_items.jsonl`; its exact dataset URL, licence, currency and snapshot date remain unconfirmed. This is distinct from Assignment 1's synthetic cricket database.

| Field | Type and meaning |
| --- | --- |
| _id | String; unique menu listing identifier |
| restaurant_id | String; restaurant identifier, repeated across its menu |
| item_name | String; recorded item name |
| category | String; main, starter, dessert or drink |
| price | Number; positive listed price in unspecified currency units |
| is_available | Boolean; recorded item availability |
| is_vegetarian | Boolean; recorded vegetarian flag |

No missing/null required fields, invalid field types, duplicate IDs, duplicate restaurant–item pairs or non-positive prices were identified. Of 26 distinct item names, 17 appear in multiple categories and all 26 vary in vegetarian labels across restaurants. Such variation flags possible catalogue inconsistencies, but does not prove incorrect labels. No records were deleted or relabelled. Restaurant IDs logically link to restaurant data; external referential integrity was not tested.

[Data dictionary](docs/DATA_DICTIONARY.md) · [Data quality report](docs/DATA_QUALITY.md) · [Dataset provenance and checksum](data/README.md)

## Problem 1 — Which restaurants have the greatest menu availability gaps?

**Stakeholder:** Restaurant operations manager. **Decision:** Prioritise partner menu audits. **Population:** All listings in the supplied snapshot. **Metric:** Unavailable listings divided by all listings per restaurant, multiplied by 100.

Grouping by restaurant counts the denominator and the number of false availability flags. The pipeline computes the rate, sorts by the unrounded rate descending (restaurant ID ascending for ties), limits the result to five and rounds for display. All menus have 17–26 listings, so no minimum sample threshold is applied. This ranking gives a manageable priority shortlist, not proof of persistent outages.

| Restaurant | Listings | Unavailable | Rate |
| --- | ---: | ---: | ---: |
| REST-1206 | 23 | 5 | 21.74% |
| REST-1010 | 24 | 5 | 20.83% |
| REST-1303 | 26 | 5 | 19.23% |
| REST-1127 | 21 | 4 | 19.05% |
| REST-1172 | 24 | 4 | 16.67% |

The top five restaurants have 23 unavailable listings out of 118 (19.49%), versus 6.18% platform-wide. REST-1206 merits the first audit. Management should confirm item status with partners, update stale listings and monitor future snapshots. A rate based on one snapshot does not establish a stockout history.

[Runnable aggregation pipeline](queries/01_priority_restaurants.json)

## Problem 2 — How do listed prices vary across available menu categories?

**Stakeholder:** Menu and pricing manager. **Decision:** Establish category-specific price benchmarks. **Population:** The 6,890 available listings in the supplied snapshot. **Metric:** Arithmetic mean listed price (sum of prices divided by available listing count within each category), with minimum and maximum.

Filtering available items before grouping prevents unavailable listings from influencing the benchmark. The pipeline groups by recorded category, calculates count, average and range, then sorts by the unrounded average price and rounds for display.

| Category | Available | Average price | Range |
| --- | ---: | ---: | --- |
| Main | 3,374 | 19.01 | 12.01–26.00 |
| Dessert | 1,033 | 8.93 | 6.01–12.00 |
| Starter | 1,444 | 8.50 | 5.50–11.50 |
| Drink | 1,039 | 4.45 | 2.50–6.50 |

Mains have the highest mean listed price and drinks the lowest. Category-specific comparisons are more useful than a single platform-wide benchmark. Review unusual prices within comparable categories and verify their classifications before intervening. These are listing-weighted averages, not demand-weighted prices or profit measures.

[Runnable aggregation pipeline](queries/02_category_prices.json)

## Validation and evidence

[Detailed analysis report](docs/ANALYSIS_REPORT.md) · [Reference output tables and verification](results/) · [Availability distribution pipeline](queries/03_availability_distribution.json)

- 6,890 available + 454 unavailable = 7,344 listings.
- 3,374 + 1,033 + 1,444 + 1,039 = 6,890 available listings.
- Restaurant-level listing and unavailable counts reconcile to the source totals.
- [Actual independent Python verification output](results/source_check_output.txt) and [verification script](queries/check_source.py) reproduce both tables.
- [Complete mongosh query script](queries/run_all.js) contains quality checks, both analyses and reconciliation. Its JavaScript syntax was checked; live MongoDB execution is not independently verified.

## Reproducing the analysis

The existing menu_raw.csv file is empty and does not contain the original dataset. Import the original authorized JSONL file into the `restaurant_menu_items` collection of a separate MongoDB database, for example `bdma075040_assignment2_menu`, using Compass's JSON import. If an existing collection is named menu_raw, adjust the collection name in run_all.js; the individual aggregation pipelines can be used directly on that collection. Execute the JSON arrays in the collection's Aggregations text editor or run the complete script in mongosh:

```bash
mongosh "$MONGODB_URI" --eval 'db = db.getSiblingDB("bdma075040_assignment2_menu"); load("assignment2/queries/run_all.js")'
python3 assignment2/queries/check_source.py assignment2/data/restaurant_menu_items.jsonl
```

## Conclusion and limitations

The analysis identifies restaurant partners for availability checks and provides separate price reference points for menu categories. A single snapshot cannot establish the duration or cause of availability gaps. The dataset contains no sales, margins, demand or verified currency units. 

AI assistants were used to support requirement research, script development, debugging and drafting the report and viva notes. The independent Python checks were executed and their outputs retained; MongoDB console captures have not been independently verified. The student is responsible for understanding and defending the work.

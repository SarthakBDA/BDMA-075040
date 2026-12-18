# Restaurant Menu Analytics — Analysis Report

Sarthak | 075040 | Assignment 2

## Business context

Food delivery platforms need menu listings that accurately reflect availability and category-specific pricing. The supplied snapshot covers 7,344 menu listings across 306 restaurants. The two analyses below support different operational decisions: partner availability audits and category-level price reviews.

## Problem 1 — Which restaurants have the greatest menu availability gaps?

The restaurant operations manager needs a shortlist of partners to contact first. The population consists of all 7,344 listings in the supplied snapshot; its date is unknown. An unavailable listing is one where is_available is false.

**Metric:** Unavailability rate = unavailable listings at the restaurant ÷ all listings at that restaurant × 100.

### Method

The [pipeline](../queries/01_priority_restaurants.json) groups by restaurant ID and counts all listings and false availability flags. It calculates the percentage, ranks restaurants by the unrounded rate (ID breaks ties), limits to five, and projects the rounded rate and counts. Ranking by a rate rather than count makes different-sized menus more comparable. No minimum-volume threshold is used because all menus contain 17–26 listings. Five is a practical audit shortlist, not a statistical significance threshold.

### Results

| Restaurant | Total | Unavailable | Rate |
| --- | ---: | ---: | ---: |
| REST-1206 | 23 | 5 | 21.74% |
| REST-1010 | 24 | 5 | 20.83% |
| REST-1303 | 26 | 5 | 19.23% |
| REST-1127 | 21 | 4 | 19.05% |
| REST-1172 | 24 | 4 | 16.67% |

The five restaurants have 23 unavailable items out of 118 listings (19.49%), compared with 454 out of 7,344 across the platform (6.18%). The combined shortlist rate is based on pooled counts, not the mean of five percentages.

### Interpretation and recommendation

REST-1206 has the highest observed unavailability rate. An operations manager could contact these five partners to confirm which items are unavailable, correct stale availability flags and review the same metric in subsequent snapshots. The result signals where to investigate; it does not establish how long items have been unavailable or whether inventory, staffing or menu synchronization caused the gap.

## Problem 2 — How do listed prices vary across available menu categories?

The menu and pricing manager needs comparable category-level benchmarks. The population is the 6,890 listings marked available in the same snapshot. The price field has no confirmed currency.

**Metric:** Average listed price = sum of listed prices within a category ÷ count of available listings in that category. Minimum and maximum price provide the observed range.

### Method

The [pipeline](../queries/02_category_prices.json) filters available items first, then groups by category. It calculates listing count, mean, minimum and maximum price, sorts by the unrounded mean and rounds the displayed average. Each listed item contributes equally, so the result is a listing-weighted benchmark rather than a sales-weighted price.

### Results

| Recorded category | Available listings | Mean price | Minimum | Maximum |
| --- | ---: | ---: | ---: | ---: |
| main | 3,374 | 19.01 | 12.01 | 26.00 |
| dessert | 1,033 | 8.93 | 6.01 | 12.00 |
| starter | 1,444 | 8.50 | 5.50 | 11.50 |
| drink | 1,039 | 4.45 | 2.50 | 6.50 |

### Interpretation and recommendation

Main items have the highest average price and drinks the lowest. A pricing manager could compare a listing with its own category benchmark and review unusual prices or labels with restaurant partners. A common benchmark across categories would obscure these differences. These figures do not imply that mains are overpriced or drinks are discounted; there is no information on portion size, costs, margins or customer willingness to pay.

## Verification and limitations

The [source verification log](../results/source_check_output.txt) confirms that the availability counts and category totals reconcile. The [quality report](DATA_QUALITY.md) records checks and the decision to retain classification variants without guessing corrections. The [complete MongoDB script](../queries/run_all.js) reproduces the analyses and prints reconciliation on the selected imported collection.

The outputs here are independently calculated reference results from the JSONL, not a verified MongoDB console transcript. The exact source URL, licence, snapshot date and currency are unconfirmed. This is a single snapshot of menu listings, not transaction or stockout history.

## Conclusion

The results provide two practical decisions: prioritize a small group of partners for menu availability checks and use separate category price benchmarks during menu reviews. Follow-up measurements, confirmed item definitions and sales/cost information are needed before drawing stronger managerial conclusions.

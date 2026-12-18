# Data Quality and Verification



| Check | Source count | Action | Expected count after import |
| --- | ---: | --- | ---: |
| Total menu listings | 7,344 | Retain all | 7,344 |
| Restaurant IDs | 306 | Retain | 306 |
| Missing or null required fields | 0 | No imputation | 0 |
| Invalid field types | 0 | Preserve numeric and Boolean types | 0 |
| Duplicate listing IDs | 0 | No deletion | 0 |
| Duplicate restaurant–item pairs | 0 | No deletion | 0 |
| Non-positive prices | 0 | No correction | 0 |
| Names with multiple category labels | 17 of 26 | Retain and flag for review | 17 |
| Names with varying vegetarian labels | 26 of 26 | Retain and flag for review | 26 |

Name-level variation alone is not evidence of an erroneous value: restaurants may use similar names for different recipes or serving formats. A restaurant partner or menu owner should confirm the actual classification. External restaurant records, item descriptions and currency information were not available for validation.

## Reconciliation

- 6,890 available + 454 unavailable = 7,344 listings.
- 306 restaurant groups contain 7,344 listings and 454 unavailable items in total.
- Each restaurant has between 17 and 26 listings.
- Available category counts: 3,374 main + 1,033 dessert + 1,444 starter + 1,039 drink = 6,890.

Filtering to available items for the second business problem is an analytical selection, not deletion or cleaning.

## Reproducibility

The [Python source check](../queries/check_source.py) produces the [source verification log](../results/source_check_output.txt) and calculates both business answers independently. The [MongoDB script](../queries/run_all.js) performs the corresponding checks and reconciles results on an imported collection. I



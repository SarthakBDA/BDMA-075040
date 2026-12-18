# Data Dictionary — Restaurant Menu Analytics

## Source and scope

The supplied original file is `restaurant_menu_items.jsonl`, described as a Kaggle download. It contains 7,344 listings across 306 restaurant IDs. The exact Kaggle URL, redistribution licence, currency and snapshot date have not been confirmed. The file is independent of the synthetic cricket dataset in Assignment 1.

One document represents one menu-item listing at one restaurant. It is not an order, sale, inventory count or customer review. All fields below are present in the independently checked original JSONL.

| Field | Intended BSON type | Meaning / unit | Allowed values or observed rule | Missing allowed? |
| --- | --- | --- | --- | --- |
| `_id` | String | Unique listing identifier | Non-empty MENU-prefixed ID; unique | No |
| `restaurant_id` | String | Restaurant identifier | REST-prefixed ID; repeats across listings | No |
| `item_name` | String | Recorded food/drink name | Non-empty; 26 distinct names | No |
| `category` | String | Recorded menu classification | main, starter, dessert, drink | No |
| `price` | Number | Listed price, currency units unspecified | Positive numeric value | No |
| `is_available` | Boolean | Recorded availability at snapshot | true or false | No |
| `is_vegetarian` | Boolean | Recorded vegetarian label | true or false | No |

## Sample document

```json
{
  "_id": "MENU-010001",
  "category": "main",
  "is_vegetarian": false,
  "price": 23.2,
  "restaurant_id": "REST-1001",
  "item_name": "Spicy Tuna Roll",
  "is_available": true
}
```

Restaurant ID is a logical reference to a restaurant entity. A restaurant can have many menu listings. No external restaurant collection was supplied for this assignment, so referential integrity across collections is unverified. The recorded category and vegetarian labels are not necessarily consistent across restaurants; the observed variation is documented in the [quality report](DATA_QUALITY.md).

## Calculated metrics

| Metric | Definition |
| --- | --- |
| Total listings | Count of all menu documents in the selected population |
| Available listings | Count where is_available is true |
| Unavailable listings | Count where is_available is false |
| Restaurant unavailability rate (%) | Unavailable listings at a restaurant / all its listings × 100 |
| Category average listed price | Sum of prices of available listings in the category / count of those listings |
| Category price range | Minimum and maximum listed price of available listings in that category |

When importing CSV, check that price is numeric and the two flags are Boolean rather than strings. The original JSONL preserves these types. The [data source note](../data/README.md) records the provenance and checksum.

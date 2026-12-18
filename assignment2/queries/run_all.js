// BDMA Assignment 2 | Roll no. 075040
// Read-only MongoDB script. Select the database containing the imported JSONL first.
// Change the collection name below if yours is different.
(() => {
  const menu = db.getCollection("restaurant_menu_items");
  const show = (label, value) => { print("\n" + label); printjson(value); };

  const total = menu.countDocuments({});
  if (total === 0) throw new Error("Wrong database/collection or no documents imported.");

  const availability = menu.aggregate([
    { $group: { _id: "$is_available", count: { $sum: 1 } } }
  ]).toArray();
  const available = menu.countDocuments({ is_available: true });
  const unavailable = menu.countDocuments({ is_available: false });

  show("Quality checks", {
    total,
    missing_or_null_fields: menu.countDocuments({
      $or: ["_id", "restaurant_id", "item_name", "category", "price", "is_available", "is_vegetarian"]
        .map(f => ({ [f]: null }))
    }),
    invalid_field_types: menu.countDocuments({
      $expr: { $or: [
        ...["_id", "restaurant_id", "item_name", "category"]
          .map(f => ({ $ne: [{ $type: "$" + f }, "string"] })),
        { $not: [{ $isNumber: "$price" }] },
        { $ne: [{ $type: "$is_available" }, "bool"] },
        { $ne: [{ $type: "$is_vegetarian" }, "bool"] }
      ]}
    }),
    non_positive_prices: menu.countDocuments({ price: { $lte: 0 } }),
    duplicate_restaurant_item_pairs: menu.aggregate([
      { $group: { _id: { restaurant: "$restaurant_id", item: "$item_name" }, n: { $sum: 1 } } },
      { $match: { n: { $gt: 1 } } },
      { $count: "duplicate_pairs" }
    ]).toArray()[0]?.duplicate_pairs ?? 0,
    availability
  });

  // One name appearing under multiple labels is a review flag, not proof of an error.
  show("Names with varying category or vegetarian labels", menu.aggregate([
    { $group: { _id: "$item_name", categories: { $addToSet: "$category" },
      vegetarian_flags: { $addToSet: "$is_vegetarian" } } },
    { $group: { _id: null, distinct_names: { $sum: 1 },
      varying_category: { $sum: { $cond: [{ $gt: [{ $size: "$categories" }, 1] }, 1, 0] } },
      varying_vegetarian: { $sum: { $cond: [{ $gt: [{ $size: "$vegetarian_flags" }, 1] }, 1, 0] } }
    } }
  ]).toArray());

  // Business problem 1: rank restaurant partners by unavailable listing rate.
  const restaurantGrouping = {
    $group: {
      _id: "$restaurant_id",
      total_listings: { $sum: 1 },
      unavailable: { $sum: { $cond: [{ $eq: ["$is_available", false] }, 1, 0] } }
    }
  };
  const priority = menu.aggregate([
    restaurantGrouping,
    { $set: { rate_raw: { $multiply: [{ $divide: ["$unavailable", "$total_listings"] }, 100] } } },
    { $sort: { rate_raw: -1, _id: 1 } },
    { $limit: 5 },
    { $project: { _id: 0, restaurant: "$_id", total_listings: 1, unavailable: 1,
        unavailable_rate: { $round: ["$rate_raw", 2] } } }
  ]).toArray();
  show("Problem 1: priority restaurants", priority);

  // Business problem 2: price benchmarks for currently available menu listings.
  const prices = menu.aggregate([
    { $match: { is_available: true } },
    { $group: {
      _id: "$category", available_listings: { $sum: 1 },
      average_raw: { $avg: "$price" }, minimum_price: { $min: "$price" },
      maximum_price: { $max: "$price" }
    } },
    { $sort: { average_raw: -1, _id: 1 } },
    { $project: { _id: 0, category: "$_id", available_listings: 1,
      average_price: { $round: ["$average_raw", 2] }, minimum_price: 1, maximum_price: 1 } }
  ]).toArray();
  show("Problem 2: listed price benchmarks (currency unspecified)", prices);

  const restaurantTotals = menu.aggregate([
    restaurantGrouping,
    { $group: { _id: null, restaurants: { $sum: 1 }, listings: { $sum: "$total_listings" },
      unavailable: { $sum: "$unavailable" }, min_menu: { $min: "$total_listings" },
      max_menu: { $max: "$total_listings" } } }
  ]).toArray()[0];
  const topTotal = priority.reduce((s, r) => s + Number(r.total_listings), 0);
  const topUnavailable = priority.reduce((s, r) => s + Number(r.unavailable), 0);
  const priceTotal = prices.reduce((s, r) => s + Number(r.available_listings), 0);
  show("Reconciliation", {
    restaurants: restaurantTotals.restaurants,
    total,
    available,
    unavailable,
    platform_unavailable_rate: Number((100 * unavailable / total).toFixed(2)),
    restaurant_listing_sum: restaurantTotals.listings,
    restaurant_unavailable_sum: restaurantTotals.unavailable,
    min_menu_size: restaurantTotals.min_menu,
    max_menu_size: restaurantTotals.max_menu,
    category_available_sum: priceTotal,
    top_five_total: topTotal,
    top_five_unavailable: topUnavailable,
    top_five_unavailable_rate: Number((100 * topUnavailable / topTotal).toFixed(2)),
    counts_match: total === available + unavailable &&
      total === Number(restaurantTotals.listings) &&
      unavailable === Number(restaurantTotals.unavailable) &&
      available === priceTotal
  });
})();

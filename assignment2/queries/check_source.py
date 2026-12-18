"""Independently check the external JSONL dataset and reproduce the two analyses."""
import collections
import decimal
import hashlib
import json
import pathlib
import sys

source = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parents[1] / "data/restaurant_menu_items.jsonl"
rows = [json.loads(line, parse_float=decimal.Decimal) for line in source.read_text().splitlines() if line.strip()]
fields = {"_id": str, "restaurant_id": str, "item_name": str, "category": str, "is_available": bool, "is_vegetarian": bool}
missing = sum(any(row.get(k) is None for k in (*fields, "price")) for row in rows)
bad = sum(any(type(row.get(k)) is not t for k,t in fields.items()) or type(row.get("price")) not in (int, decimal.Decimal) for row in rows)
assert missing == bad == 0
ids = collections.Counter(r["_id"] for r in rows)
pairs = collections.Counter((r["restaurant_id"], r["item_name"]) for r in rows)
non_positive = sum(r["price"] <= 0 for r in rows)
assert len(ids) == len(rows) and not non_positive
assert max(pairs.values()) == 1
restaurants = collections.defaultdict(list)
categories = collections.defaultdict(list)
names = collections.defaultdict(list)
for r in rows:
    restaurants[r["restaurant_id"]].append(r)
    names[r["item_name"]].append(r)
    if r["is_available"]:
        categories[r["category"]].append(r["price"])
available = sum(r["is_available"] for r in rows)
unavailable = len(rows) - available
rank = [(k,len(v),sum(not r["is_available"] for r in v)) for k,v in restaurants.items()]
rank.sort(key=lambda x: (-decimal.Decimal(x[2])/x[1], x[0]))
price = [(k,len(v),sum(v)/len(v),min(v),max(v)) for k,v in categories.items()]
price.sort(key=lambda x: (-x[2],x[0]))
assert sum(x[1] for x in rank) == len(rows)
assert sum(x[2] for x in rank) == unavailable
assert sum(x[1] for x in price) == available
print("SHA256:", hashlib.sha256(source.read_bytes()).hexdigest())
print(f"Listings: {len(rows)}; restaurants: {len(restaurants)}; available: {available}; unavailable: {unavailable}; rate: {100*unavailable/len(rows):.2f}%")
print(f"Missing/null: {missing}; invalid types: {bad}; duplicate IDs: {len(rows)-len(ids)}; duplicate pairs: {sum(n>1 for n in pairs.values())}; non-positive prices: {non_positive}")
print(f"Distinct names: {len(names)}; varying categories: {sum(len({r['category'] for r in v})>1 for v in names.values())}; varying vegetarian flags: {sum(len({r['is_vegetarian'] for r in v})>1 for v in names.values())}")
print("Menu range:", min(x[1] for x in rank), max(x[1] for x in rank))
print("Problem 1: restaurant,total,unavailable,rate_percent")
for k,n,u in rank[:5]: print(f"{k},{n},{u},{100*u/n:.2f}")
t=sum(x[1] for x in rank[:5]); u=sum(x[2] for x in rank[:5])
print(f"Top five: {u}/{t} = {100*u/t:.2f}%")
print("Problem 2: category,available,average,min,max")
for k,n,a,lo,hi in price: print(f"{k},{n},{a:.2f},{lo:.2f},{hi:.2f}")
print("Reconciliation: PASS")

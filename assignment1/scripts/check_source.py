"""Independent verification of synthetic raw input and reference clean snapshots."""
import json
from pathlib import Path
from collections import Counter, defaultdict
from datetime import datetime

BASE = Path(__file__).resolve().parents[1]
def read(path):
    return json.loads((BASE / 'data' / path).read_text())

players = read('players_raw.json')
matches = read('matches_raw.json')
raw = read('batting_raw.json')
pmap = {p['_id']: p for p in players}
mmap = {m['_id']: m for m in matches}
assert len(pmap) == len(players) == 12
assert len(mmap) == len(matches) == 6
clean_players = [{**p, 'role': p['role'].strip().lower(), 'profile': {**p['profile'], 'age': int(p['profile']['age'])}} for p in players]
clean_matches = [{**m, 'format': m['format'].strip().upper(), 'date': {'$date': datetime.fromisoformat(m['date']).isoformat()+'Z'}} for m in matches]
assert clean_players == read('cleaned/players.json')
assert clean_matches == read('cleaned/matches.json')
accepted, quarantine, seen = [], [], set()
for r in raw:
    pid, mid, bid = r['player_id'], r['match_id'], r['performance_id']
    stats = r['batting']
    runs, balls = int(stats['runs']), int(stats['balls'])
    if bid in seen: reason = 'duplicate performance ID'
    elif not all((bid,pid,mid)): reason = 'missing required ID'
    elif pid not in pmap or mid not in mmap: reason = 'broken reference'
    elif pmap[pid]['team'] not in mmap[mid]['teams'].values(): reason = 'player team not in match'
    elif runs < 0 or not 1 <= balls <= 120 or type(stats['dismissed']) is not bool: reason = 'invalid batting values'
    else:
        seen.add(bid)
        accepted.append({'_id':bid,'player_id':pid,'match_id':mid,'batting':{**stats,'runs':runs,'balls':balls}})
        continue
    quarantine.append((r['_id'],reason))
assert accepted == read('cleaned/batting.json')
assert len(raw) == len(accepted) + len(quarantine) == 40
assert len(accepted) == 36
assert len({(r['player_id'],r['match_id']) for r in accepted}) == len(accepted)
assert Counter(r['match_id'] for r in accepted) == Counter({m:6 for m in mmap})
print('Source verification: PASS')
print(f'Players: {len(players)}; matches: {len(matches)}; raw batting: {len(raw)}; clean: {len(accepted)}; quarantine: {len(quarantine)}')
for rid,reason in quarantine: print(rid,reason)
print('Half-centuries (performance ID, player, match, runs):')
for r in sorted((r for r in accepted if r['batting']['runs']>=50), key=lambda r:(-r['batting']['runs'],r['_id'])):
    print(r['_id'],r['player_id'],r['match_id'],r['batting']['runs'])
print('Dismissed:',sum(r['batting']['dismissed'] for r in accepted))
print('Not out:',sum(not r['batting']['dismissed'] for r in accepted))
team_totals, player_totals = defaultdict(lambda:[0,0,0]), defaultdict(lambda:[0,0,0])
for r in accepted:
    p=pmap[r['player_id']]
    for agg,key in [(team_totals,p['team']), (player_totals,p['_id'])]:
        agg[key][0]+=r['batting']['runs']; agg[key][1]+=r['batting']['balls']; agg[key][2]+=1
print('Team totals (runs, balls, sampled innings):')
for k,v in sorted(team_totals.items(),key=lambda item:(-item[1][0], item[0])): print(k,*v)
print('Top three players (runs, balls, innings, strike rate):')
for k,v in sorted(player_totals.items(),key=lambda item:(-item[1][0], item[0]))[:3]: print(k,pmap[k]['name'],*v,round(100*v[0]/v[1],2))

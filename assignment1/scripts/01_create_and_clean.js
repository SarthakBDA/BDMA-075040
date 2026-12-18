// Assignment 1 | Sarthak | 075040
// Self-contained MongoDB setup and cleaning. No credentials are included.
(() => {
  const cricket = db.getSiblingDB("bdma075040_assignment1_cricket");
  const collectionNames = ["raw_players","raw_matches","raw_batting","players","matches","batting","batting_quarantine"];
  if (collectionNames.some(n => cricket.getCollectionNames().includes(n))) {
    throw new Error("Assignment collections already exist. Use a fresh database or remove only the assignment collections after backup.");
  }
  const playersRaw = [
  {
    "_id": "P001",
    "name": "Player 01",
    "team": "Falcons",
    "role": "Opener",
    "profile": {
      "batting_hand": "right",
      "age": "22"
    }
  },
  {
    "_id": "P002",
    "name": "Player 02",
    "team": "Falcons",
    "role": "middle order",
    "profile": {
      "batting_hand": "left",
      "age": 23
    }
  },
  {
    "_id": "P003",
    "name": "Player 03",
    "team": "Falcons",
    "role": "all-rounder",
    "profile": {
      "batting_hand": "right",
      "age": 24
    }
  },
  {
    "_id": "P004",
    "name": "Player 04",
    "team": "Titans",
    "role": "opener",
    "profile": {
      "batting_hand": "left",
      "age": 25
    }
  },
  {
    "_id": "P005",
    "name": "Player 05",
    "team": "Titans",
    "role": "Middle order",
    "profile": {
      "batting_hand": "right",
      "age": 26
    }
  },
  {
    "_id": "P006",
    "name": "Player 06",
    "team": "Titans",
    "role": "all-rounder",
    "profile": {
      "batting_hand": "left",
      "age": 27
    }
  },
  {
    "_id": "P007",
    "name": "Player 07",
    "team": "Royals",
    "role": "opener",
    "profile": {
      "batting_hand": "right",
      "age": 28
    }
  },
  {
    "_id": "P008",
    "name": "Player 08",
    "team": "Royals",
    "role": "middle order",
    "profile": {
      "batting_hand": "left",
      "age": 22
    }
  },
  {
    "_id": "P009",
    "name": "Player 09",
    "team": "Royals",
    "role": "All-rounder",
    "profile": {
      "batting_hand": "right",
      "age": 23
    }
  },
  {
    "_id": "P010",
    "name": "Player 10",
    "team": "Warriors",
    "role": "opener",
    "profile": {
      "batting_hand": "left",
      "age": 24
    }
  },
  {
    "_id": "P011",
    "name": "Player 11",
    "team": "Warriors",
    "role": "middle order",
    "profile": {
      "batting_hand": "right",
      "age": 25
    }
  },
  {
    "_id": "P012",
    "name": "Player 12",
    "team": "Warriors",
    "role": "all-rounder",
    "profile": {
      "batting_hand": "left",
      "age": 26
    }
  }
];
  const matchesRaw = [
  {
    "_id": "M001",
    "date": "2026-01-10",
    "teams": {
      "home": "Falcons",
      "away": "Titans"
    },
    "venue": {
      "name": "Central Oval",
      "city": "Delhi"
    },
    "format": "T20"
  },
  {
    "_id": "M002",
    "date": "2026-01-12",
    "teams": {
      "home": "Royals",
      "away": "Warriors"
    },
    "venue": {
      "name": "Riverside Ground",
      "city": "Delhi"
    },
    "format": "T20"
  },
  {
    "_id": "M003",
    "date": "2026-01-14",
    "teams": {
      "home": "Falcons",
      "away": "Royals"
    },
    "venue": {
      "name": "Central Oval",
      "city": "Delhi"
    },
    "format": " t20 "
  },
  {
    "_id": "M004",
    "date": "2026-01-16",
    "teams": {
      "home": "Titans",
      "away": "Warriors"
    },
    "venue": {
      "name": "Riverside Ground",
      "city": "Delhi"
    },
    "format": "T20"
  },
  {
    "_id": "M005",
    "date": "2026-01-18",
    "teams": {
      "home": "Falcons",
      "away": "Warriors"
    },
    "venue": {
      "name": "Central Oval",
      "city": "Delhi"
    },
    "format": "T20"
  },
  {
    "_id": "M006",
    "date": "2026-01-20",
    "teams": {
      "home": "Titans",
      "away": "Royals"
    },
    "venue": {
      "name": "Riverside Ground",
      "city": "Delhi"
    },
    "format": "T20"
  }
];
  const battingRaw = [
  {
    "_id": "R001",
    "performance_id": "B001",
    "player_id": "P001",
    "match_id": "M001",
    "batting": {
      "runs": "52",
      "balls": 34,
      "dismissed": true
    }
  },
  {
    "_id": "R002",
    "performance_id": "B002",
    "player_id": "P002",
    "match_id": "M001",
    "batting": {
      "runs": 31,
      "balls": 24,
      "dismissed": true
    }
  },
  {
    "_id": "R003",
    "performance_id": "B003",
    "player_id": "P003",
    "match_id": "M001",
    "batting": {
      "runs": 19,
      "balls": 12,
      "dismissed": false
    }
  },
  {
    "_id": "R004",
    "performance_id": "B004",
    "player_id": "P004",
    "match_id": "M001",
    "batting": {
      "runs": 47,
      "balls": 32,
      "dismissed": true
    }
  },
  {
    "_id": "R005",
    "performance_id": "B005",
    "player_id": "P005",
    "match_id": "M001",
    "batting": {
      "runs": 25,
      "balls": 20,
      "dismissed": true
    }
  },
  {
    "_id": "R006",
    "performance_id": "B006",
    "player_id": "P006",
    "match_id": "M001",
    "batting": {
      "runs": 12,
      "balls": 9,
      "dismissed": false
    }
  },
  {
    "_id": "R007",
    "performance_id": "B007",
    "player_id": "P007",
    "match_id": "M002",
    "batting": {
      "runs": 66,
      "balls": 42,
      "dismissed": true
    }
  },
  {
    "_id": "R008",
    "performance_id": "B008",
    "player_id": "P008",
    "match_id": "M002",
    "batting": {
      "runs": 22,
      "balls": 19,
      "dismissed": true
    }
  },
  {
    "_id": "R009",
    "performance_id": "B009",
    "player_id": "P009",
    "match_id": "M002",
    "batting": {
      "runs": 15,
      "balls": 11,
      "dismissed": false
    }
  },
  {
    "_id": "R010",
    "performance_id": "B010",
    "player_id": "P010",
    "match_id": "M002",
    "batting": {
      "runs": 41,
      "balls": 29,
      "dismissed": true
    }
  },
  {
    "_id": "R011",
    "performance_id": "B011",
    "player_id": "P011",
    "match_id": "M002",
    "batting": {
      "runs": 38,
      "balls": 27,
      "dismissed": true
    }
  },
  {
    "_id": "R012",
    "performance_id": "B012",
    "player_id": "P012",
    "match_id": "M002",
    "batting": {
      "runs": 9,
      "balls": 8,
      "dismissed": false
    }
  },
  {
    "_id": "R013",
    "performance_id": "B013",
    "player_id": "P001",
    "match_id": "M003",
    "batting": {
      "runs": 28,
      "balls": 23,
      "dismissed": true
    }
  },
  {
    "_id": "R014",
    "performance_id": "B014",
    "player_id": "P002",
    "match_id": "M003",
    "batting": {
      "runs": 55,
      "balls": 35,
      "dismissed": true
    }
  },
  {
    "_id": "R015",
    "performance_id": "B015",
    "player_id": "P003",
    "match_id": "M003",
    "batting": {
      "runs": 11,
      "balls": 8,
      "dismissed": false
    }
  },
  {
    "_id": "R016",
    "performance_id": "B016",
    "player_id": "P007",
    "match_id": "M003",
    "batting": {
      "runs": 73,
      "balls": 46,
      "dismissed": true
    }
  },
  {
    "_id": "R017",
    "performance_id": "B017",
    "player_id": "P008",
    "match_id": "M003",
    "batting": {
      "runs": "18",
      "balls": 14,
      "dismissed": true
    }
  },
  {
    "_id": "R018",
    "performance_id": "B018",
    "player_id": "P009",
    "match_id": "M003",
    "batting": {
      "runs": 21,
      "balls": 15,
      "dismissed": false
    }
  },
  {
    "_id": "R019",
    "performance_id": "B019",
    "player_id": "P004",
    "match_id": "M004",
    "batting": {
      "runs": 61,
      "balls": 40,
      "dismissed": true
    }
  },
  {
    "_id": "R020",
    "performance_id": "B020",
    "player_id": "P005",
    "match_id": "M004",
    "batting": {
      "runs": 16,
      "balls": 13,
      "dismissed": true
    }
  },
  {
    "_id": "R021",
    "performance_id": "B021",
    "player_id": "P006",
    "match_id": "M004",
    "batting": {
      "runs": 24,
      "balls": 17,
      "dismissed": false
    }
  },
  {
    "_id": "R022",
    "performance_id": "B022",
    "player_id": "P010",
    "match_id": "M004",
    "batting": {
      "runs": 33,
      "balls": 25,
      "dismissed": true
    }
  },
  {
    "_id": "R023",
    "performance_id": "B023",
    "player_id": "P011",
    "match_id": "M004",
    "batting": {
      "runs": 44,
      "balls": 30,
      "dismissed": true
    }
  },
  {
    "_id": "R024",
    "performance_id": "B024",
    "player_id": "P012",
    "match_id": "M004",
    "batting": {
      "runs": 18,
      "balls": 12,
      "dismissed": false
    }
  },
  {
    "_id": "R025",
    "performance_id": "B025",
    "player_id": "P001",
    "match_id": "M005",
    "batting": {
      "runs": 45,
      "balls": 32,
      "dismissed": true
    }
  },
  {
    "_id": "R026",
    "performance_id": "B026",
    "player_id": "P002",
    "match_id": "M005",
    "batting": {
      "runs": 27,
      "balls": 21,
      "dismissed": true
    }
  },
  {
    "_id": "R027",
    "performance_id": "B027",
    "player_id": "P003",
    "match_id": "M005",
    "batting": {
      "runs": 36,
      "balls": 23,
      "dismissed": false
    }
  },
  {
    "_id": "R028",
    "performance_id": "B028",
    "player_id": "P010",
    "match_id": "M005",
    "batting": {
      "runs": 58,
      "balls": 38,
      "dismissed": true
    }
  },
  {
    "_id": "R029",
    "performance_id": "B029",
    "player_id": "P011",
    "match_id": "M005",
    "batting": {
      "runs": 12,
      "balls": 10,
      "dismissed": true
    }
  },
  {
    "_id": "R030",
    "performance_id": "B030",
    "player_id": "P012",
    "match_id": "M005",
    "batting": {
      "runs": 30,
      "balls": 21,
      "dismissed": false
    }
  },
  {
    "_id": "R031",
    "performance_id": "B031",
    "player_id": "P004",
    "match_id": "M006",
    "batting": {
      "runs": 39,
      "balls": 28,
      "dismissed": true
    }
  },
  {
    "_id": "R032",
    "performance_id": "B032",
    "player_id": "P005",
    "match_id": "M006",
    "batting": {
      "runs": 62,
      "balls": 39,
      "dismissed": true
    }
  },
  {
    "_id": "R033",
    "performance_id": "B033",
    "player_id": "P006",
    "match_id": "M006",
    "batting": {
      "runs": 8,
      "balls": 7,
      "dismissed": false
    }
  },
  {
    "_id": "R034",
    "performance_id": "B034",
    "player_id": "P007",
    "match_id": "M006",
    "batting": {
      "runs": 49,
      "balls": 33,
      "dismissed": true
    }
  },
  {
    "_id": "R035",
    "performance_id": "B035",
    "player_id": "P008",
    "match_id": "M006",
    "batting": {
      "runs": 31,
      "balls": 24,
      "dismissed": true
    }
  },
  {
    "_id": "R036",
    "performance_id": "B036",
    "player_id": "P009",
    "match_id": "M006",
    "batting": {
      "runs": 20,
      "balls": 14,
      "dismissed": false
    }
  },
  {
    "_id": "R037",
    "performance_id": "B001",
    "player_id": "P001",
    "match_id": "M001",
    "batting": {
      "runs": "52",
      "balls": 34,
      "dismissed": true
    }
  },
  {
    "_id": "R038",
    "performance_id": "B037",
    "player_id": null,
    "match_id": "M001",
    "batting": {
      "runs": 31,
      "balls": 24,
      "dismissed": true
    }
  },
  {
    "_id": "R039",
    "performance_id": "B038",
    "player_id": "P003",
    "match_id": "M001",
    "batting": {
      "runs": -4,
      "balls": 10,
      "dismissed": true
    }
  },
  {
    "_id": "R040",
    "performance_id": "B039",
    "player_id": "P004",
    "match_id": "M999",
    "batting": {
      "runs": 47,
      "balls": 32,
      "dismissed": true
    }
  }
];
  const integer = v => (typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v.trim()))) && Number.isInteger(Number(v)) ? Number(v) : NaN;
  const roles = ['opener','middle order','all-rounder'];
  const players = playersRaw.map(p => ({...p,role:p.role.trim().toLowerCase(),profile:{...p.profile,age:integer(p.profile.age)}}));
  if (players.some(p => !roles.includes(p.role) || !Number.isInteger(p.profile.age) || p.profile.age < 18 || p.profile.age > 50)) throw Error('Invalid player');
  const matches = matchesRaw.map(m => ({...m,format:m.format.trim().toUpperCase(),date:new Date(m.date+'T00:00:00Z')}));
  if (matches.some(m => m.format !== 'T20' || !Number.isFinite(m.date.getTime()) || m.teams.home === m.teams.away)) throw Error('Invalid match');
  const playerById = new Map(players.map(p => [p._id,p]));
  const matchById = new Map(matches.map(m => [m._id,m]));
  if (playerById.size !== players.length || matchById.size !== matches.length) throw Error('Duplicate dimension identifier');
  const accepted = [], rejected = [], seen = new Set();
  for (const row of battingRaw) {
    const p = playerById.get(row.player_id), m = matchById.get(row.match_id);
    const runs = integer(row.batting.runs), balls = integer(row.batting.balls);
    let reason = null;
    if (seen.has(row.performance_id)) reason = 'duplicate performance ID';
    else if (!row.player_id || !row.match_id || !row.performance_id) reason = 'missing required ID';
    else if (!p || !m) reason = 'broken reference';
    else if (![m.teams.home,m.teams.away].includes(p.team)) reason = 'player team not in match';
    else if (!Number.isInteger(runs) || runs < 0 || !Number.isInteger(balls) || balls < 1 || balls > 120 || typeof row.batting.dismissed !== 'boolean') reason = 'invalid batting values';
    if (reason) rejected.push({_id:row._id,reason,source:row});
    else { seen.add(row.performance_id); accepted.push({_id:row.performance_id,player_id:row.player_id,match_id:row.match_id,batting:{runs,balls,dismissed:row.batting.dismissed}}); }
  }
  for (const [name, docs] of Object.entries({raw_players:playersRaw,raw_matches:matchesRaw,raw_batting:battingRaw,players,matches,batting:accepted,batting_quarantine:rejected})) {
    cricket.createCollection(name); cricket.getCollection(name).insertMany(docs);
  }
  cricket.players.createIndex({team:1,role:1});
  cricket.matches.createIndex({date:1});
  cricket.batting.createIndex({player_id:1,match_id:1},{unique:true});
  cricket.batting.createIndex({match_id:1});
  printjson({database:cricket.getName(),players:players.length,matches:matches.length,raw_batting:battingRaw.length,clean_batting:accepted.length,quarantined:rejected.length});
})();

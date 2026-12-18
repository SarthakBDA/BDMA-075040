// Assignment 1 | Sarthak | 075040
(() => {
  const c = db.getSiblingDB('bdma075040_assignment1_cricket');
  if (!c.batting.countDocuments({})) throw Error('Run script 01 first');
  const show = (label, result) => { print('\n'+label); printjson(result); };
  const join = [{$lookup:{from:'players',localField:'player_id',foreignField:'_id',as:'player'}},{$lookup:{from:'matches',localField:'match_id',foreignField:'_id',as:'match'}}];
  const broken = c.batting.aggregate([...join,{$match:{$or:[{player:{$size:0}},{match:{$size:0}}]}},{$count:'n'}]).toArray()[0]?.n ?? 0;
  const badTeam = c.batting.aggregate([...join,{$unwind:'$player'},{$unwind:'$match'},{$match:{$expr:{$not:[{$in:['$player.team',['$match.teams.home','$match.teams.away']]}]}}},{$count:'n'}]).toArray()[0]?.n ?? 0;
  const invalidStats = c.batting.countDocuments({$nor:[{'batting.runs':{$type:'number',$gte:0},'batting.balls':{$type:'number',$gte:1,$lte:120},'batting.dismissed':{$type:'bool'}}]});
  const raw = c.raw_batting.countDocuments({}), clean = c.batting.countDocuments({}), rejected = c.batting_quarantine.countDocuments({});
  show('Validation', {raw,clean,rejected,reconciles:raw===clean+rejected,players:c.players.countDocuments({}),matches:c.matches.countDocuments({}),bad_references:broken,bad_team:badTeam,invalid_stats:invalidStats,valid_matches:c.matches.countDocuments({date:{$type:'date'},format:'T20'}),valid_players:c.players.countDocuments({role:{$in:['opener','middle order','all-rounder']},'profile.age':{$type:'number',$gte:18,$lte:50}})});
  show('1. Find and sort half-centuries',c.batting.find({'batting.runs':{$gte:50}},{_id:1,player_id:1,match_id:1,'batting.runs':1}).sort({'batting.runs':-1,_id:1}).toArray());
  show('2. Count dismissed and not-out performances',{dismissed:c.batting.countDocuments({'batting.dismissed':true}),not_out:c.batting.countDocuments({'batting.dismissed':false})});
  show('3. Match and player details for half-centuries',c.batting.aggregate([{$match:{'batting.runs':{$gte:50}}},...join,{$unwind:'$player'},{$unwind:'$match'},{$project:{_id:0,player:'$player.name',team:'$player.team',date:'$match.date',runs:'$batting.runs'}},{$sort:{runs:-1,player:1}}]).toArray());
  show('4. Sampled runs by team',c.batting.aggregate([join[0],{$unwind:'$player'},{$group:{_id:'$player.team',runs:{$sum:'$batting.runs'},balls:{$sum:'$batting.balls'},innings:{$sum:1}}},{$sort:{runs:-1,_id:1}}]).toArray());
  show('5. Top three players by total runs and aggregate strike rate',c.batting.aggregate([{$group:{_id:'$player_id',runs:{$sum:'$batting.runs'},balls:{$sum:'$batting.balls'},innings:{$sum:1}}},{$sort:{runs:-1,_id:1}},{$limit:3},{$lookup:{from:'players',localField:'_id',foreignField:'_id',as:'player'}},{$unwind:'$player'},{$project:{_id:1,name:'$player.name',runs:1,balls:1,innings:1,strike_rate:{$round:[{$multiply:[100,{$divide:['$runs','$balls']}]},2]}}}]).toArray());
})();

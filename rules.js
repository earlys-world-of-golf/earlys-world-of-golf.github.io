(function(root){
const leagues=[
 {name:"Rising Stars League",band:"1–12",max:12,color:"#e8c45d"},
 {name:"Galaxy League",band:"13–24",max:24,color:"#83b5b0"},
 {name:"Padawan League",band:"25–34",max:34,color:"#aaa2e4"},
 {name:"Highland League",band:"35–44",max:44,color:"#78b88a"},
 {name:"Farmers League",band:"45–54",max:54,color:"#f16a32"},
 {name:"Anchors League",band:"55+",max:Infinity,color:"#ef8587"}
];
const complete=p=>Number.isSafeInteger(p.r1)&&Number.isSafeInteger(p.r2);
const score=p=>p.r1+p.r2;
const leagueFor=rank=>leagues.find(l=>rank<=l.max);
function rankPlayers(players){
 const done=players.filter(complete).sort((a,b)=>score(a)-score(b)||a.r1-b.r1||a.name.localeCompare(b.name));
 let rows=[];let boundaryTie=false;
 for(let i=0;i<done.length;){
  let j=i+1;
  while(j<done.length&&score(done[j])===score(done[i])&&done[j].r1===done[i].r1)j++;
  const league=leagueFor(i+1),ambiguous=league!==leagueFor(j);
  boundaryTie ||= ambiguous;
  for(let k=i;k<j;k++)rows.push({...done[k],rank:i+1,total:score(done[k]),league:ambiguous?null:league.name,tied:j-i>1,ambiguous});
  i=j;
 }
 return {rows:[...rows,...players.filter(p=>!complete(p)).map(p=>({...p,rank:null,total:null,league:null}))],boundaryTie,completed:done.length};
}
const fmt=n=>Number.isInteger(n)?(n===0?"E":n>0?"+"+n:String(n)):"—";
const api={leagues,rankPlayers,fmt,complete};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.TOUR_RULES=api;
})(globalThis);

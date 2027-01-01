const data=window.TOUR_DATA, {leagues,rankPlayers,fmt}=window.TOUR_RULES;
const $=id=>document.getElementById(id);
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ranked=rankPlayers(data.players);
const final=Boolean(data.finalised)&&!ranked.boundaryTie;
function renderQual(){
 const q=$("player-search").value.trim().toLowerCase();
 const rows=ranked.rows.filter(p=>p.name.toLowerCase().includes(q));
 $("qual-rows").innerHTML=rows.map(p=>`<tr><td>${p.rank??"—"}${p.tied?"=":""}</td><td><strong>${esc(p.name)}</strong></td><td>${esc(p.platform)}</td><td>${fmt(p.r1)}</td><td>${fmt(p.r2)}</td><td class="score">${fmt(p.total)}</td><td>${p.ambiguous?"Admin decision needed":esc(p.league??"Awaiting both rounds")}</td></tr>`).join("")||`<tr><td colspan="7" class="empty">${q?"No matching players":'No qualifying scores have been published yet.'}</td></tr>`;
}
$("player-search").addEventListener("input",renderQual);
$("qual-count").textContent=ranked.completed+" completed · "+data.players.length+" players";
$("qual-status").textContent=final?"Final results":data.players.length?"Provisional results":"Awaiting scores";
$("league-col").textContent=final?"Assigned league":"Projected league";
$("qual-note").textContent=ranked.boundaryTie?"An unresolved tie crosses a league boundary. Administrators must confirm placement before finalising.":final?"Qualifying placements confirmed. Players without two rounds have no placement.":"League placements are provisional until qualification is finalised.";
$("league-grid").innerHTML=leagues.map(l=>{const members=final?ranked.rows.filter(p=>p.league===l.name):[];return `<article class="league-card" style="--league-color:${l.color}"><span class="rank-band">QUALIFYING POSITIONS ${l.band}</span><h3>${l.name}</h3>${final?members.length?`<ul>${members.map(p=>"<li>"+esc(p.name)+"</li>").join("")}</ul>`:"<p>No assigned players.</p>":"<p>Awaiting final qualification results.</p>"}</article>`}).join("");
const fields=[["course","Course"],["weather","Weather"],["wind","Wind speed / direction"],["greenSpeed","Green speed"],["greenFirmness","Green firmness"],["fairwayFirmness","Fairway firmness"],["timeOfDay","Time of day"],["pinPosition","Pin position"],["notes","Other settings"]];
$("condition-grid").innerHTML=[0,1].map(i=>`<article class="panel"><h3>Round ${i+1}</h3><dl>${fields.map(([k,label])=>`<div><dt>${label}</dt><dd>${esc(data.conditions[i]?.[k]||"To be confirmed")}</dd></div>`).join("")}</dl></article>`).join("");
$("weeks").innerHTML=Array.from({length:10},(_,i)=>{let w=i+1;return `<div class="schedule-row ${w===5||w===10?"major":""}"><strong>Week ${w}${w===5?" · Major":w===10?" · Finale":""}</strong><span>${w===5?"No promotion / relegation":"Course & dates TBC"}</span><span class="tag">${w===5||w===10?"Double points":"Standard points"}</span></div>`}).join("");
$("news-list").innerHTML=[...data.announcements].sort((a,b)=>b.date.localeCompare(a.date)).map(n=>`<article class="news"><time datetime="${esc(n.date)}">${esc(n.date)}</time><h3>${esc(n.title)}</h3><p>${esc(n.message)}</p></article>`).join("")||'<p class="empty">No announcements yet.</p>';
$("menu").addEventListener("click",()=>{const open=$("nav").classList.toggle("open");$("menu").setAttribute("aria-expanded",open)});
$("nav").addEventListener("click",()=>{$("nav").classList.remove("open");$("menu").setAttribute("aria-expanded","false")});
renderQual();

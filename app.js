const initialPlayers = [
 {name:"Alex Morgan",tier:"Tier 1",platform:"PC",events:6,points:684,form:"−2 · −4 · −1"},
 {name:"Jordan Taylor",tier:"Tier 1",platform:"PlayStation",events:6,points:642,form:"−1 · −3 · E"},
 {name:"Sam Williams",tier:"Tier 2",platform:"Xbox",events:6,points:598,form:"−3 · E · −2"},
 {name:"Chris Bennett",tier:"Tier 1",platform:"PC",events:5,points:571,form:"E · −2 · −1"},
 {name:"Jamie Clarke",tier:"Tier 2",platform:"PlayStation",events:6,points:554,form:"−1 · −1 · −3"},
 {name:"Ryan Walker",tier:"Tier 3",platform:"Xbox",events:6,points:519,form:"−2 · +1 · −1"},
 {name:"Morgan Lee",tier:"Tier 2",platform:"PC",events:5,points:486,form:"E · −2 · −2"},
 {name:"Taylor Reed",tier:"Tier 3",platform:"PlayStation",events:6,points:451,form:"−1 · E · −1"}
];
let players = JSON.parse(localStorage.getItem("golfTourPlayers") || "null") || initialPlayers;
let announcements = JSON.parse(localStorage.getItem("golfTourNews") || "null") || [];
let currentTier = "Overall";
const body = document.getElementById("leaderboard-body");
function renderLeaderboard(){
 const filtered = currentTier === "Overall" ? [...players] : players.filter(p=>p.tier===currentTier);
 filtered.sort((a,b)=>b.points-a.points);
 body.innerHTML = filtered.map((p,i)=>`<tr><td>${String(i+1).padStart(2,"0")}</td><td class="player">${escapeHTML(p.name)}<br><span style="font-size:9px;color:#879187;font-weight:400">${p.tier}</span></td><td><span class="platform">${escapeHTML(p.platform)}</span></td><td>${p.events}</td><td class="points">${p.points.toLocaleString()}</td><td class="form">${escapeHTML(p.form)}</td></tr>`).join("") || '<tr><td colspan="6">No players in this tier yet.</td></tr>';
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));btn.classList.add("active");currentTier=btn.dataset.tier;renderLeaderboard();}));
function renderNews(){
 const list=document.getElementById("news-list");
 const defaults=`<article class="news-item"><span class="news-date">01 JAN 2027</span><div><h3>Welcome to the new tour hub</h3><p>This is the home for tournament results, tier standings and season updates.</p></div><span class="news-tag">GENERAL</span></article><article class="news-item"><span class="news-date">COMING SOON</span><div><h3>Season 01 competition details</h3><p>Event schedule, format and player information will be published here.</p></div><span class="news-tag">SEASON</span></article>`;
 list.innerHTML=announcements.length ? announcements.map(n=>`<article class="news-item"><span class="news-date">${n.date}</span><div><h3>${escapeHTML(n.title)}</h3><p>${escapeHTML(n.message)}</p></div><span class="news-tag">UPDATE</span></article>`).join("")+defaults : defaults;
}
const dialog=document.getElementById("admin-dialog");
document.getElementById("open-admin").addEventListener("click",()=>{populatePlayers();dialog.showModal();});
document.getElementById("close-admin").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
function populatePlayers(){document.getElementById("admin-player").innerHTML=players.map((p,i)=>`<option value="${i}">${escapeHTML(p.name)} — ${p.tier}</option>`).join("");}
document.querySelectorAll(".admin-tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".admin-tab").forEach(b=>b.classList.remove("active"));btn.classList.add("active");document.querySelectorAll(".admin-panel").forEach(p=>p.classList.add("hidden"));document.getElementById(btn.dataset.panel).classList.remove("hidden");document.getElementById("admin-feedback").textContent="";}));
document.getElementById("save-score").addEventListener("click",()=>{const i=Number(document.getElementById("admin-player").value),points=Number(document.getElementById("admin-points").value);if(!Number.isFinite(points)||points<0){document.getElementById("admin-feedback").textContent="Enter a valid points total.";return;}players[i].points=points;localStorage.setItem("golfTourPlayers",JSON.stringify(players));renderLeaderboard();document.getElementById("admin-feedback").textContent="Saved in this browser. It is not yet visible to other players.";});
document.getElementById("publish-announcement").addEventListener("click",()=>{const title=document.getElementById("announcement-title").value.trim(),message=document.getElementById("announcement-message").value.trim();if(!title||!message){document.getElementById("admin-feedback").textContent="Please enter a title and message.";return;}announcements.unshift({title,message,date:new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}).toUpperCase()});localStorage.setItem("golfTourNews",JSON.stringify(announcements));renderNews();document.getElementById("announcement-title").value="";document.getElementById("announcement-message").value="";document.getElementById("admin-feedback").textContent="Announcement added in this browser only.";});
document.getElementById("menu-toggle").addEventListener("click",()=>document.getElementById("main-nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("main-nav").classList.remove("open")));
document.getElementById("discord-link").addEventListener("click",e=>{e.preventDefault();alert("Add your Discord invite URL in index.html by replacing the # on the Discord link.");});
renderLeaderboard();renderNews();

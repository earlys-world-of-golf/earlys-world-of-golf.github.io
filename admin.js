const $=id=>document.getElementById(id),data=JSON.parse(JSON.stringify(window.TOUR_DATA));
const {rankPlayers}=window.TOUR_RULES;
const fields=[["course","Course"],["weather","Weather"],["wind","Wind speed / direction"],["greenSpeed","Green speed"],["greenFirmness","Green firmness"],["fairwayFirmness","Fairway firmness"],["timeOfDay","Time of day"],["pinPosition","Pin position"],["notes","Other settings"]];
function el(tag,props={},children=[]){const e=document.createElement(tag);Object.assign(e,props);e.append(...children);return e}
function field(label,value,change,type="text"){const input=el("input",{type,value:value??""});input.addEventListener("input",()=>change(input.value));return el("label",{},[label,input]);}
function updatePreview(){
 const ranked=rankPlayers(data.players);
 $("preview").textContent=ranked.completed+" completed / "+data.players.length+" entered"+(ranked.boundaryTie?" — unresolved tie across league boundary. Finalisation blocked.":"");
}
function renderPlayers(){
 $("players").replaceChildren(...data.players.map((p,i)=>{
 const name=el("input",{value:p.name,placeholder:"Gamertag",className:"player-name"});name.addEventListener("input",()=>{p.name=name.value;updatePreview()});
 const platform=el("select");["PC","PlayStation","Xbox","Not specified"].forEach(x=>platform.append(el("option",{value:x,textContent:x})));platform.value=p.platform;platform.addEventListener("change",()=>p.platform=platform.value);
 const scores=["r1","r2"].map(k=>{const x=el("input",{type:"number",step:"1",value:p[k]??"",placeholder:"—"});x.addEventListener("input",()=>{p[k]=x.value===""?null:Number(x.value);updatePreview()});return x});
 const remove=el("button",{className:"button danger",textContent:"Remove"});remove.addEventListener("click",()=>{data.players.splice(i,1);renderPlayers()});
 return el("tr",{},[name,platform,...scores,remove].map(x=>el("td",{},[x])));
 }));updatePreview();
}
$("add-player").addEventListener("click",()=>{data.players.push({name:"",platform:"Not specified",r1:null,r2:null});renderPlayers()});
$("finalised").checked=data.finalised;
$("conditions").replaceChildren(...[0,1].map(i=>el("div",{},[el("h3",{textContent:"Round "+(i+1)}),el("div",{className:"field-grid"},fields.map(([k,label])=>field(label,data.conditions[i][k],v=>data.conditions[i][k]=v)))])));
function renderNews(){
 $("announcements").replaceChildren(...data.announcements.map((n,i)=>{
  const message=el("textarea",{value:n.message});message.addEventListener("input",()=>n.message=message.value);
  const remove=el("button",{className:"button danger",textContent:"Remove announcement"});remove.addEventListener("click",()=>{data.announcements.splice(i,1);renderNews()});
  return el("div",{className:"news"},[field("Date",n.date,v=>n.date=v,"date"),field("Title",n.title,v=>n.title=v),el("label",{},["Message",message]),el("div",{className:"actions"},[remove])]);
 }));
}
$("add-news").addEventListener("click",()=>{data.announcements.push({title:"",date:new Date().toISOString().slice(0,10),message:""});renderNews()});
$("export").addEventListener("click",()=>{
 const status=$("status");const fail=t=>{status.className="error";status.textContent=t};
 for(const p of data.players){p.name=p.name.trim();if(!p.name)return fail("Enter a name for every player.");if([p.r1,p.r2].some(n=>n!==null&&!Number.isSafeInteger(n)))return fail("Round scores must be whole numbers or blank.")}
 if(new Set(data.players.map(p=>p.name.toLowerCase()+"|"+p.platform)).size!==data.players.length)return fail("Duplicate player and platform. Remove the duplicate.");
 if(data.announcements.some(n=>!n.title.trim()||!n.message.trim()||!n.date))return fail("Complete every announcement.");
 data.finalised=$("finalised").checked;const ranked=rankPlayers(data.players);
 if(data.finalised&&(!ranked.completed||ranked.boundaryTie))return fail("Cannot finalise without completed results or while a league boundary tie is unresolved.");
 const js="window.TOUR_DATA = "+JSON.stringify(data,null,2)+";\n";
 const url=URL.createObjectURL(new Blob([js],{type:"text/javascript"}));const a=el("a",{href:url,download:"data.js"});a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 status.className="success";status.textContent="File prepared. Upload data.js to GitHub to publish the changes.";
});
renderPlayers();renderNews();

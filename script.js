const DEFAULTS = {
  name:"yourname", handle:"@yourname",
  bio:"Developer, creator and internet enthusiast. Building things and breaking them.",
  avatar:"https://api.dicebear.com/9.x/shapes/svg?seed=beachlol&backgroundColor=241235",
  cover:"", accent:"#a855f7", accent2:"#6d28d9", font:"DM Sans",
  location:"United Kingdom", focus:"Development", timezone:"GMT",
  status:"available", verified:true,
  badges:["Developer","VR enthusiast","Creator"],
  socials:[
    {name:"GitHub",url:"https://github.com/beachlol",icon:"⌘"},
    {name:"Discord",url:"https://discord.com",icon:"◈"},
    {name:"YouTube",url:"https://youtube.com",icon:"▶"}
  ],
  music:{title:"Midnight City",artist:"M83",url:"",art:""}
};
const $ = id => document.getElementById(id);
let config = {...DEFAULTS};
try { config = {...DEFAULTS, ...JSON.parse(localStorage.getItem("profileConfig")||"{}")}; } catch {}
// When no local editor settings exist, load the exported repository config.
if (!localStorage.getItem("profileConfig")) {
  fetch("config.json").then(r => r.ok ? r.json() : null).then(remote => {
    if (remote) { config = {...DEFAULTS, ...remote}; applyConfig(config); }
  }).catch(() => {});
}
function applyConfig(c){
  document.documentElement.style.setProperty("--accent",c.accent||DEFAULTS.accent);
  document.documentElement.style.setProperty("--accent2",c.accent2||DEFAULTS.accent2);
  document.documentElement.style.setProperty("--font",`"${c.font||DEFAULTS.font}",sans-serif`);
  $("displayName").textContent=c.name||DEFAULTS.name;
  $("handle").textContent=c.handle||"@"+(c.name||"yourname").replace(/^@/,"");
  $("bio").textContent=c.bio||"";
  $("avatar").src=c.avatar||DEFAULTS.avatar;
  $("focus").textContent=c.focus||"";
  $("location").textContent=c.location||"";
  $("timezone").textContent=c.timezone||"";
  $("statusText").textContent=c.status||"available";
  $("presence").textContent=c.status||"online";
  $("verified").hidden=!c.verified;
  $("footerName").textContent=c.name||"yourname";
  $("badges").replaceChildren(...(c.badges||[]).map(x=>{const e=document.createElement("span");e.className="badge";e.textContent=x;return e;}));
  $("socials").replaceChildren(...(c.socials||[]).filter(x=>x.name&&x.url).map(x=>{
    const a=document.createElement("a");a.className="social-link";a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";
    const b=document.createElement("b");b.textContent=x.icon||"↗";const s=document.createElement("span");s.textContent=x.name;a.append(b,s);return a;
  }));
  $("trackTitle").textContent=c.music?.title||"No track selected";
  $("trackArtist").textContent=c.music?.artist||"";
  $("audio").src=c.music?.url||"";
  $("albumArt").textContent=c.music?.art?"": "♫";
  $("albumArt").style.backgroundImage=c.music?.art?`url("${c.music.art}")`:"";
  $("cover").style.backgroundImage=c.cover?`url("${c.cover}")`:"";
  document.title=`${c.name||"yourname"} — profile`;
}
applyConfig(config);
$("year").textContent=new Date().getFullYear();
const audio=$("audio"),play=$("playButton");
play.addEventListener("click",async()=>{
  if(!audio.src){alert("Add a direct audio file URL in the editor first.");return;}
  if(audio.paused){try{await audio.play();play.textContent="Ⅱ";}catch{alert("The audio file could not be played.");}}
  else{audio.pause();play.textContent="▶";}
});
audio.addEventListener("ended",()=>play.textContent="▶");
audio.addEventListener("timeupdate",()=>{if(audio.duration)$("progress").style.width=(audio.currentTime/audio.duration*100)+"%";});
function particles(){
 const canvas=$("particles"),ctx=canvas.getContext("2d");let dots=[];
 function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);dots=Array.from({length:Math.min(65,Math.floor(innerWidth/18))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.3,v:Math.random()*.22+.05,a:Math.random()*.35+.1}));}
 function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const d of dots){d.y-=d.v;if(d.y<0){d.y=innerHeight;d.x=Math.random()*innerWidth;}ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,Math.PI*2);ctx.fillStyle=`rgba(190,130,255,${d.a})`;ctx.fill();}requestAnimationFrame(draw);}
 addEventListener("resize",resize);resize();draw();
}
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)particles();

window.addEventListener("message",event=>{
  if(event.origin!==location.origin || event.data?.type!=="profile-preview")return;
  config={...DEFAULTS,...event.data.config};applyConfig(config);
});

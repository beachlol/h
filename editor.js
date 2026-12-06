const defaults={
 name:"yourname",handle:"@yourname",bio:"Developer, creator and internet enthusiast. Building things and breaking them.",
 avatar:"https://api.dicebear.com/9.x/shapes/svg?seed=beachlol&backgroundColor=241235",cover:"",
 accent:"#a855f7",accent2:"#6d28d9",font:"DM Sans",location:"United Kingdom",focus:"Development",timezone:"GMT",
 status:"available",verified:true,badges:["Developer","VR enthusiast","Creator"],
 socials:[{name:"GitHub",url:"https://github.com/beachlol",icon:"⌘"},{name:"Discord",url:"https://discord.com",icon:"◈"},{name:"YouTube",url:"https://youtube.com",icon:"▶"}],
 music:{title:"Midnight City",artist:"M83",url:"",art:""}
};
const $=id=>document.getElementById(id);
let cfg={...defaults};
try{cfg={...defaults,...JSON.parse(localStorage.getItem("profileConfig")||"{}")};}catch{}
function fill(){
 for(const key of ["name","handle","bio","avatar","cover","location","timezone","focus","status","accent","accent2","font"])$(key).value=cfg[key]??"";
 $("verified").checked=!!cfg.verified;$("badges").value=(cfg.badges||[]).join(", ");
 $("socials").value=(cfg.socials||[]).map(s=>`${s.name} | ${s.url} | ${s.icon||"↗"}`).join("\n");
 $("trackTitle").value=cfg.music?.title||"";$("trackArtist").value=cfg.music?.artist||"";
 $("trackUrl").value=cfg.music?.url||"";$("trackArt").value=cfg.music?.art||"";
}
function read(){
 const socials=$("socials").value.split("\n").map(line=>line.split("|").map(x=>x.trim())).filter(a=>a.length>=2&&a[0]&&a[1]).map(a=>({name:a[0],url:a[1],icon:a[2]||"↗"}));
 return {name:$("name").value.trim()||"yourname",handle:$("handle").value.trim()||"@yourname",bio:$("bio").value,
 avatar:$("avatar").value.trim(),cover:$("cover").value.trim(),location:$("location").value,timezone:$("timezone").value,focus:$("focus").value,status:$("status").value,
 verified:$("verified").checked,badges:$("badges").value.split(",").map(x=>x.trim()).filter(Boolean),
 accent:$("accent").value,accent2:$("accent2").value,font:$("font").value,socials,
 music:{title:$("trackTitle").value,artist:$("trackArtist").value,url:$("trackUrl").value.trim(),art:$("trackArt").value.trim()}};
}
function preview(){const data=read();const frame=$("preview");try{frame.contentWindow.postMessage({type:"profile-preview",config:data},"*");}catch{}}
$("editorForm").addEventListener("submit",e=>{e.preventDefault();cfg=read();localStorage.setItem("profileConfig",JSON.stringify(cfg));$("saveMessage").textContent="Saved in this browser. Export config.json to publish it.";preview();});
$("editorForm").addEventListener("input",preview);
$("exportButton").addEventListener("click",()=>{
 const data=read();const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="config.json";a.click();URL.revokeObjectURL(url);
 $("saveMessage").textContent="config.json exported. Upload it to your GitHub repository.";
});
$("resetButton").addEventListener("click",()=>{if(!confirm("Reset all profile settings to the defaults?"))return;cfg={...defaults};localStorage.removeItem("profileConfig");fill();preview();$("saveMessage").textContent="Defaults restored.";});
window.addEventListener("message",e=>{if(e.data?.type==="profile-preview"){}});
fill();

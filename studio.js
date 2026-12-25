(function(){
var PCOL={TikTok:"#000",Instagram:"#c13584",YouTube:"#c00",Facebook:"#1877f2",X:"#111",LinkedIn:"#0a66c2",WhatsApp:"#25d366"};
var PLATS=Object.keys(PCOL);
var OV="sh_cal_overrides", NEW="sh_studio_new";
function ovs(){try{return JSON.parse(localStorage.getItem(OV)||"{}")}catch(e){return{}}}
function saveOv(s){localStorage.setItem(OV,JSON.stringify(s))}
function news(){try{return JSON.parse(localStorage.getItem(NEW)||"[]")}catch(e){return[]}}
function saveNews(n){localStorage.setItem(NEW,JSON.stringify(n))}
function baseOf(id){return POSTS.filter(function(p){return p.id===id})[0]}
function tagsStr(p){return Array.isArray(p.tags)?p.tags.join(" "):(p.tags||"")}
function merged(id){var b=baseOf(id);if(b){var o=ovs()[id]||{};return Object.assign({},b,o)}var n=news().filter(function(p){return p.id===id})[0]||{};return Object.assign({},n)}
function allPosts(){var arr=POSTS.map(function(p){return p.id});return arr.concat(news().map(function(p){return p.id}))}
function isBase(id){return !!baseOf(id)}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
var curCmdPost=null;
var STYLE='\
#studio{padding:8px 24px 56px}\
#studio h2{font-size:18px;font-weight:700;margin:14px 0 2px}\
#studio .sub{font-size:12px;color:#8a7f75;margin-bottom:12px}\
#studio .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px;margin-bottom:12px}\
#studio .bar input[type=text],#studio .bar select,#studio .bar input[type=date],#studio .bar input[type=time]{font:13px Inter;border:1px solid var(--line);border-radius:8px;padding:8px 10px}\
#studio .bar .q{flex:1;min-width:180px}\
#studio .cmd{display:flex;gap:8px;align-items:center;background:linear-gradient(90deg,#faf6ec,#fff);border:1px solid var(--gold);border-radius:12px;padding:10px;margin-bottom:14px}\
#studio .cmd input{flex:1;font:14px Inter;border:1px solid var(--line);border-radius:8px;padding:10px 12px}\
#studio .cmd .mic{width:42px;height:42px;border-radius:50%;border:1px solid var(--maroon);background:#fff;color:var(--maroon);font-size:17px;cursor:pointer}\
#studio .cmd .mic.on{background:var(--maroon);color:#fff;animation:pulse 1.2s infinite}\
#studio .hint{font-size:11.5px;color:#8a7f75;margin:6px 2px 0}\
#studio button.b{font:600 12.5px Inter;border:1px solid var(--line);background:#fff;border-radius:8px;padding:7px 12px;cursor:pointer}\
#studio button.b:hover{border-color:var(--maroon)}\
#studio button.b.pr{background:var(--maroon);color:#fff;border-color:var(--maroon)}\
#studio .sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:12px}\
#studio .scard{background:#fff;border:1px solid var(--line);border-left:4px solid var(--plat,#888);border-radius:10px;padding:10px;box-shadow:0 1px 3px rgba(35,26,20,.06)}\
#studio .scard.active{box-shadow:0 0 0 2px var(--gold)}\
#studio .scard .hd{display:flex;gap:8px;align-items:center;margin-bottom:6px}\
#studio .scard .hd b{font-size:12.5px}\
#studio .scard .hd .dt{font-size:11px;color:#8a7f75}\
#studio .scard textarea{width:100%;font:12.5px/1.5 Inter;border:1px solid var(--line);border-radius:8px;padding:8px;resize:vertical;margin-top:5px}\
#studio .scard input.inp{width:100%;font:12.5px Inter;border:1px solid var(--line);border-radius:8px;padding:7px 9px;margin-top:5px}\
#studio .scard .row{display:flex;gap:6px;margin-top:5px;flex-wrap:wrap}\
#studio .scard .med{margin-top:6px}\
#studio .scard .med img,#studio .scard .med video{width:100%;border-radius:8px;max-height:180px;object-fit:cover;display:block}\
#studio .scard .ops{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}\
#studio .toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:var(--ink);color:#fff;font:600 13px Inter;padding:10px 18px;border-radius:999px;z-index:99;opacity:0;transition:.25s}\
#studio .toast.on{opacity:1}\
#studio .nform{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:14px;display:none}\
#studio .nform.open{display:block}\
#studio .nform .fr{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
#studio .nform input,#studio .nform select,#studio .nform textarea{font:13px Inter;border:1px solid var(--line);border-radius:8px;padding:8px 10px;width:100%}\
#studio .nform textarea{min-height:90px;grid-column:1/-1;resize:vertical}\
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(107,18,32,.4)}70%{box-shadow:0 0 0 14px rgba(107,18,32,0)}100%{box-shadow:0 0 0 0 rgba(107,18,32,0)}}';
function toast(m){var t=document.getElementById("sh_toast");t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("on")},2600)}
function requestFo(text){try{navigator.clipboard.writeText(text)}catch(e){}toast("Request copied. Paste it to Fo in the Wajo chat and Fo will do the heavy lift.")}
function persist(id,patch){var o=Object.assign({},ovs()[id]||{},patch);var clean=true;for(var k in o){if(o[k]!==""&&o[k]!=null)clean=false}if(clean){delete o._x;var s=ovs();if(Object.keys(o).length===0){delete s[id]}else{s[id]=o}saveOv(s)}else{var s2=ovs();s2[id]=o;saveOv(s2)}}
function drawCard(id){var p=merged(id);var o=ovs()[id]||{};var st=o.status||(p.status)||"Scheduled";
var med="";if(o.img){med=o.img.indexOf("data:video")===0?'<video src="'+o.img+'" controls muted></video>':'<img src="'+o.img+'" alt="post visual">';}
else if(p.img){med='<img src="'+p.img+'" alt="post visual">'}
var tags=o.hashtags!=null?o.hashtags:tagsStr(p);
var d=new Date();var el=document.createElement("div");el.className="scard";el.id="card-"+id;el.style.setProperty("--plat",PCOL[p.platform]||"#888");
el.innerHTML='<div class="hd"><b>'+esc(p.hook||"(no hook yet)")+'</b><span class="dt">'+esc(p.platform)+" · "+esc(p.date||"")+" "+esc(o.time||p.time||"")+'</span></div>'
+'<input class="inp hookinp" value="'+esc(p.hook||"")+'" placeholder="Hook (first line)">'
+'<textarea class="bodyinp" placeholder="Caption">'+esc(p.body||"")+'</textarea>'
+'<input class="inp tagsinp" value="'+esc(tags)+'" placeholder="#hashtags">'
+'<div class="row"><input type="time" class="timeinp" value="'+esc(o.time||p.time||"")+'"><input type="date" class="dateinp" value="'+esc(p.date||"")+'"><select class="platinp">'+PLATS.map(function(x){return '<option'+(x===p.platform?" selected":"")+'>'+x+'</option>'}).join("")+'</select><select class="statinp"><option'+(st==="Scheduled"?" selected":"")+'>Scheduled</option><option'+(st==="Posted"?" selected":"")+'>Posted</option></select></div>'
+'<div class="med">'+med+'</div>'
+'<div class="row"><label class="b" style="display:inline-block">Replace media<input type="file" accept="image/*,video/*" class="medfile" hidden></label><button class="b reqvis">Regenerate visual</button><button class="b reqvid">Regenerate video</button></div>'
+'<div class="ops"><button class="b pr saveb">Save</button><button class="b revb">Revert</button><button class="b dupb">Duplicate</button><button class="b actb">Use in command bar</button>'+(isBase(id)?"":'<button class="b delb">Delete</button>')+'</div>';
el.querySelector(".saveb").onclick=function(){persist(id,{hook:el.querySelector(".hookinp").value,body:el.querySelector(".bodyinp").value,hashtags:el.querySelector(".tagsinp").value,time:el.querySelector(".timeinp").value,status:el.querySelector(".statinp").value});if(!isBase(id)){var n=news();for(var i=0;i<n.length;i++){if(n[i].id===id){n[i].date=el.querySelector(".dateinp").value;n[i].platform=el.querySelector(".platinp").value}}saveNews(n)}else{persist(id,{date:el.querySelector(".dateinp").value,platform:el.querySelector(".platinp").value})}toast("Saved. The calendar above updates live.");try{render()}catch(e){}drawAll()};
el.querySelector(".revb").onclick=function(){var s=ovs();delete s[id];saveOv(s);drawAll();try{render()}catch(e){}toast("Reverted to the published version.")};
el.querySelector(".dupb").onclick=function(){var src=merged(id);var nid="new-"+Date.now();var cp=Object.assign({},src,{id:nid,hook:(src.hook||"Copy")+" (copy)"});if(!isBase(id)||true){var n=news();n.push(cp);saveNews(n);if(POSTS.indexOf)POSTS.push(cp)}drawAll();try{render()}catch(e){}toast("Duplicated. Edit the copy freely.")};
el.querySelector(".actb").onclick=function(){curCmdPost=id;cmdSel.value=id;markActive();toast("Command bar now targets this post.")};
var df=el.querySelector(".delb");if(df)df.onclick=function(){if(!confirm("Delete this post?"))return;var n=news().filter(function(x){return x.id!==id});saveNews(n);var s=ovs();delete s[id];saveOv(s);drawAll();try{render()}catch(e){}toast("Deleted.")};
el.querySelector(".medfile").onchange=function(e){var f=e.target.files[0];if(!f)return;if(f.size>600000){requestFo("Bake this image into the live site for post "+id+" (file too large for browser storage): "+f.name);return}var r=new FileReader();r.onload=function(){persist(id,{img:r.result});drawAll();toast("Media replaced in this browser. Use Export edits to make it permanent.")};r.readAsDataURL(f)};
el.querySelector(".reqvis").onclick=function(){requestFo("Regenerate the visual for Student Hub post '"+(p.hook||id)+"' ("+p.platform+", "+(p.date||"")+"): same day theme, cinematic photographic style, maroon/cream/gold brand. Replace assets/"+(p.img||"").split("/").pop())};
el.querySelector(".reqvid").onclick=function(){requestFo("Produce a new short video for Student Hub post '"+(p.hook||id)+"' ("+p.platform+", "+(p.date||"")+"): vertical 9:16 slideshow from the day's visual, like slideshow.mp4.")};
el.querySelector(".hookinp").addEventListener("focus",function(){curCmdPost=id;cmdSel.value=id;markActive()});
return el}
function markActive(){document.querySelectorAll("#studio .scard").forEach(function(c){c.classList.toggle("active",c.id==="card-"+curCmdPost)})}
var grid,cmdSel,cmdInput;
function drawAll(){grid.innerHTML="";allPosts().forEach(function(id){grid.appendChild(drawCard(id))});markActive()}
function setTime(str){var m=str.toLowerCase().match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/);if(!m)return null;var h=parseInt(m[1],10),mi=m[2]?parseInt(m[2],10):0,ap=m[3];if(ap==="pm"&&h<12)h+=12;if(ap==="am"&&h===12)h=0;if(!ap&&h<=7)h+=12;var hh=(h<10?"0":"")+h,mm=(mi<10?"0":"")+mi;return hh+":"+mm}
function runCmd(raw){var t=(raw||"").trim();if(!t)return;var low=t.toLowerCase();var id=curCmdPost||(allPosts()[0]);var p=merged(id);var o=ovs()[id]||{};var patch={};
var m=low.match(/(?:move|post|publish|schedule|put)\D*?(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)/)||low.match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)/);
if(m){var h=parseInt(m[1],10);if(m[3]==="pm"&&h<12)h+=12;if(m[3]==="am"&&h===12)h=0;patch.time=(h<10?"0":"")+h+":"+(m[2]||"00");toast("Time set to "+patch.time+" for '"+(p.hook||id)+"'.")}
else if(/shorter|shorten|tighten|trim/.test(low)){var b=p.body||"";var cut=b.slice(0,Math.max(120,Math.floor(b.length*0.6)));cut=cut.replace(/\s+\S*$/,"");patch.body=cut+" Apply now at funded-degrees-manchester.vercel.app.";toast("Tightened the caption.")}
else if(/longer|expand|more detail|more copy/.test(low)){patch.body=(p.body||"")+" Two years of relevant work experience can replace GCSEs and A-Levels on our funded routes, tuition funding reaches £11,000, and classes run just two days a week so your income keeps flowing while you study.";toast("Expanded the caption with the core campaign facts.")}
else if(/strip|remove|drop/ .test(low)&&/hashtag|tag/.test(low)){patch.hashtags="";toast("Hashtags removed.")}
else if(/fewer hashtag|less hashtag/.test(low)){var tl=(o.hashtags!=null?o.hashtags:tagsStr(p)).split(/\s+/).filter(Boolean).slice(0,3);patch.hashtags=tl.join(" ");toast("Trimmed to 3 hashtags.")}
else if(/more hashtag|add hashtag/.test(low)){var pool=["#FundedDegrees","#Manchester","#AdultEducation","#HND","#NoGCSEsNeeded","#CareerChange","#HigherEducation","#FebruaryIntake"];var cur=(o.hashtags!=null?o.hashtags:tagsStr(p)).split(/\s+/).filter(Boolean);pool.forEach(function(h){if(cur.length<6&&cur.indexOf(h)<0)cur.push(h)});patch.hashtags=cur.join(" ");toast("Hashtags topped up.")}
else if(/urgency|urgent|deadline|closing/.test(low)){patch.body=(p.body||"").replace(/\s*$/,"")+" The February intake is closing soon; the application takes two minutes, so send your details today.";toast("Urgency added from the live campaign facts.")}
else if(/formal|professional tone/.test(low)){var b2=(p.body||"").replace(/!+/g,".").replace(/\bgonna\b/g,"going to").replace(/\bwanna\b/g,"want to").replace(/\bdon'?t miss out\b/gi,"apply before places fill");patch.body=b2;toast("Tone made more formal.")}
else if(/warmer|friendly tone/.test(low)){patch.body="We know fitting study around real life is not easy. "+(p.body||"");toast("Opening warmed up.")}
else if(/hook|headline|first line/.test(low)){toast("Rewriting hooks needs Fo. Copied your request.");requestFo("Rewrite the hook for Student Hub post '"+(p.hook||id)+"' ("+p.platform+"): instruction: \""+t+"\". Keep it under 12 words, adult-learner persuasion, no gimmicks.")}
else if(/redo|regenerate/.test(low)&&/visual|image|photo|picture/.test(low)){requestFo("Regenerate the visual for Student Hub post '"+(p.hook||id)+"' ("+p.platform+", "+(p.date||"")+"). Instruction: \""+t+"\"")}
else if(/redo|regenerate|new/.test(low)&&/video/.test(low)){requestFo("Produce a new short video for Student Hub post '"+(p.hook||id)+"'. Instruction: \""+t+"\"")}
else if(/mark.*posted|it.?s gone out/.test(low)){patch.status="Posted";toast("Marked posted.")}
else if(/mark.*scheduled/.test(low)){patch.status="Scheduled";toast("Marked scheduled.")}
else if(/duplicat|copy of/.test(low)){var src=merged(id);var cp=Object.assign({},src,{id:"new-"+Date.now(),hook:(src.hook||"Copy")+" (copy)"});var n=news();n.push(cp);saveNews(n);if(POSTS.push)POSTS.push(cp);drawAll();try{render()}catch(e){}toast("Duplicated.")}
else if(/delete|remove this|scrap/.test(low)){if(!confirm("Delete '"+(p.hook||id)+"'?"))return;if(isBase(id)){persist(id,{status:"Posted"});persist(id,{hook:"",body:"",hashtags:""});toast("Cleared copy. Base rows can be re-added by Fo; deleted copy from library: use Delete on the card for new posts.")}else{var n2=news().filter(function(x){return x.id!==id});saveNews(n2);var s=ovs();delete s[id];saveOv(s);drawAll();try{render()}catch(e){}toast("Deleted.")}}
else{toast("That one needs Fo. Request copied with the post reference.");requestFo("Student Hub studio request for post '"+(p.hook||id)+"' ("+p.platform+", "+(p.date||"")+"): "+t)}
if(Object.keys(patch).length){var full=Object.assign({},o,patch);var s3=ovs();s3[id]=full;saveOv(s3);drawAll();try{render()}catch(e){}}}
function boot(){var st=document.createElement("style");st.textContent=STYLE;document.head.appendChild(st);
var sec=document.createElement("section");sec.id="studio";
sec.innerHTML='<h2>Content Studio</h2><div class="sub">Edit any post, redo visuals and video, compose brand-new posts, and run changes by typing or speaking. Saves are instant in this browser; press the green Admin Authorising button and your edits are sent to Fo automatically, no file needed (Export edits stays as a backup).</div>'
+'<div class="cmd"><select id="sh_cmdpost" style="max-width:240px"></select><input id="sh_cmd" placeholder="Type a change: move to 6pm, shorten, more hashtags, add urgency, redo the visual..."><button class="mic" id="sh_mic" title="Speak your change">&#127908;</button><button class="b pr" id="sh_run">Run</button></div>'
+'<div class="hint">Works on the post chosen in the dropdown. Anything beyond quick edits is copied ready to send to Fo, who does the heavy rewriting and regeneration.</div>'
+'<div class="bar"><input type="text" class="q" id="sh_q" placeholder="Search posts..."><select id="sh_pf"><option value="">All platforms</option></select><button class="b" id="sh_new">+ New post</button><button class="b" id="sh_send" style="background:#1e7d46;color:#fff;border-color:#1e7d46;font-weight:700">Admin Authorising</button><button class="b" id="sh_exp">Export edits for Fo</button><button class="b" id="sh_wipe">Clear browser edits</button></div>'
+'<div class="nform" id="sh_nf"><div class="fr"><select id="np_plat"></select><input type="date" id="np_date"><input type="time" id="np_time" placeholder="Time"><input id="np_hook" placeholder="Hook (first line)"><textarea id="np_body" placeholder="Caption: full-sentence, persuasive, concrete numbers"></textarea><input id="np_tags" placeholder="#hashtags"></div><div class="ops" style="margin-top:8px"><button class="b pr" id="np_add">Add to library + calendar</button><button class="b" id="np_cancel">Cancel</button></div></div>'
+'<div class="sgrid" id="sh_grid"></div><div class="toast" id="sh_toast"></div>';
var foot=document.querySelector(".foot");foot.parentNode.insertBefore(sec,foot);
grid=document.getElementById("sh_grid");cmdSel=document.getElementById("sh_cmdpost");cmdInput=document.getElementById("sh_cmd");
var pf=document.getElementById("sh_pf");PLATS.forEach(function(x){var o1=document.createElement("option");o1.textContent=x;pf.appendChild(o1)});
var sel=news().map(function(p){return p.id}).concat(POSTS.map(function(p){return p.id}));sel.forEach(function(id){var o2=document.createElement("option");o2.value=id;o2.textContent=id;cmdSel.appendChild(o2)});
document.getElementById("np_plat").innerHTML=PLATS.map(function(x){return '<option>'+x+'</option>'}).join("");
cmdSel.onchange=function(){curCmdPost=cmdSel.value;markActive()};
document.getElementById("sh_run").onclick=function(){runCmd(cmdInput.value);cmdInput.value=""};
cmdInput.addEventListener("keydown",function(e){if(e.key==="Enter"){runCmd(cmdInput.value);cmdInput.value=""}});
var mic=document.getElementById("sh_mic"),rec=null,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR){rec=new SR();rec.lang="en-GB";rec.interimResults=false;rec.onresult=function(e){cmdInput.value=e.results[0][0].transcript;runCmd(cmdInput.value);cmdInput.value=""};rec.onend=function(){mic.classList.remove("on")};mic.onclick=function(){try{rec.start();mic.classList.add("on");toast("Listening... say your change.")}catch(e){}}}else{mic.title="Speech needs Chrome or Edge";mic.onclick=function(){toast("Speech input needs Chrome or Edge. Typing works everywhere.")}}
document.getElementById("sh_q").oninput=function(){var q=this.value.toLowerCase();document.querySelectorAll("#studio .scard").forEach(function(c){var t=c.textContent.toLowerCase();c.style.display=t.indexOf(q)>=0?"":"none"})};
pf.onchange=function(){var v=this.value;document.querySelectorAll("#studio .scard").forEach(function(c){var p=merged(c.id.slice(5));c.style.display=!v||p.platform===v?"":"none"})};
document.getElementById("sh_new").onclick=function(){document.getElementById("sh_nf").classList.toggle("open")};
document.getElementById("np_cancel").onclick=function(){document.getElementById("sh_nf").classList.remove("open")};
document.getElementById("np_add").onclick=function(){var d=document.getElementById("np_date").value||new Date().toISOString().slice(0,10);var p={id:"new-"+Date.now(),date:d,platform:document.getElementById("np_plat").value,hook:document.getElementById("np_hook").value,body:document.getElementById("np_body").value,tags:document.getElementById("np_tags").value,time:document.getElementById("np_time").value||DEFAULT_T[document.getElementById("np_plat").value]||"09:00",status:"Scheduled"};if(!p.hook&&!p.body){toast("Give it a hook or a caption first.");return}var n=news();n.push(p);saveNews(n);POSTS.push(p);document.getElementById("sh_nf").classList.remove("open");["np_hook","np_body","np_tags"].forEach(function(i){document.getElementById(i).value=""});drawAll();try{render()}catch(e){}toast("Added. It shows on the calendar above too.")};
document.getElementById("sh_exp").onclick=function(){var out=POSTS.map(function(p){var o=ovs()[p.id]||{};var m=Object.assign({},p,o);if(o.hashtags!=null)m.tags=o.hashtags.split(/\s+/).filter(Boolean);delete m.hashtags;return m}).concat(news());var blob=new Blob([JSON.stringify(out,null,1)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="student-hub-posts-edited.json";a.click();toast("Downloaded. Send the file to Fo and it goes live site-wide.")};

document.getElementById("sh_send").onclick=function(){var ovs_=ovs(),nw=news();if(Object.keys(ovs_).length===0&&nw.length===0){toast("No edits to send yet. Make a change first, then press Admin Authorising.");return}function stripImg(o){var c=Object.assign({},o);if(typeof c.img==="string"&&c.img.slice(0,5)==="data:"){c.img="[image replaced in this browser - too large to email; use Export edits to include it]"}return c}var ovClean={},k;for(k in ovs_){ovClean[k]=stripImg(ovs_[k])}var nwClean=nw.map(stripImg);var payload={kind:"student-hub-studio-edits",sent_at:new Date().toISOString(),overrides:ovClean,newPosts:nwClean,ua:navigator.userAgent};var btn=this;btn.disabled=true;fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:"75bbe911-c069-4055-869a-28157db90eff",subject:"Student Hub Content Studio edits",from_name:"Student Hub Content Studio",message:JSON.stringify(payload,null,1)})}).then(function(r){return r.json()}).then(function(j){btn.disabled=false;if(j&&j.success){toast("Sent to Fo. Changes go live once reviewed.")}else{toast("Could not send. Use Export edits for Fo instead.")}}).catch(function(){btn.disabled=false;toast("Could not send. Use Export edits for Fo instead.")})};
document.getElementById("sh_wipe").onclick=function(){if(!confirm("Clear all browser edits (calendar overrides and new posts)?"))return;localStorage.removeItem(OV);localStorage.removeItem(NEW);location.reload()};
drawAll();}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot)}else{boot()}
})();

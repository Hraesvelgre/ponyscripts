/* chat.js v27 — pink.horse */
(function boot(){
if(!window.jQuery||!window.socket||!socket.on)return setTimeout(boot,100);
if(!document.getElementById('messagebuffer'))return setTimeout(boot,100);
if(window.__pp)return; window.__pp=1;
(()=>{
/* ---------- helpers ---------- */
let lastSent='';
const on=(e,f)=>{if(window.socket&&socket.on)socket.on(e,f)};
const say=m=>{if(!m||m===lastSent)return false;lastSent=m;socket.emit('chatMsg',{msg:m});return true};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ls=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}};
const lset=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const rnd=a=>a&&a.length?a[Math.floor(Math.random()*a.length)]:null;
const P='https://raw.githubusercontent.com/RoosterDragon/Desktop-Ponies/master/Content/Ponies/';
const TGT=()=>document.getElementById('mainpage')||document.body;
const STGT=()=>document.getElementById('videowrapper')||document.getElementById('videocontainer')||document.getElementById('mainpage')||document.body;
const ALL=()=>[document.documentElement,document.body,document.getElementById('mainpage'),document.getElementById('videowrapper'),document.getElementById('videocontainer')].filter(Boolean);
const CLS=['fx-spin','fx-wobble','fx-rainbow','fx-scan'];

/* ---------- structural styles (so a missing stylesheet can't hide the UI) ---------- */
const BASE=`
#pp-bar{display:inline-flex;flex-wrap:wrap;gap:3px;align-items:center;max-width:230px;padding:3px 4px;margin:2px 0 0 3px;border-radius:5px;vertical-align:middle}
#pp-bar .btn{display:flex;align-items:center;justify-content:center;height:22px;min-width:22px;padding:0 5px;box-sizing:border-box;white-space:nowrap;overflow:hidden;font:700 10.5px/1 'Baloo 2',system-ui,sans-serif;border-radius:3px}
#pp-cog{padding:0}
#pp-panic{width:24px;padding:0;background:#b3244b;border-color:#ffb3e6}
#pony-pick{width:96px;height:22px;padding:0 2px;font:700 10.5px 'Baloo 2',system-ui,sans-serif;border-radius:3px}
#pp-fx{display:none;grid-template-columns:repeat(3,1fr);grid-auto-rows:22px;gap:3px;width:100%;box-sizing:border-box;margin-top:3px;padding:5px;border-radius:6px}
#pp-fx.open{display:grid}
#pp-fx .wide{grid-column:span 3}
#pp-sat-wrap{grid-column:span 3;display:flex;gap:4px;align-items:center;height:22px}
#pp-sat{flex:1;min-width:0;height:5px}
#pp-sat-n{width:46px;height:20px;padding:0 3px;box-sizing:border-box;font:700 10.5px monospace;text-align:right}
#pp-sat-lb{font:700 10px monospace;min-width:40px;text-align:right}
#pp-presets{grid-column:span 3;display:flex;gap:3px}
#pp-presets .btn{flex:1}
#pp-corner-wrap{position:fixed;left:10px;bottom:10px;width:140px;height:140px;z-index:9001;cursor:grab;touch-action:none;user-select:none}
#pony-corner{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none}
`;
const base=()=>{
try{
if(document.getElementById('pp-base'))return;
const s=document.createElement('style');
s.id='pp-base';
s.textContent=BASE;
(document.head||document.documentElement).appendChild(s);
}catch(e){}
};

/* ---------- data ---------- */
const CORNER=`Aloe|Aloe/stand_aloe_right.gif
Angel|Angel/angel_stand_right.gif
Apple Bloom|Apple Bloom/stand_right.gif
Applejack|Applejack/stand_aj_right.gif
Berry Punch|Berry Punch/stand_berry_right.gif
Big Mac|Big Mac/stand_bigmac_right.gif
Blossomforth|Blossomforth/blossomforth_stand_right.gif
Bon Bon|Bon Bon/stand_right.gif
Braeburn|Braeburn/stand_right.gif
Bulk Biceps|Bulk Biceps/stand_right.gif
Caramel|Caramel/caramel_stand_right.gif
Cheerilee|Cheerilee/stand_cheerilee_right.gif
Cherry Berry|Cherry Berry/cherry_berry_stand_right.gif
Cloudchaser|Cloudchaser/stand_cloudchaser_right.gif
Coco Pommel|Coco Pommel/stand_coco_right.gif
Cozy Glow|Cozy Glow/stand_right.gif
Daisy|Daisy/daisy_stand_right.gif
Derpy|Derpy Hooves/derpy_stand_right.gif
Diamond Tiara|Diamond Tiara/stand_right.gif
Discord|Discord/stand_right.gif
Doctor Whooves|Doctor Whooves/stand_right.gif
Fluttershy|Fluttershy/stand_fluttershy_right.gif
Frederic|Frederic Horseshoepin/fred_stand_right.gif
Granny Smith|Granny Smith/stand_right.gif
Gummy|Gummy/stand_gummy_right.gif
Hoity-Toity|Hoity-Toity/stand_right.gif
King Sombra|King Sombra/stand_right.gif
Lemon Hearts|Lemon Hearts/lemon_hearts_stand_right.gif
Lily Valley|Lily Valley/stand_right.gif
Lyra|Lyra Heartstrings/stand_right.gif
Maud Pie|Maud Pie/stand_right.gif
Nightmare Moon|Nightmare Moon/stand_right.gif
Octavia|Octavia/stand_right.gif
Photo Finish|Photo Finish/stand_right.gif
Pinkie Pie|Pinkie Pie/stand_right.gif
Pipsqueak|Pipsqueak/stand_right.gif
Princess Celestia|Princess Celestia/stand_right.gif
Princess Luna|Princess Luna/stand_right.gif
Queen Chrysalis|Queen Chrysalis/stand_right.gif
Rainbow Dash|Rainbow Dash/stand_right.gif
Rarity|Rarity/stand_right.gif
Roseluck|Roseluck/stand_right.gif
Scootaloo|Scootaloo/stand_right.gif
Silver Spoon|Silver Spoon/stand_right.gif
Snails|Snails/stand_right.gif
Snips|Snips/stand_right.gif
Spike|Spike/stand_right.gif
Spitfire|Spitfire/stand_right.gif
Starlight Glimmer|Starlight Glimmer/stand_right.gif
Sunset Shimmer|Sunset Shimmer/stand_right.gif
Sweetie Belle|Sweetie Belle/stand_right.gif
Trixie|Trixie/stand_right.gif
Twilight Sparkle|Twilight Sparkle/stand_right.gif
Vinyl Scratch|Vinyl Scratch/stand_right.gif
Zecora|Zecora/stand_right.gif`;
const CLIST=CORNER.split('\n').filter(Boolean).map(l=>{const i=l.indexOf('|');return{n:l.slice(0,i),g:l.slice(i+1)}}).sort((a,b)=>a.n.localeCompare(b.n));

const BAP=['*baps {u} with a bat pony hoof*','*flaps over and baps {u}*','*baps {u} right on the snoot*','*baps {u} — squeak!*','*baps {u} twice for good measure*'];
const TRU=['What is the most embarrassing thing in your browsing history right now?','Describe your last dream out loud.','Who in this chat would you trust with your phone unlocked?','What is the pettiest grudge you still hold?','Say the nicest true thing you can about the person above you.','What is the last thing you cried about?','Rank the mane six and defend it.','What is a take you have that would start a fight here?','What is the dumbest purchase you have ever made?','Tell us a secret nobody in this chat knows.'];
const DARE=['Type with your eyes closed for the next 5 messages.','Post your most recent screenshot.','Change your name to a pony for an hour.','Send a compliment to someone you never talk to.','Say something nice about your least favourite episode.','Type the next 3 messages in all caps.','Post a photo of the nearest object to your left.','Do your best impression of a pony in text.','Tell us your worst pun.','Pick a random user and roast them gently.'];
const HELP='commands: !bap [user] · !derpibooru <tags> · !pony <name> · !truth · !dare · !ppadmin · !ppreset';

/* ---------- roster (verified against the repo, cached 30d) ---------- */
const ROSTK='pp-roster';
let ROSTER=CLIST.slice();
const rosterLoad=()=>{
try{
const c=JSON.parse(ls(ROSTK,'null'));
if(c&&c.t&&Date.now()-c.t<2592e6&&Array.isArray(c.r)&&c.r.length)return c.r;
}catch(e){}
return null;
};
const rosterSave=()=>lset(ROSTK,JSON.stringify({t:Date.now(),r:ROSTER}));
function probeOne(e){
return new Promise(res=>{
const cands=[P+e.g];
const cut=e.g.lastIndexOf('/');
if(cut>-1)cands.push(P+e.g.slice(0,cut+1)+'stand_right.gif');
let k=0;
const go=()=>{
if(k>=cands.length)return res(null);
const im=new Image();
im.onload=()=>res({n:e.n,g:e.g});
im.onerror=()=>{k++;go()};
im.src=cands[k];
};
go();
});
}
function probe(list){
return new Promise(res=>{
const out=[];let i=0,active=0;
const next=()=>{
if(i>=list.length&&!active)return res(out);
while(active<4&&i<list.length){
active++;
probeOne(list[i++]).then(hit=>{
active--;
if(hit)out.push(hit);
next();
});
}
};
next();
});
}

/* ---------- corner art ---------- */
const ARTK='pp-art';
const ART={};
let artBusy=false;
const artLoad=()=>{
try{
const c=JSON.parse(ls(ARTK,'{}'));
if(c&&c.t&&Date.now()-c.t<12096e5&&c.a&&typeof c.a==='object')return c.a;
}catch(e){}
return null;
};
const artSave=()=>lset(ARTK,JSON.stringify({t:Date.now(),a:ART}));
const artUrl=n=>ART[n]||'';
const artQuery=n=>'"'+n.toLowerCase()+'", solo, safe, "transparent background", -scat, -fart';
function artOne(n){
const u='https://derpibooru.org/api/v1/json/search/images?q='+encodeURIComponent(artQuery(n))+'&sf=score&sd=desc&per_page=1';
return fetch(u).then(r=>r.ok?r.json():null).then(j=>{
const o=j&&j.images&&j.images[0];
if(!o)return null;
const rep=o.representations||{};
const src=rep.full||o.view_url||'';
if(!src)return null;
ART[n]=src;
if(n===cur)$('#pony-corner').attr('src',src);
return src;
}).catch(()=>null);
}
function artAll(done){
if(artBusy)return;
artBusy=true;
let i=0;
const step=()=>{
if(i>=ROSTER.length){artBusy=false;artSave();if(done)done();return}
const n=ROSTER[i++].n;
artOne(n).then(()=>setTimeout(step,110));
};
step();
}

/* ---------- fx state ---------- */
const FXK='pp-fx';
const SATMAX=5000;
const DEF={h:0,b:100,i:0,g:0,se:0,bl:0,s:100,fx:1,fy:1,spin:0,wob:0,rb:0,scan:0};
const fx=Object.assign({},DEF);
try{
const s=JSON.parse(ls(FXK,'{}'));
Object.keys(DEF).forEach(k=>{if(typeof s[k]==='number'&&!isNaN(s[k]))fx[k]=s[k]});
if(fx.s!==0&&Math.abs(fx.s)<=2)fx.s=Math.round(fx.s*100);
fx.s=Math.max(-100,Math.min(SATMAX,fx.s));
}catch(e){}
let tmr=0,rbPhase=0;
const recent=[];
const serialize=()=>Object.keys(DEF).filter(k=>fx[k]!==DEF[k]).map(k=>k+':'+fx[k]).join(',');
const sendNow=()=>{
if(tmr){clearTimeout(tmr);tmr=0}
const m='!fx|'+(serialize()||'r');
if(say(m)){recent.push(m);if(recent.length>12)recent.shift()}
};
const push=()=>{if(tmr)clearTimeout(tmr);tmr=setTimeout(sendNow,600)};

/* ---------- who am I / am I staff ---------- */
const myName=()=>{
try{
if(window.CLIENT){
if(CLIENT.name)return String(CLIENT.name);
if(CLIENT.username)return String(CLIENT.username);
}
}catch(e){}
const me=$('#userlist .userlist_username.me, #userlist .userlist_you, #userlist .me').first();
if(me.length)return me.text().trim();
if(window.USERNAME)return String(window.USERNAME);
return '';
};
const myRank=()=>{
try{
if(window.CLIENT&&CLIENT.rank!==undefined&&CLIENT.rank!==null){
const n=Number(CLIENT.rank);
if(!isNaN(n))return n;
}
}catch(e){}
return null;
};
const amAdmin=()=>{
const r=myRank();
if(r!==null)return r>=2;
const me=myName().toLowerCase();
if(me){
let ok=false;
$('#userlist .userlist_username').each(function(){
if($(this).text().trim().toLowerCase()!==me)return;
const host=$(this).closest('li, .userlist_entry, .userlist_user');
const bag=((this.className||'')+' '+(host.attr('class')||'')).toLowerCase();
if(/(^|[\s_-])(op|admin|owner|moderator|mod)([\s_-]|$)/.test(bag))ok=true;
});
if(ok)return true;
if(me)return false;
}
return ls('pp-force-admin','0')==='1';
};

function clean(){
ALL().forEach(e=>{
CLS.forEach(c=>e.classList.remove(c));
e.style.filter='';
e.style.transform='';
});
document.body.classList.remove('fx-spin-page','fx-wob-page');
}

function paint(broad){
clean();
const f=[];
if(fx.b!==100)f.push('brightness('+fx.b+'%)');
if(fx.h||(fx.rb&&rbPhase))f.push('hue-rotate('+(((fx.h||0)+rbPhase)%360)+'deg)');
if(fx.i)f.push('invert('+fx.i+'%)');
if(fx.g)f.push('grayscale('+fx.g+'%)');
if(fx.se)f.push('sepia('+fx.se+'%)');
if(fx.bl)f.push('blur('+fx.bl+'px)');
if(fx.s<0)f.push('grayscale('+Math.min(100,-fx.s)+'%)');
else if(fx.s!==100)f.push('saturate('+(fx.s/100)+')');
if(fx.fx<0||fx.fy<0)f.push('scale('+(fx.fx<0?-1:1)+','+(fx.fy<0?-1:1)+')');
const T=TGT(),S=STGT();
T.style.filter=f.join(' ');
S.classList.toggle('fx-spin',!!fx.spin);
S.classList.toggle('fx-wobble',!!fx.wob);
T.classList.toggle('fx-rainbow',!!fx.rb);
T.classList.toggle('fx-scan',!!fx.scan);
if(S===document.getElementById('mainpage')){
if(fx.spin)document.body.classList.add('fx-spin-page');
if(fx.wob)document.body.classList.add('fx-wob-page');
}
lset(FXK,JSON.stringify(fx));
const $r=$('#pp-sat'),$n=$('#pp-sat-n');
if($r.length)$r.val(Math.max(-100,Math.min(1000,fx.s)));
if($n.length&&document.activeElement!==$n[0])$n.val(fx.s);
$('#pp-sat-lb').text(fx.s+'%');
$('[data-k]').each(function(){
const k=$(this).data('k');
if(k==='fx'||k==='fy')$(this).toggleClass('on',fx[k]<0);
else $(this).toggleClass('on',!!fx[k]);
});
if(broad!==false)push();
}

setInterval(()=>{if(!fx.rb)return;rbPhase=(rbPhase+6)%360;paint(false)},80);

function resetFx(broad){
Object.assign(fx,DEF);
rbPhase=0;
paint(false);
if(broad!==false)sendNow();
}

function applyRemote(body){
body=String(body||'').replace(/^[\s:|]+/,'').trim();
if(!body||body==='r'){resetFx(false);return}
let any=false;
body.split(',').forEach(p=>{
const q=p.split(':');
const k=(q[0]||'').trim();
const n=Number(q[1]);
if(k&&(k in fx)&&!isNaN(n)){fx[k]=(k==='s')?Math.max(-100,Math.min(SATMAX,n)):n;any=true}
});
if(any)paint(false);
}

/* ---------- derpibooru pulls ---------- */
function MEDIA(o){
const r=o.representations||{};
const st=[r.large,r.medium,r.full].filter(Boolean);
const src=st[0]||o.view_url||o.image||'';
if(/\.(webm|mp4)/i.test(src))return '<video class="pp-db" src="'+src+'" controls loop muted autoplay playsinline></video>';
return '<img class="pp-db" src="'+src+'" alt="">';
}
function pull(q){
const base=(q||'').trim()||'*';
const url='https://derpibooru.org/api/v1/json/search/images?q='+encodeURIComponent(base+' AND -scat AND -fart')+'&sf=random&per_page=1';
say('*fetching…*');
fetch(url).then(r=>r.json()).then(j=>{
const o=j&&j.images&&j.images[0];
if(!o){say('*no results for* '+esc(base));return}
const t=o.tags||'';
const r=/rating:explicit/.test(t)?'explicit':(/rating:questionable/.test(t)?'questionable':'safe');
const link='<a href="https://derpibooru.org/images/'+o.id+'" target="_blank" rel="noopener">src</a>';
if(r==='safe')say(MEDIA(o)+' '+link);
else say('<details class="sp"><summary>'+r+' — click to reveal</summary>'+MEDIA(o)+'<br>'+link+'</details>');
}).catch(()=>say('*derpibooru is being a mule, try again*'));
}

/* ---------- corner pony ---------- */
let tok=0,sel=null,cur='';
const have=()=>ROSTER.filter(x=>artUrl(x.n));
function buildSel(){
if(!sel)return;
const keep=cur;
sel.empty();
ROSTER.forEach(e=>sel.append($('<option>').val(e.n).text(e.n)));
if(keep&&ROSTER.some(x=>x.n===keep))sel[0].value=keep;
}
function setCorner(name){
const e=ROSTER.find(x=>x.n.toLowerCase()===String(name).toLowerCase())
||CLIST.find(x=>x.n.toLowerCase()===String(name).toLowerCase());
if(!e)return false;
cur=e.n;
lset('pp-corner',cur);
if(sel&&sel[0].value!==cur&&ROSTER.some(x=>x.n===cur))sel[0].value=cur;
const a=artUrl(cur);
if(a){tok++;$('#pony-corner').attr('src',a);return true}
const t=++tok;
const cands=[P+e.g];
const cut=e.g.lastIndexOf('/');
if(cut>-1)cands.push(P+e.g.slice(0,cut+1)+'stand_right.gif');
let k=0;
const go=()=>{
if(t!==tok||k>=cands.length)return;
const im=new Image();
im.onload=()=>{if(t===tok)$('#pony-corner').attr('src',im.src)};
im.onerror=()=>{k++;go()};
im.src=cands[k];
};
go();
return true;
}
function pick(a){
const q=String(a||'').trim().toLowerCase();
if(q==='refresh'){
try{localStorage.removeItem(ARTK);localStorage.removeItem(ROSTK)}catch(e){}
Object.keys(ART).forEach(k=>delete ART[k]);
say('*rebuilding pony list…*');
probe(CLIST).then(r=>{
ROSTER=r.length?r:CLIST;
rosterSave();
buildSel();
setCorner(ROSTER.some(x=>x.n===cur)?cur:rnd(ROSTER).n);
say('*list rebuilt: '+ROSTER.length+' ponies*');
artAll();
});
return;
}
if(!q){say('*usage: !pony <name>*');return}
const hit=ROSTER.find(x=>x.n.toLowerCase()===q)||ROSTER.find(x=>x.n.toLowerCase().indexOf(q)>-1);
if(!hit){say('*no pony called '+esc(q)+'*');return}
setCorner(hit.n);
}

/* ---------- commands ---------- */
function cmdBap(a){
const u=String(a||'').trim();
say(rnd(BAP).replace('{u}',u?esc(u):'everyone'));
}
function cmdAdmin(){
lset('pp-force-admin',ls('pp-force-admin','0')==='1'?'0':'1');
location.reload();
}
function cmdPpReset(){
try{localStorage.removeItem(FXK)}catch(e){}
clean();
Object.assign(fx,DEF);
rbPhase=0;
paint(false);
sendNow();
say('*effects cleared*');
}
window.ppClear=cmdPpReset;

const CMDS={
bap:cmdBap,
derpibooru:pull,db:pull,
pony:pick,
truth:()=>say('**Truth:** '+rnd(TRU)),
dare:()=>say('**Dare:** '+rnd(DARE)),
help:()=>say(HELP),
ppadmin:cmdAdmin,
ppreset:cmdPpReset
};

/* ---------- chat handler ---------- */
on('chatMsg',d=>{
if(!d||typeof d.msg!=='string')return;
const m=d.msg;
if(m.indexOf('!fx')===0){
const body=m.slice(3);
if(d.msgid)setTimeout(()=>{try{socket.emit('chatDelete',{id:d.msgid})}catch(e){}},300);
const i=recent.indexOf(m);
if(i>-1){recent.splice(i,1);return}
applyRemote(body);
return;
}
if(m.charAt(0)!=='!')return;
const c=m.slice(1).match(/^(\S+)\s*([\s\S]*)$/);
if(!c)return;
const f=CMDS[c[1].toLowerCase()];
if(f)try{f(c[2])}catch(e){}
});
paint(false);

/* ---------- UI ---------- */
$(document).off('keydown.ppclear').on('keydown.ppclear',e=>{
if((e.key==='Escape'||e.keyCode===27)&&amAdmin())cmdPpReset();
});

/* corner first — it survives even if the toolbar build fails */
const wrap=$('<div id="pp-corner-wrap">').append($('<img id="pony-corner" alt="">'));
$('body').append(wrap);

try{
base();

let dg=false,ox=0,oy=0;
try{const p=JSON.parse(ls('pp-pos',''));if(p&&typeof p.x==='number')wrap.css({left:p.x+'px',top:p.y+'px',bottom:'auto'})}catch(e){}
wrap.on('mousedown touchstart',function(ev){
const p=ev.touches?ev.touches[0]:ev;
const r=wrap[0].getBoundingClientRect();
dg=true;ox=p.clientX-r.left;oy=p.clientY-r.top;
ev.preventDefault();
});
$(document).on('mousemove touchmove',function(ev){
if(!dg)return;
const p=ev.touches?ev.touches[0]:ev;
wrap.css({left:(p.clientX-ox)+'px',top:(p.clientY-oy)+'px',bottom:'auto'});
});
$(document).on('mouseup touchend',function(){
if(!dg)return;
dg=false;
const r=wrap[0].getBoundingClientRect();
lset('pp-pos',JSON.stringify({x:r.left,y:r.top}));
});

if(!$('#pp-bar').length){
const bar=$('<div id="pp-bar">');
const rack=$('<div id="pp-fx">').css('display','none');

sel=$('<select id="pony-pick" title="Corner pony">');
sel.on('change',function(){setCorner(this.value)});

const cog=$('<button class="btn btn-sm" type="button" id="pp-cog" title="Effects">⚙</button>');
const panic=$('<button class="btn btn-sm" type="button" id="pp-panic" title="Clear every effect (Esc)">✖</button>');
let hit=0;
const fire=()=>{if(Date.now()-hit<350)return;hit=Date.now();cmdPpReset()};
panic.on('pointerdown',fire).on('click',fire);

bar.append(sel,cog,panic);

const setOpen=v=>{
rack.toggleClass('open',v);
cog.toggleClass('on',v);
rack.css('display',v?'grid':'none');
};

const TOG={i:100,g:100,se:100,bl:3,spin:1,wob:1,rb:1,scan:1,fx:-1,fy:-1};
const mk=(label,title,k)=>$('<button class="btn btn-sm" type="button">').text(label).attr('title',title).attr('data-k',k)
.on('click',function(){
if(k==='fx'||k==='fy')fx[k]=fx[k]<0?1:-1;
else fx[k]=fx[k]?0:TOG[k];
paint();
});
const step=(label,title,k,d,min,max)=>$('<button class="btn btn-sm" type="button">').text(label).attr('title',title)
.on('click',function(){
fx[k]=Math.max(min,Math.min(max,(fx[k]||0)+d));
paint();
});
const setS=v=>{fx.s=Math.max(-100,Math.min(SATMAX,Math.round(Number(v)||0)));paint()};

rack.append(
step('Hue−','Hue down','h',-15,-180,180),
step('Hue+','Hue up','h',15,-180,180),
step('Dim','Darker','b',-10,20,200),
step('Bri','Brighter','b',10,20,200),
$('<div id="pp-sat-wrap">').append(
$('<input id="pp-sat" type="range" min="-100" max="1000" step="10" title="Saturation — negative desaturates">').on('input change',function(){setS(this.value)}),
$('<input id="pp-sat-n" type="number" min="-100" max="5000" step="10" title="Type any saturation">').on('input change',function(){setS(this.value)}),
$('<span id="pp-sat-lb">100%</span>')
),
$('<div id="pp-presets">').append(
$('<button class="btn btn-sm" type="button" title="Warm fry">').text('200%').on('click',()=>setS(200)),
$('<button class="btn btn-sm" type="button" title="Deep fry">').text('1000%').on('click',()=>setS(1000)),
$('<button class="btn btn-sm" type="button" title="Nuclear">').text('5000%').on('click',()=>setS(5000))
),
mk('Inv','Invert','i'),mk('Gry','Grayscale','g'),mk('Sep','Sepia','se'),mk('Blur','Blur','bl'),
mk('⇄','Flip horizontal','fx'),mk('⇅','Flip vertical','fy'),
mk('Spin','Spin the video','spin'),mk('Wob','Wobble','wob'),mk('RB','Rainbow','rb'),mk('Scan','CRT scanlines','scan')
);
$('<button class="btn btn-sm wide" type="button">↺ reset all</button>').on('click',()=>resetFx()).appendTo(rack);

cog.on('click',()=>setOpen(!rack.hasClass('open')));

const gate=()=>{
const a=amAdmin();
cog.css('display',a?'':'none');
panic.css('display',a?'':'none');
if(!a)setOpen(false);
};
gate();

const dock=()=>{
const lc=document.getElementById('leftcontrols');
if(!lc)return false;
const emo=document.getElementById('emotelistbtn');
if(emo&&emo.parentNode===lc){
if(bar[0].previousElementSibling!==emo)emo.insertAdjacentElement('afterend',bar[0]);
}else if(bar[0].parentNode!==lc)lc.appendChild(bar[0]);
if(rack[0].previousElementSibling!==bar[0])bar[0].insertAdjacentElement('afterend',rack[0]);
return true;
};
if(!dock()){
bar.css({position:'fixed',left:'8px',bottom:'150px',zIndex:2147483000});
rack.css({position:'fixed',left:'8px',bottom:'120px',width:'230px',zIndex:2147483000});
}
setInterval(dock,800);

const known=rosterLoad();
const cachedArt=artLoad();
if(cachedArt)Object.assign(ART,cachedArt);

const start=()=>{
const saved=ls('pp-corner','');
setCorner(ROSTER.some(x=>x.n===saved)?saved:rnd(ROSTER).n);
};

if(known){
ROSTER=known;
buildSel();
start();
}else{
buildSel();
start();
probe(CLIST).then(r=>{
ROSTER=r.length?r:CLIST;
rosterSave();
buildSel();
setCorner(ROSTER.some(x=>x.n===cur)?cur:rnd(ROSTER).n);
if(!cachedArt)artAll();
});
}

setInterval(gate,3000);
}
}catch(e){try{console.error('pp ui',e)}catch(x){}}

})();
})();

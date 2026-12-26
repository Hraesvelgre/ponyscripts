/* chat.js v19 — pink.horse */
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
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const P='https://raw.githubusercontent.com/RoosterDragon/Desktop-Ponies/master/Content/Ponies/';
const TGT=()=>document.getElementById('mainpage')||document.body;
const STGT=()=>document.getElementById('videowrapper')||document.getElementById('videocontainer')||document.getElementById('mainpage')||document.body;
const ALL=()=>[document.documentElement,document.body,document.getElementById('mainpage'),document.getElementById('videowrapper'),document.getElementById('videocontainer')].filter(Boolean);
const CLS=['fx-spin','fx-wobble','fx-rainbow','fx-scan'];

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

const amAdmin=()=>{
if(ls('pp-force-admin','0')==='1')return true;
try{if(window.CLIENT&&typeof CLIENT.rank==='number'&&CLIENT.rank>=2)return true}catch(e){}
if($('#userlist .userlist_op, #userlist .userlist_owner, #userlist .userlist_admin').length)return true;
return false;
};

/* strip every effect off every possible target, so nothing can be left behind */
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

/* ---------- derpibooru ---------- */
function MEDIA(o){
const reps=(o.representations||[]).filter(r=>r&&r.url).sort((a,b)=>(b.width||0)-(a.width||0));
const src=reps.length?reps[0].url:(o.view_url||o.image);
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
let tok=0,sel=null;
function setCorner(name){
const i=CLIST.findIndex(x=>x.n.toLowerCase()===String(name).toLowerCase());
if(i<0)return false;
lset('pp-corner',CLIST[i].n);
const t=++tok;let k=0;
const tryLoad=()=>{
if(t!==tok)return;
const e=CLIST[(i+k)%CLIST.length];
const im=new Image();
im.onload=()=>{if(t===tok)$('#pp-corner').attr('src',im.src)};
im.onerror=()=>{k++;if(k<8)setTimeout(tryLoad,40)};
im.src=P+e.g;
};
tryLoad();
return true;
}
function pick(a){
const q=String(a||'').trim().toLowerCase();
if(!q){say('*usage: !pony <name>*');return}
const hit=CLIST.find(x=>x.n.toLowerCase()===q)||CLIST.find(x=>x.n.toLowerCase().indexOf(q)>-1);
if(!hit){say('*no pony called '+esc(q)+'*');return}
if(sel)sel.val(hit.n);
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
try{
/* panic first, on <body>, outside everything, styled inline so it always shows */
if(!$('#pp-panic').length){
const panic=$('<button id="pp-panic" type="button">✖ CLEAR</button>').appendTo('body');
panic[0].style.cssText='position:fixed!important;top:8px!important;right:8px!important;left:auto!important;bottom:auto!important;z-index:2147483647!important;display:block!important;font:700 12px system-ui,sans-serif!important;padding:6px 10px!important;border-radius:6px!important;background:#b3244b!important;color:#fff!important;border:1px solid #ffb3e6!important;box-shadow:0 2px 12px rgba(0,0,0,.8)!important;cursor:pointer!important;line-height:1.2!important';
let hit=0;
const fire=()=>{if(Date.now()-hit<350)return;hit=Date.now();cmdPpReset()};
panic.on('pointerdown',fire).on('click',fire);
}
$(document).off('keydown.ppclear').on('keydown.ppclear',e=>{
if(e.key==='Escape'||e.keyCode===27)cmdPpReset();
});

if(!$('#pp-bar').length){
const bar=$('<div id="pp-bar">');
sel=$('<select id="pony-pick" title="Corner pony">');
CLIST.forEach(e=>sel.append($('<option>').val(e.n).text(e.n)));
sel.on('change',function(){setCorner(this.value)});
bar.append(sel);

const cog=$('<button class="btn btn-sm" type="button" id="pp-cog" title="Effects">⚙</button>');
const rack=$('<div id="pp-fx">');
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
cog.on('click',function(){
rack.toggleClass('open');
cog.toggleClass('on',rack.hasClass('open'));
});
bar.append(cog,rack);
if(amAdmin()){rack.addClass('open');cog.addClass('on')}else cog.hide();

const wrap=$('<div id="pp-corner-wrap">').append($('<img id="pp-corner" alt="">'));

const dock=()=>{
const lc=document.getElementById('leftcontrols');
if(!lc)return false;
if(bar[0].parentNode!==lc){
const anchor=document.getElementById('newpollbtn')||document.getElementById('emotelistbtn');
if(anchor&&anchor.parentNode===lc)anchor.insertAdjacentElement('afterend',bar[0]);
else lc.appendChild(bar[0]);
}
return true;
};
if(!dock())bar.css({position:'fixed',left:'8px',bottom:'150px',zIndex:2147483000});
setInterval(dock,800);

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

$('body').append(wrap);
const saved=ls('pp-corner','');
setCorner(saved&&CLIST.some(x=>x.n===saved)?saved:CLIST[Math.floor(Math.random()*CLIST.length)].n);
if(sel.length&&$('#pp-corner').attr('src'))sel.val(ls('pp-corner',''));

setInterval(()=>{if(!amAdmin())return;cog.css('display','')},4000);
}
}catch(e){}
})();
})();/* chat.js v18 — pink.horse */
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
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const P='https://raw.githubusercontent.com/RoosterDragon/Desktop-Ponies/master/Content/Ponies/';
const TGT=()=>document.getElementById('mainpage')||document.body;
const STGT=()=>document.getElementById('videowrapper')||TGT();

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

const amAdmin=()=>{
if(ls('pp-force-admin','0')==='1')return true;
if(window.CLIENT&&typeof CLIENT.rank==='number')return CLIENT.rank>=2;
return $('#userlist .userlist_op').length>0;
};

function paint(broad){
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
if(document.body.style.filter)document.body.style.filter='';
T.style.filter=f.join(' ');
S.classList.toggle('fx-spin',!!fx.spin);
S.classList.toggle('fx-wobble',!!fx.wob);
T.classList.toggle('fx-rainbow',!!fx.rb);
T.classList.toggle('fx-scan',!!fx.scan);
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

/* ---------- derpibooru ---------- */
function MEDIA(o){
const reps=(o.representations||[]).filter(r=>r&&r.url).sort((a,b)=>(b.width||0)-(a.width||0));
const src=reps.length?reps[0].url:(o.view_url||o.image);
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
let tok=0,sel=null;
function setCorner(name){
const i=CLIST.findIndex(x=>x.n.toLowerCase()===String(name).toLowerCase());
if(i<0)return false;
lset('pp-corner',CLIST[i].n);
const t=++tok;let k=0;
const tryLoad=()=>{
if(t!==tok)return;
const e=CLIST[(i+k)%CLIST.length];
const im=new Image();
im.onload=()=>{if(t===tok)$('#pp-corner').attr('src',im.src)};
im.onerror=()=>{k++;if(k<8)setTimeout(tryLoad,40)};
im.src=P+e.g;
};
tryLoad();
return true;
}
function pick(a){
const q=String(a||'').trim().toLowerCase();
if(!q){say('*usage: !pony <name>*');return}
const hit=CLIST.find(x=>x.n.toLowerCase()===q)||CLIST.find(x=>x.n.toLowerCase().indexOf(q)>-1);
if(!hit){say('*no pony called '+esc(q)+'*');return}
if(sel)sel.val(hit.n);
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
resetFx();
say('*effects cleared*');
}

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
try{
if(!$('#pp-bar').length){
const bar=$('<div id="pp-bar">');
sel=$('<select id="pony-pick" title="Corner pony">');
CLIST.forEach(e=>sel.append($('<option>').val(e.n).text(e.n)));
sel.on('change',function(){setCorner(this.value)});
bar.append(sel);

const cog=$('<button class="btn btn-sm" type="button" id="pp-cog" title="Effects">⚙</button>');
const rack=$('<div id="pp-fx">');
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
cog.on('click',function(){
rack.toggleClass('open');
cog.toggleClass('on',rack.hasClass('open'));
});
bar.append(cog,rack);
if(amAdmin()){rack.addClass('open');cog.addClass('on')}else cog.hide();

/* panic — lives on <body>, outside #mainpage, so nothing can move or filter it */
const panic=$('<button id="pp-panic" type="button" title="Clear every effect (Esc)">✖ clear</button>')
.on('click',cmdPpReset).appendTo('body');
$(document).on('keydown',e=>{if(e.key==='Escape'&&amAdmin())cmdPpReset()});

const wrap=$('<div id="pp-corner-wrap">').append($('<img id="pp-corner" alt="">'));

const dock=()=>{
const lc=document.getElementById('leftcontrols');
if(!lc)return false;
if(bar[0].parentNode!==lc){
const anchor=document.getElementById('newpollbtn')||document.getElementById('emotelistbtn');
if(anchor&&anchor.parentNode===lc)anchor.insertAdjacentElement('afterend',bar[0]);
else lc.appendChild(bar[0]);
}
return true;
};
if(!dock())bar.css({position:'fixed',left:'8px',bottom:'150px',zIndex:2147483000});
setInterval(dock,800);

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

$('body').append(wrap);
const saved=ls('pp-corner','');
setCorner(saved&&CLIST.some(x=>x.n===saved)?saved:CLIST[Math.floor(Math.random()*CLIST.length)].n);
if(sel.length&&$('#pp-corner').attr('src'))sel.val(ls('pp-corner',''));

const gate=()=>{
const a=amAdmin();
cog.css('display',a?'':'none');
panic.css('display',a?'inline-flex':'none');
};
gate();setInterval(gate,4000);
}
}catch(e){}
})();
})();/* chat.js v17 — pink.horse */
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
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const P='https://raw.githubusercontent.com/RoosterDragon/Desktop-Ponies/master/Content/Ponies/';
const TGT=()=>document.getElementById('mainpage')||document.body;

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

/* ---------- fx state ---------- */
const FXK='pp-fx';
const DEF={h:0,b:100,i:0,g:0,se:0,bl:0,s:100,fx:1,fy:1,spin:0,wob:0,rb:0,scan:0};
const fx=Object.assign({},DEF);
try{
const s=JSON.parse(ls(FXK,'{}'));
Object.keys(DEF).forEach(k=>{if(typeof s[k]==='number'&&!isNaN(s[k]))fx[k]=s[k]});
if(fx.s!==0&&Math.abs(fx.s)<=2)fx.s=Math.round(fx.s*100);
fx.s=Math.max(-100,Math.min(200,fx.s));
}catch(e){}
let tmr=0;
const recent=[];
const serialize=()=>Object.keys(DEF).filter(k=>fx[k]!==DEF[k]).map(k=>k+':'+fx[k]).join(',');
const sendNow=()=>{
if(tmr){clearTimeout(tmr);tmr=0}
const m='!fx|'+(serialize()||'r');
if(say(m)){recent.push(m);if(recent.length>12)recent.shift()}
};
const push=()=>{if(tmr)clearTimeout(tmr);tmr=setTimeout(sendNow,600)};

const amAdmin=()=>{
if(ls('pp-force-admin','0')==='1')return true;
if(window.CLIENT&&typeof CLIENT.rank==='number')return CLIENT.rank>=2;
return $('#userlist .userlist_op').length>0;
};

function paint(broad){
const f=[];
if(fx.b!==100)f.push('brightness('+fx.b+'%)');
if(fx.h)f.push('hue-rotate('+fx.h+'deg)');
if(fx.i)f.push('invert('+fx.i+'%)');
if(fx.g)f.push('grayscale('+fx.g+'%)');
if(fx.se)f.push('sepia('+fx.se+'%)');
if(fx.bl)f.push('blur('+fx.bl+'px)');
if(fx.s<0)f.push('grayscale('+Math.min(100,-fx.s)+'%)');
else if(fx.s!==100)f.push('saturate('+(fx.s/100)+')');
if(fx.fx<0||fx.fy<0)f.push('scale('+(fx.fx<0?-1:1)+','+(fx.fy<0?-1:1)+')');
const T=TGT();
if(document.body.style.filter)document.body.style.filter='';
T.style.filter=f.join(' ');
T.classList.toggle('fx-spin',!!fx.spin);
T.classList.toggle('fx-wobble',!!fx.wob);
T.classList.toggle('fx-rainbow',!!fx.rb);
T.classList.toggle('fx-scan',!!fx.scan);
lset(FXK,JSON.stringify(fx));
const $s=$('#pp-sat');
if($s.length){$s.val(fx.s);$('#pp-sat-lb').text(fx.s<0?fx.s+'%':'×'+(fx.s/100).toFixed(2))}
$('[data-k]').each(function(){
const k=$(this).data('k');
if(k==='fx'||k==='fy')$(this).toggleClass('on',fx[k]<0);
else $(this).toggleClass('on',!!fx[k]);
});
if(broad!==false)push();
}

function resetFx(broad){
Object.assign(fx,DEF);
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
if(k&&(k in fx)&&!isNaN(n)){fx[k]=n;any=true}
});
if(any)paint(false);
}

/* ---------- derpibooru ---------- */
function MEDIA(o){
const reps=(o.representations||[]).filter(r=>r&&r.url).sort((a,b)=>(b.width||0)-(a.width||0));
const src=reps.length?reps[0].url:(o.view_url||o.image);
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
let tok=0,sel=null;
function setCorner(name){
const i=CLIST.findIndex(x=>x.n.toLowerCase()===String(name).toLowerCase());
if(i<0)return false;
lset('pp-corner',CLIST[i].n);
const t=++tok;let k=0;
const tryLoad=()=>{
if(t!==tok)return;
const e=CLIST[(i+k)%CLIST.length];
const im=new Image();
im.onload=()=>{if(t===tok)$('#pp-corner').attr('src',im.src)};
im.onerror=()=>{k++;if(k<8)setTimeout(tryLoad,40)};
im.src=P+e.g;
};
tryLoad();
return true;
}
function pick(a){
const q=String(a||'').trim().toLowerCase();
if(!q){say('*usage: !pony <name>*');return}
const hit=CLIST.find(x=>x.n.toLowerCase()===q)||CLIST.find(x=>x.n.toLowerCase().indexOf(q)>-1);
if(!hit){say('*no pony called '+esc(q)+'*');return}
if(sel)sel.val(hit.n);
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
resetFx();
say('*effects cleared*');
}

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
try{
if(!$('#pp-bar').length){
const bar=$('<div id="pp-bar">');
sel=$('<select id="pony-pick" title="Corner pony">');
CLIST.forEach(e=>sel.append($('<option>').val(e.n).text(e.n)));
sel.on('change',function(){setCorner(this.value)});
bar.append(sel);

const cog=$('<button class="btn btn-sm" type="button" id="pp-cog" title="Effects">⚙</button>');
const rack=$('<div id="pp-fx">');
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

rack.append(
step('Hue−','Hue down','h',-15,-180,180),
step('Hue+','Hue up','h',15,-180,180),
step('Dim','Darker','b',-10,20,200),
step('Bri','Brighter','b',10,20,200),
$('<div id="pp-sat-wrap">').append(
$('<input id="pp-sat" type="range" min="-100" max="200" step="5" title="Saturation — negative desaturates">').on('input change',function(){
fx.s=Math.max(-100,Math.min(200,Number(this.value)||0));
paint();
}),
$('<span id="pp-sat-lb">×1.00</span>')
),
mk('Inv','Invert','i'),mk('Gry','Grayscale','g'),mk('Sep','Sepia','se'),mk('Blur','Blur','bl'),
mk('⇄','Flip horizontal','fx'),mk('⇅','Flip vertical','fy'),
mk('Spin','Spin','spin'),mk('Wob','Wobble','wob'),mk('RB','Rainbow','rb'),mk('Scan','CRT scanlines','scan')
);
$('<button class="btn btn-sm wide" type="button">Reset all</button>').on('click',()=>resetFx()).appendTo(rack);
cog.on('click',function(){
rack.toggleClass('open');
cog.toggleClass('on',rack.hasClass('open'));
});
bar.append(cog,rack);
if(amAdmin()){rack.addClass('open');cog.addClass('on')}else cog.hide();

const wrap=$('<div id="pp-corner-wrap">').append($('<img id="pp-corner" alt="">'));

const dock=()=>{
const lc=document.getElementById('leftcontrols');
if(!lc)return false;
if(bar[0].parentNode!==lc){
const anchor=document.getElementById('newpollbtn')||document.getElementById('emotelistbtn');
if(anchor&&anchor.parentNode===lc)anchor.insertAdjacentElement('afterend',bar[0]);
else lc.appendChild(bar[0]);
}
return true;
};
if(!dock())bar.css({position:'fixed',left:'8px',bottom:'150px',zIndex:2147483000});
setInterval(dock,800);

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

$('body').append(wrap);
const saved=ls('pp-corner','');
setCorner(saved&&CLIST.some(x=>x.n===saved)?saved:CLIST[Math.floor(Math.random()*CLIST.length)].n);
if(sel.length&&$('#pp-corner').attr('src'))sel.val(ls('pp-corner',''));
}
}catch(e){}
})();
})();

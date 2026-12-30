/* chat.js v39.1 — pink.horse */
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
#pp-vc{display:inline-flex;align-items:stretch;margin:0;vertical-align:middle}
#pp-vc #pp-vol{display:inline-flex;align-items:stretch;height:30px;margin:0}
#pp-vc #pp-vol .btn{height:30px!important;min-width:30px!important;width:30px;padding:0!important;margin:0!important;border-radius:0!important;border-right-width:0!important;display:flex!important;align-items:center!important;justify-content:center!important;background:#2b2b2b!important;border:1px solid #3d3d3d!important;color:#f2f2f2!important;box-shadow:none!important;line-height:1}
#pp-vc #pp-vol .btn+.btn{margin-left:-1px!important}
#pp-vc #pp-vol .btn:first-child{border-top-left-radius:4px!important;border-bottom-left-radius:4px!important}
#pp-vc #pp-vol .btn:last-child{border-right-width:1px!important}
#pp-vc #pp-vol .btn:hover{background:#3a3a3a!important;color:#fff!important}
#pp-vc #pp-vol .btn:active{background:#454545!important}
#pp-vc #pp-vol svg{display:block;pointer-events:none;width:15px;height:15px}
#pp-vc #pp-vol-n{min-width:46px!important;width:auto;padding:0 6px!important;font:700 12px/1 'Baloo 2',system-ui,sans-serif!important;font-variant-numeric:tabular-nums;background:#5cb85c!important;border:1px solid #5cb85c!important;border-radius:0!important;color:#0b0718!important;display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer;box-shadow:none!important}
#pp-vc #pp-vol-n:hover{background:#6ec96e!important;border-color:#6ec96e!important}
#pp-vc #pp-vol-n.on{background:#b3244b!important;border-color:#b3244b!important;color:#fff!important}
#pp-vc #pp-reload{height:30px!important;padding:0 9px!important;margin:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;border-radius:0!important;border-right-width:0!important;background:#2b2b2b!important;border:1px solid #3d3d3d!important;color:#e8890c!important;font:700 12px/1 'Baloo 2',system-ui,sans-serif!important;box-shadow:none!important;white-space:nowrap;vertical-align:middle}
#pp-vc #pp-reload:hover{background:#3a3a3a!important;color:#ffa733!important}
#pp-vc #pp-reload.spin{opacity:.55}
#queue .pp-hit{outline:2px solid #ffb3e6;outline-offset:-2px}
[data-pp-mute]{cursor:pointer}
[data-pp-mute].on{background:#b3244b!important;color:#fff!important}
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

/* ---------- data ----------
   every Desktop Ponies folder and its real standing gif, read from the repo */
const CORNER=`A.K. Yearling|a.k.yearling-idle-right.gif
Ace|ace-idle-right.gif
Adagio Dazzle|adagio-idle-right.gif
Ahuizotl|ahuizotl-idle-right.gif
Allie Way|allie_idle_right.gif
Aloe|stand_aloe_right.gif
Angel|angel_stand_unannoyed_right.gif
Apple Bloom|stand_right.gif
Apple Bumpkin|applebumkin_idle_right.gif
Apple Fritter|applefritter_stand_right.gif
Apple Split|apple-split-idle-right.gif
Applejack|stand_aj_right.gif
Applejack (Filly)|stand_right.gif
Archer|archer_stand_right.gif
Aria Blaze|aria-idle-right.gif
Aunt Orange|auntorange-idle-right.gif
Autumn Blaze|autumnblaze-idle-right.gif
Babs Seed|babs-idle-right.gif
Beauty Brass|beauty_brass_stand_right.gif
Beauty Shock|venus-idle-right.gif
Berry Punch|stand_oppp_right.gif
Biff|biff-idle-right.gif
Big Mac|big_macintosh_standing_right.gif
Big McIntosh|bigmac_idle_right.gif
Bittersweet|bittersweet-idle-right.gif
Blossomforth|blossomforth_stand_right.gif
Blues|blues_stand_right.gif
Bon-Bon|bonbon-idle-right.gif
Bow Hothoof|bowhothoof-idle-right.gif
Boxxy Brown|crate_pony_idle_right.gif
Braeburn|stand_right.gif
Bright Mac|brightmac-idle-right.gif
Bulk Biceps|bulk-idle-right.gif
Button Mash|buttonmash-idle-right.gif
Caesar|stand_right.gif
Candy Mane|candymane-idle-right.gif
Caramel|caramel_stand_right.gif
Carrot Top|carrottop_idle_right.gif
Changeling|changeling-idle-right.gif
Changeling (Lv2) #1|changeling2-idle-right.gif
Changeling (Lv2) #2|changeling2-idle-right.gif
Changeling (Lv2) #3|changeling2-idle-right.gif
Changeling (Lv2) #4|changeling2-idle-right.gif
Changeling (Lv2) #5|changeling2-idle-right.gif
Changeling (Lv2) #6|changeling2-idle-right.gif
Cheerilee|stand_cheerilee_right.gif
Cheerilee (80s)|stand_80s_cherilee_right.gif
Cheese Sandwich|cheese-sandwich-idle-right.gif
Cherry Berry|cherry_berry_stand_right.gif
Cloakseller|Cloakseller_idle_R.gif
Cloud Kicker|idle_right.gif
Cloudchaser|stand_cloudchaser_right.gif
Cloudy Quartz|idle_right.gif
Coco Pommel|stand_coco_right.gif
Coriander Cumin|coriandercumin-idle-right.gif
Countess Coloratura (Rara)|IdleRight.gif
Cozy Glow|idle.gif
Cranky Doodle Donkey|crankydoodle-idle-right.gif
Daisy|daisy_stand_right.gif
Daring Do|standingright.gif
Davenport|stand_right.gif
Derpy Hooves|derpy_stand_right.gif
Diamond Mint|stand_right.gif
Diamond Tiara|stand_right.gif
Dinky Hooves|dinky-idle-right.gif
Discord|discord_shuffle_right.gif
Doctor Horse|doctorhorse-idle-right.gif
Doctor Whooves|stand_right.gif
Doctor Whooves (Fan Character)|stand_right.gif
Donny|donny-idle-right.gif
Donut Joe|donutjoe_idle_right.gif
Double Diamond|doublediamond-idle-right.gif
Dr. Caballeron|caballeron-idle-right.gif
Dumb-Bell|dumbbell-idle-right.gif
Elsie|stand_right.gif
Fancypants|fancy_blink5_right_8.gif
Featherweight|featherweight-idle-right.gif
Fiddlesticks|fiddlesticks-idle-right.gif
Fido|fido_idle_right.gif
Filthy Rich|filthy_rich_standing_right.gif
Fire Soul|mars-idle-right.gif
Flam|flam_idle_right.gif
Flash Sentry|flashsentry-idle-right.gif
Fleetfoot|fleetfoot-idle-right.gif
Fleur de lis|fleur_portrait_right.gif
Flim|flim_idle_right.gif
Flitter|flitter_stand_right.gif
Flurry Heart|flurryheart-idle-right.gif
Flutterbat|flutterbat-idle-right.gif
Fluttershy|stand_fluttershy_right.gif
Fluttershy (Filly)|fillyshy_stand_right.gif
Frederic Horseshoepin|fred_stand_right.gif
Fresh Coat|freshcoat-idle-right.gif
Gallus|gallus-idle-right.gif
Gilda|mlp_gilda_idle_right_big.gif
Ginger Snap|gsnap-idle-right.gif
Gizmo|gizmo-idle-right.gif
Goldie Delicious|goldiedelicious-idle-right.gif
Grace Manewitz|tapetapetiquetique_r.gif
Grampa Gruff|grampagruff-idle-right.gif
Granny Smith|granny-smith-idle-right.gif
Granny Smith (Teenager)|grannysmith-idle2-right.gif
Greta|greta-idle-right.gif
Gummy|stand_gummy_right.gif
Gustave|gustave_idle_right.gif
Gustysnows|march-idle-right.gif
Hayseed Turnip Truck|hayseed-idle-right.gif
Hoity-Toity|stand_right.gif
Hoops|hoops-idle-right.gif
Horte Cuisine|horte_cuisine_stand_right.gif
Igneous Rock|igneous blink right.gif
Iron Will|ironwill_walk_right.gif
Jasmine Leaf|IdleRight.gif
Jeff Letrotski|dude-idle-right.gif
Jesús Pezuña|jesus-idle-right.gif
King Sombra|sombra-idle-right.gif
King Thorax|thorax-idle1-right.gif
Lady Justice|ladyjustice-idle-right.gif
Laid-back Mule|mule-idle-right.gif
Leadwing|leadwing-idle-right.gif
Lemon Hearts|lemon_hearts_stand_right.gif
Lightning Bolt|lightning_bolt_stand_right.gif
Lightning Dust|lightning-dust-idle-right.gif
Lily|lily_idle_right.gif
Lily Longsocks|stand_right.gif
Limestone Pie|limestone-idle-right.gif
Limestone Pie (Filly)|idle_right.gif
Little Strongheart|little_strongheart_stand_right.gif
Lotus|stand_lotus_right.gif
Luster Dawn|lusterdawn-idle-right.gif
Lyra|lyra_stand_right.gif
Mane-iac|mane-iac-idle-right.gif
Mane-iac Henchpony 1|hench1-idle-right.gif
Mane-iac Henchpony 2|hench2-idle-right.gif
Mane-iac Henchpony 3|hench3-idle-right.gif
Mane-iac Henchpony 4|hench4-idle-right.gif
Mane-iac Henchpony 5|hench5-idle-right.gif
Manticore|manticore-idle-right.gif
Marble Pie|marble-idle-right.gif
Marble Pie (Filly)|idle_right.gif
Matilda|matilda-idle-right.gif
Maud Pie|maud-idle-right.gif
Maud Pie (Filly)|fillymaud-idle-right.gif
Mayor Mare|stand_right.gif
Minuette|colgate_stand_right.gif
Mjolna|standingmjolnaright.gif
Moondancer|moondancer-idle-right.gif
Moonlight Raven|moonlightraven-idle-right.gif
Mr Breezy|mister breezy blink right.gif
Mr Cake|mr_cake_idle_right.gif
Mr Greenhooves|greenhooves blink right.gif
Mr Shy|mrshy-idle-right.gif
Mrs Cake|mrs_cake_idle_right.gif
Mrs Shy|mrsshy-idle-right.gif
Mrs Sparkle|twilight-velvet-idle-right.gif
Ms Harshwhinny|harshwhinny-stand-right.gif
Ms Peachbottom|Ms-Peachbottom-Stand-Right.gif
Mysterious Mare Do Well|stand_right.gif
Neon Lights|neonlights-idle-right.gif
Nerdy Delegate|nerdydelegate-idle-right.gif
Night Glider|nightglider-idle-right.gif
Night Light|nightlight-idle-right.gif
Nightmare Moon|stand_right.gif
Nurse Redheart|redheart-idle-right.gif
Nurse Snowheart|snowheart-idle-right.gif
Nurse Sweetheart|sweetheart-idle-right.gif
Nurse Tenderheart|tenderheart-idle2-right.gif
Nursery Rhyme|nurseryrhyme-idle-right.gif
Ocellus|ocellus-idle-right.gif
Octavia|octavia_stand_right.gif
Opalescence|opal_stand_right.gif
Owlowiscious|owlowiscious-idle-right.gif
Parasprite|para-blue-updown.gif
Parcel Post|parcelpost-idle-right.gif
Party Favor|partyfavor-idle-right.gif
Pear Butter|pear-butter-stand-right.gif
Perfect Pace|perfect pace idle right.gif
Philomena|philamina_right.gif
Photo Finish|idle_right.gif
Pinkamena Diane Pie|stand_pinkamena_right.gif
Pinkie Pie|stand_pinkiepie_right.gif
Pinkie Pie (Filly)|filly_pinkie_stand_right.gif
Pipsqueak|stand_right.gif
Plaid Stripes|plaidstripes-idle-right.gif
Pokey Pierce|stand_right.gif
Police Pony|policepony-idle-right.gif
Potion Nova|potionnova-idle-right.gif
Pound Cake|pound-idle-right.gif
PP Fili-Second|fili-second-idle-right.gif
PP Hum Drum|humdrum-idle-right.gif
PP Masked Matter-Horn|masked-matterhorn-idle1-right.gif
PP Mistress Mare-velous|mistress-marevelous-idle-right.gif
PP Radiance|radiance-idle-right.gif
PP Saddle Rager|saddle-rager-idle-right.gif
PP Zapp|zapp-idle-right.gif
Prince Blueblood|blueblood-idle-right.gif
Prince Pharynx|pharynx-idle1-right.gif
Princess Cadance|stand_right.gif
Princess Cadance (Teenager)|stand_right.gif
Princess Celestia|stand_right.gif
Princess Celestia (Alternate Filly)|stand_right.gif
Princess Celestia (Filly)|stand_right.gif
Princess Ember|ember-idle-right.gif
Princess Luna|luna_idle_right.gif
Princess Luna (Filly)|stand_right.gif
Princess Luna (Season 1)|stand_right.gif
Princess Twilight Sparkle|p-twi-idle-right.gif
Pumpkin Cake|pumpkin-idle-right.gif
Queen Chrysalis|chrysalis-idle-right.gif
Quiet Gestures|quietgestures-idle-right.gif
Rainbow Blaze|rainbowblaze-idle-right.gif
Rainbow Dash|stand_rainbow_right.gif
Rainbow Dash (Filly)|stand_filly_dash_right.gif
Rainbowshine|rainbowshine_idle_right.gif
Raindrops|raindrops_standright.gif
Random Pony|random-pony.gif
Rarity|stand_rarity_right.gif
Rarity (Filly)|rarityfilly_stand_right.gif
Rarity's Father|r_dad_idle_right.gif
Rarity's Mother|r_mom_idle_right.gif
Raven|raven-idle-right.gif
Rogue|rogue-idle-right.gif
Roseluck|rose_stand_right.gif
Rover|rover_idle_right.gif
Royal Guard|royalguard_stand_right.gif
Royal Night Guard|nightguard_right.gif
Ruby Pinch|ruby_idle_right.gif
Rumble|rumble_stand_right.gif
Saffron Masala|saffronmasala-idle-right.gif
Sandbar|sandbar-idle-right.gif
Sapphire Shores|sapphire_idle_right.gif
Scootaloo|stand_right.gif
Score|score-idle-right.gif
Screw Loose|screwloose-idle-right.gif
Screwball|screwball_right.gif
Sea Swirl|seaswirl_stand_right.gif
Seabreeze|seabreeze2-right.gif
Shadowbolt|shadowbolt_stand_right.gif
Sheriff Silverstar|stand_right.gif
Shining Armor|stand_right.gif
Shoeshine|shoeshine-idle-right.gif
Shopkeeper|shopkeeper-idle-right.gif
Silver Shill|silvershill-idle-right.gif
Silver Spoon|stand_right.gif
Silverspeed|silverspeed_stand_right.gif
Silverstream|silverstream-idle-right.gif
Sindy|sindy_s_right.gif
Sir Colton Vines|colton_stand_right.gif
Slendermane|slendermane-idle-right.gif
Smolder|smolder-idle-right.gif
Smooze|smooze-idle-right.gif
Snails|snails_stand_right.gif
Snips|snips_stand_right.gif
Soarin'|idle_right.gif
Soigne Folio|stand_right.gif
Somnambula|somnambula-idle-right.gif
Sonata Dusk|sonata-idle-right.gif
Songbird Serenade|songbirdserenade-idle-right.gif
Sourpuss|sourpuss-idle-right.gif
Sparkler|sparkler_stand_right.gif
Sphinx|sphinx-idle-right.gif
Spike|spike_idle_right.gif
Spitfire|spitfire_stand_right.gif
Spoiled Rich|spoiledrich-idle-right.gif
Spot|spot_blink_right.gif
Starlight Glimmer|starlightglimmer-idle-right.gif
Starlight Glimmer (Season 5)|starlightglimmer-idle-right.gif
Stella|stand_right.gif
Stellar Eclipse|stellareclipse-idle-right.gif
Steven Magnet|stare_right.gif
Stormy Flare|stormyflare-idle-right.gif
Sugar Belle|sugarbelle-idle-right.gif
Sunburst|sunburst-cape-idle-right.gif
Sunset Shimmer|sunsetshimmer-idle-right.gif
Sunshine Smiles|sunshinesmiles-idle-right.gif
Suri Polomare|suri-idle-right.gif
Surprise|stand_surprise_right.gif
Svengallop|stand_right.gif
Sweetie Belle|stand_right.gif
Tank|tank_fly_right.gif
Tealove|tealove-idle-right.gif
Tempest Shadow|tempestshadow-idle-right.gif
Thunderclap|jupiter-idle-right.gif
Thunderlane|thunderlane_stand_right.gif
Tirek|tirek-idle-right.gif
Toe-Tapper|toetapper1-idle-right.gif
Torch Song|torchsong1-idle-right.gif
Tree Hugger|treehugger-idle-right.gif
Trenderhoof|trenderhoof-idle-right.gif
Trixie|stand_right.gif
Trouble Shoes|troubleshoes-idle-right.gif
Truffle Shuffle|truffle-idle-right.gif
Twilight Sparkle|stand_twilight_right.gif
Twilight Sparkle (Filly)|twilightfilly_dance_right.gif
Twinkleshine|twinkleshine_stand_right.gif
Twist|idle_right.gif
Uncle Orange|orange_stand_right.gif
Vinyl Scratch|idle_scratch_right.gif
Violet|violet_stand_right.gif
Walter|walter-idle-right.gif
Whoa Nelly|whoanelly-idle-right.gif
Wild Fire|wild_fire_idle_right.gif
Windy Whistles|windywhistles-idle-right.gif
Winona|winona_stand_right.gif
Withers|withers-idle-right.gif
Written Script|writtenscript-idle-right.gif
Yona|yona-idle-right.gif
Zecora|stand_zecora_right.gif
Zephyr Breeze|zephyrbreeze-idle-right.gif
Zipporwhill|zipporwhill-idle-right.gif
Zipporwhill's Father|bigpegasus-idle-right.gif`;
const ROSTER=CORNER.split('\n').map(l=>{const i=l.indexOf('|');return{n:l.slice(0,i),g:l.slice(0,i)+'/'+l.slice(i+1)}}).sort((a,b)=>a.n.localeCompare(b.n));
const gif=g=>P+g.split('/').map(encodeURIComponent).join('/');
try{localStorage.removeItem('pp-roster');localStorage.removeItem('pp-art')}catch(e){}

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
/* filter functions go on filter; scale is a transform, so it goes on transform */
const f=[];
if(fx.b!==100)f.push('brightness('+fx.b+'%)');
if(fx.h||(fx.rb&&rbPhase))f.push('hue-rotate('+(((fx.h||0)+rbPhase)%360)+'deg)');
if(fx.i)f.push('invert('+fx.i+'%)');
if(fx.g)f.push('grayscale('+fx.g+'%)');
if(fx.se)f.push('sepia('+fx.se+'%)');
if(fx.bl)f.push('blur('+fx.bl+'px)');
if(fx.s<0)f.push('grayscale('+Math.min(100,-fx.s)+'%)');
else if(fx.s!==100)f.push('saturate('+(fx.s/100)+')');
const T=TGT(),S=STGT();
T.style.filter=f.join(' ');
if(fx.fx<0||fx.fy<0){
S.style.transform='scale('+(fx.fx<0?-1:1)+','+(fx.fy<0?-1:1)+')';
S.style.transformOrigin='center center';
}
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

/* ---------- corner pony ---------- */
let sel=null,cur='';
const find=q=>{q=String(q).toLowerCase();return ROSTER.find(x=>x.n.toLowerCase()===q)||ROSTER.find(x=>x.n.toLowerCase().startsWith(q))||ROSTER.find(x=>x.n.toLowerCase().indexOf(q)>-1)};
function buildSel(){
if(!sel)return;
sel.empty();
ROSTER.forEach(e=>sel.append($('<option>').val(e.n).text(e.n)));
if(cur)sel[0].value=cur;
}
function setCorner(name){
const e=find(name);
if(!e)return false;
cur=e.n;
lset('pp-corner',cur);
if(sel)sel[0].value=cur;
$('#pony-corner').attr('src',gif(e.g));
return true;
}
function pick(a){
const q=String(a||'').trim();
if(!q){out('usage: !pony <name>');return}
if(!setCorner(q))out('no pony called '+q);
}

/* ---------- commands ---------- */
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
out('effects cleared');
}
window.ppClear=cmdPpReset;

/* ---------- chat commands ---------- */
const loaded=Date.now();
const line=d=>{const b=document.getElementById('messagebuffer');if(!b)return;d.addClass('bot-msg').appendTo(b);b.scrollTop=b.scrollHeight};
const out=t=>line($('<div class="server-msg-reconnect">').text(t));
const outH=h=>line($('<div class="server-msg-reconnect">').html(h));
const hash=s=>{let h=0;for(const c of String(s))h=(Math.imul(h,31)+c.charCodeAt(0))|0;h=Math.imul(h^(h>>>16),0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);return(h^(h>>>16))>>>0};
const num=(s,n)=>hash(s)%n;
const pk=(a,s)=>a[num(s,a.length)];
const names=()=>$('#userlist .userlist_item > span:nth-child(2), #userlist .userlist_username').map(function(){return $(this).text().trim()}).get().filter((v,i,a)=>v&&a.indexOf(v)===i).sort();
const same=(a,b)=>String(a).toLowerCase()===String(b).toLowerCase();
const tgt=(s,u,a)=>{if(a)return names().find(x=>same(x,a))||a;const p=names().filter(x=>!same(x,u));return p.length?pk(p,s):'everypony'};
const L=t=>t.trim().split('\n');

const TXT={
hug:["%u hugs %t tight.","%u wraps %t in a wing-hug.","%u hugs %t and doesn't let go for a while.","%t gets a hug from %u, wanted or not."],
nuzzle:["%u nuzzles into %t's neck.","%u nuzzles %t. Warm.","%t gets nuzzled and their ears go down."],
pat:["%u pats %t on the head.","%u gives %t a firm, approving pat.","%t is patted. Good pony."],
cuddle:["%u cuddles up to %t.","%u drags %t into a cuddle pile.","%t is cuddled by %u, no escape."],
glomp:["%u glomps %t from across the room.","%t is glomped by %u. Winded.","%u launches at %t. Contact."],
kiss:["%u kisses %t on the cheek.","%u kisses %t. Soft.","%t gets kissed by %u. Blushing."],
lick:["%u licks %t.","%u licks %t's ear.","%t is licked by %u. Slightly damp now."],
nom:["%u noms %t.","%u noms on %t's shoulder.","%t is nommed by %u."],
groom:["%u grooms %t's mane into something presentable.","%u works through %t's mane with their teeth.","%t is groomed by %u. Much better."],
braid:["%u braids %t's tail.","%u puts %t's mane in a plait.","%t gets braided by %u and looks ridiculous."],
snuggle:["%u snuggles under %t's wing.","%u snuggles into %t.","%t is snuggled by %u and stops arguing."],
headbutt:["%u headbutts %t affectionately.","%u gives %t a proper headbutt.","%t is headbutted by %u. That's love."],
tackle:["%u tackles %t to the floor.","%t is tackled by %u.","%u takes %t out at the knees."],
carry:["%u scoops %t up and carries them off.","%u puts %t over their back.","%t is carried away by %u."],
tuck:["%u tucks %t into bed.","%u tucks %t in and turns the light off.","%t gets tucked in by %u."],
bite:["%u bites %t.","%u nips %t's neck.","%t is bitten by %u and makes a noise."],
blush:["%u goes red to the ears.","%u is blushing furiously.","%u hides their face."],
squee:["%u squee.","%u makes a sound only bats can hear.","%u squees and bounces."],
fluff:["%u fluffs %t's chest.","%u ruffles %t up.","%t gets fluffed by %u and looks annoyed."],
boop:["%u boops %t on the nose.","%u boops %t. Boop.","%t is booped by %u."],
wave:["%u waves at %t.","%u waves. %t waves back.","%t gets waved at by %u."],
salute:["%u salutes %t.","%u snaps a salute at %t.","%t is saluted by %u. Formal."],
bow:["%u bows to %t.","%u bows deeply to %t.","%t gets bowed to by %u."],
dance:["%u drags %t into a dance.","%u dances with %t.","%t is danced with by %u, badly."],
sing:["%u sings at %t.","%u serenades %t.","%t gets sung to by %u."],
hum:["%u hums something familiar.","%u hums until %t joins in.","%u hums. It gets stuck in %t's head."],
munch:["%u munches on a carrot.","%u offers %t a bite.","%u eats loudly next to %t."],
sip:["%u sips something warm.","%u passes the mug to %t.","%t takes a sip and pulls a face."],
feed:["%u feeds %t a bit of cake.","%u holds a cupcake out for %t.","%t is fed by %u. Messily."],
share:["%u shares their blanket with %t.","%u splits the snacks with %t.","%t gets half of %u's lunch."],
yawn:["%u yawns enormously.","%u yawns, and %t catches it.","%t yawns first and %u follows."],
nap:["%u curls up on %t.","%u falls asleep on %t's flank.","%t is used as a pillow by %u."],
doze:["%u dozes off mid-sentence.","%u is already half asleep next to %t.","%t listens to %u snore."],
stretch:["%u stretches out.","%u stretches, then flops onto %t.","%t is stretched over by %u."],
trot:["%u trots over to %t.","%u trots a circle around %t.","%t is trotted past by %u."],
prance:["%u prances.","%u prances in front of %t.","%t is pranced around by %u."],
bounce:["%u bounces on the spot.","%u bounces into %t.","%t is bounced on by %u."],
hide:["%u hides behind %t.","%u hides from %t, badly.","%t is used as cover by %u."],
peek:["%u peeks at %t.","%u peeks over %t's shoulder.","%t is peeked at by %u."],
lean:["%u leans against %t.","%u leans their head on %t.","%t gets leaned on by %u."],
flop:["%u flops down next to %t.","%u flops onto %t.","%t is flopped on by %u."],
loaf:["%u loafs near %t.","%u assumes the loaf.","%t is loafed at by %u."],
sploot:["%u sploots.","%u sploots on the floor beside %t.","%t is splooted near by %u."],
complain:["%u complains.","%u complains at %t.","%u has a list."],
thank:["%u thanks %t.","%u thanks %t properly.","%t gets thanked by %u."],
greet:["%u greets %t.","%u says hello to %t.","%u wanders over to %t."],
introduce:["%u introduces %t to everypony.","%u does the introductions.","%u presents %t."],
forgive:["%u forgives %t.","%u forgives %t, mostly.","%t is forgiven by %u."],
joke:["%u tells a joke. It lands.","%u tells a joke. It doesn't.","%u's joke gets one pity laugh from %t."],
pun:["%u makes a pun. %t groans.","%u puns. The room turns on them.","%u delivers a truly awful pun."],
riddle:["%u poses a riddle. %t solves it in four seconds.","%u's riddle is unsolvable.","%u asks a riddle and answers it himself."],
fact:["%u shares a pony fact nobody asked for.","%u knows a thing about hooves.","%u recites a fact, incorrectly."],
story:["%u starts a story. It goes on.","%u tells a tall tale about %t.","%u's story has three false endings."]
};

const BAT=L(`
EEEEEEEEEEEEEEEEEEEEEEEE
eeeeEEEEeeeEEEEEEEE
%u hangs upside down and stares at you upside down.
%u clicks at %t. Sonar, probably.
%u shrieks. Somewhere, a window rattles.
%u wraps %t up in a leathery wing.
%u hangs from the ceiling by their back hooves, brooding.
%u chitters softly and settles against %t.
%u steals a mango and eats it upside down.
%u's ears swivel independently. One of them at %t.
%u eeeee's at %t until %t eeee's back.
%u flaps twice and drops onto %t from above.
%u grooms their own wing, one membrane at a time.
%u purrs like a broken engine.
%u nips at %t's ear and clicks.
%u wraps their wings round themselves like a cloak.
%u eeeeee's a whole tune. It's not a good tune.
%u is asleep by dawn and awake at dusk, obviously.
%u does the bat thing where they hang and sulk at the same time.
%u's fangs are out. %t is being examined.
%u boops %t with a nose like a cold bean.
%u eeeeeeeEEEEEEEEEs directly into %t's ear.
%u flutters up to the rafters and refuses to come down.`);

const FORT=L(`
The crystal ball swirls: a pink pony arrives with cake before the week is out.
Your cutie mark is closer than you think. Keep going.
Beware the pony who offers a cupcake with no sprinkles.
The library holds the answer. It usually does.
You will find a bit on the ground. Tails up. It still counts.
A long nap is in your future, and it is well earned.
The mare you're waiting on is waiting on you. Say something.
Rain is coming. Bring the good umbrella, not the one with the hole.
Three days from now a small kindness will fix your whole week.
The ball is foggy. So are you. Take the afternoon off.
A door you knocked on years ago is about to open on its own.
Do not lend your saddlebags out again. You know how that ends.`);
const WYR=L(`
be a pegasus who can't land, or a unicorn whose magic always misfires?
have Rainbow Dash's ego, or Fluttershy's anxiety?
live in the Everfree Forest, or the middle of Ponyville?
be stuck as a filly for a week, or an old mare for a month?
have a cutie mark you hate, or none at all?
have Pinkie plan your birthday, or Applejack cater it?
be banished to the moon for a year, or turned to stone for a week?
let Rarity dress you, or let Zecora brew for you?
be caught in a storm with Rainbow Dash, or snowed in with Fluttershy?
have a tail you can't stop wagging, or ears that swivel at every noise?
talk to animals, or fix anything with your hooves?
have Big Mac's patience or Pinkie's stamina?
be pinned by a pegasus, or cornered by a unicorn?
have your wings held down, or your horn covered?
be the one teasing, or the one begging?
have a very long night, or a very early morning?
be caught mid-wingboner, or mid-whimper?
have somepony whisper in your ear in public, or get dragged off by the hoof?`);
const TRU=L(`
What is the most embarrassing thing in your browsing history right now?
Describe your last dream out loud.
Who in this chat would you trust with your phone unlocked?
What is the pettiest grudge you still hold?
Say the nicest true thing you can about the person above you.
What is the last thing you cried about?
Rank the mane six and defend it.
What is a take you have that would start a fight here?
What is the dumbest purchase you have ever made?
Tell us a secret nobody in this chat knows.
What is the last thing that turned you on?
Who here would you most want to be cornered by?
What is the most flustered you have ever been in this chat?
Wings, horn or hooves — pick one.
What is a kink you have not told anyone here?
Would you rather be pinned, or do the pinning?
Who in this chat has the best voice, and be honest.
What is the filthiest thing you have said in this chat with a straight face?`);
const DARE=L(`
Type with your eyes closed for the next 5 messages.
Post your most recent screenshot.
Change your name to a pony for an hour.
Send a compliment to someone you never talk to.
Say something nice about your least favourite episode.
Type the next 3 messages in all caps.
Post a photo of the nearest object to your left.
Do your best impression of a pony in text.
Tell us your worst pun.
Pick a random user and roast them gently.
Flirt with the next person to speak.
Describe your type in one sentence.
Send a suggestive message with no context.
Compliment somepony's flank, specifically.
Type the next three messages in a breathy voice.
Tell the chat something you'd only say at 2am.`);
const SNOG=['soft and slow','all teeth','messy','brief and shocking','far too long','with a hoof on the cheek'];
const ANS=['Eeyup.','Eenope.','Ask again later.','Definitely.','Doubtful.','Absolutely not.',"Yes, but you'll regret it.",'The stars say no.','The stars say yes.','Nope nope.','Almost certainly.','Give it a week.'];
const SHIP=['would last three minutes and lie about it','married within the year, miserable within two','they have already discussed it','loud enough to get complaints','somepony is catching feelings',"they'd be sweet about it and that's somehow worse",'bickering the entire way through','one of them is in love and has not said','doomed. beautifully doomed',"they'd be good at it and unbearable about it"];
const RATE=['absolutely nothing','a solid six, no notes','unreasonably good','fine, if you like that','top tier, honestly','mid. deeply mid','better than it has any right to be','ten. no further questions','criminally underrated','a mess, but a lovable one'];
const TRIV=[["What is the name of Twilight Sparkle's dragon assistant?",'Spike'],['Which pony runs Sweet Apple Acres?','Applejack'],['Where does Pinkie Pie work?','Sugarcube Corner'],['Which pony is the Element of Kindness?','Fluttershy'],["What is Rainbow Dash's lifelong goal?",'The Wonderbolts'],['Which town do the Mane Six live in?','Ponyville'],["What is the name of Rarity's shop?",'Carousel Boutique'],['Which princess raises the moon?','Princess Luna'],["What is Fluttershy's pet rabbit called?",'Angel'],['Which pony is the Element of Magic?','Twilight Sparkle']];
const TAROT=['The Sun — warmth, and something you did not earn.','The Moon — a thing half hidden, and you already know what.','The Tower — the plan falls over. Good.','The Star — small hope, worth keeping.',"The Wheel — it turns whether or not you're ready.",'The Hermit — stay in tonight.','The Lovers — pick one.','The Fool — go on then.','Death — something ends and the room is bigger.','Judgement — say it out loud.'];
const HAIKU=['Hooves on a cold floor / the kettle starts to whisper / nobody is up','Two wings in the dark / folding and unfolding / she cannot settle','Rain on the barn roof / a very small pony snores / the hay is warm','Cake in the morning / frosting on the doorknob too / this is normal now'];

/* derpibooru. rating words are plain tags; the "Everything" filter is pinned
   because the default filter hides explicit results entirely */
const API='https://derpibooru.org/api/v1/json/search/images';
const FILTER=56027;
const GUARD='-scat, -fart';
const RATINGS={sfw:'safe',nsfw:'explicit'};
const media=o=>{const r=o.representations||{},src=r.large||r.medium||r.full||o.view_url||'';if(!src)return'';return /\.(webm|mp4)(\?|$)/i.test(src)?'<video class="dimg" src="'+esc(src)+'" controls loop muted autoplay playsinline></video>':'<img class="dimg" src="'+esc(src)+'" referrerpolicy="no-referrer" alt="">'};
let lastPull=0;

function search(query,s){
const qs='?per_page=50&sf=score&sd=desc&filter_id='+FILTER+'&q='+encodeURIComponent(query||'*');
const get=p=>fetch(API+qs+'&page='+p).then(r=>{
if(!r.ok)throw new Error('HTTP '+r.status);
return r.json();
}).then(j=>{
if(j&&j.errors&&j.errors.length)throw new Error(String(j.errors[0]).slice(0,90));
return j;
});
return get(1).then(j=>{
if(!j||!j.total)return j;
const p=num(s+'#p',Math.min(20,Math.ceil(j.total/50)))+1;
return p===1?j:get(p).catch(()=>j);
});
}

function pull(q,s){
if(Date.now()-lastPull<2500)return;lastPull=Date.now();
const typed=String(q||'').trim();
const raw=typed.split(',').map(x=>x.trim()).filter(x=>x&&x!=='*');
const mapped=raw.map(x=>RATINGS[x.toLowerCase()]||x).join(', ');
const label=typed||'*';
const tries=[mapped?(mapped+', '+GUARD):GUARD, mapped||'*'];
let lastErr='';
const run=i=>search(tries[i],s).then(j=>{
if(j&&j.total)return j;
if(i+1<tries.length)return run(i+1);
return j;
},e=>{
lastErr=e.message;
if(i+1<tries.length)return run(i+1);
throw e;
});
run(0).then(j=>{
const a=(j&&j.images)||[];
if(!a.length)return out('Derpibooru ['+esc(label)+']: nothing found'+(lastErr?' ('+lastErr+')':'')+'.');
const o=pk(a,s),t=o.tags||[];
const has=x=>t.indexOf(x)>-1;
const rat=has('explicit')?'explicit':has('questionable')?'questionable':has('suggestive')?'suggestive':'';
const inner='<a href="https://derpibooru.org/images/'+Number(o.id)+'" target="_blank" rel="noopener noreferrer">'+media(o)+'</a>';
outH('Derpibooru ['+esc(label)+']: '+(rat?'<details class="sp"><summary>'+rat+' — click to reveal</summary>'+inner+'</details>':inner));
}).catch(e=>out('Derpibooru ['+esc(label)+']: '+e.message));
}

/* bits, saved in this browser */
let wallet={};try{wallet=JSON.parse(ls('pp-wallet','{}'))||{}}catch(e){}
const bits=u=>Object.prototype.hasOwnProperty.call(wallet,u)?wallet[u]:(same(u,myName())?parseInt(ls('pp-bits','0'),10)||0:0);
const setBits=(u,n)=>{wallet[u]=Math.max(0,Math.round(n));lset('pp-wallet',JSON.stringify(wallet))};
let quotes=[];try{quotes=JSON.parse(ls('pp-quotes','[]'))||[]}catch(e){}
const seenAt=Object.create(null);
let race=null;

const fly=(cls,ch,css)=>{const e=$('<span>').addClass(cls).text(ch).css(css).appendTo('body');e.on('animationend',()=>e.remove());setTimeout(()=>e.remove(),8000)};
const burst=n=>{for(let i=0;i<n;i++)setTimeout(()=>fly('spark','✦',{left:Math.random()*100+'vw',top:Math.random()*70+10+'vh',color:'hsl('+Math.random()*360+',95%,70%)'}),i*12)};

/* every command gets: seed, sender, argument */
const CMD=Object.create(null);
const HELP='Core: !help !cmds !pony !pone !derpibooru | Numbers: !amount !roll !dice !coin !pick !rate !compat | Games: !8ball !slots !gamble !bits !daily !trivia !derby !bet | Social: !ship !spin !boop !bap !whack !hug !snog !truth !dare !wyr !quote !addquote !seen | Fortune: !fortune !tarot !haiku | Fun: !party !confetti !rainbow !owo !timer | !cmds lists everything';
CMD.help=CMD.commands=()=>out(HELP);
CMD.cmds=()=>out(Object.keys(CMD).concat('pony','ppadmin','ppreset').sort().map(k=>'!'+k).join(' '));
CMD.pone=(s,u,a)=>pull(a||'pony',s);
CMD.derpibooru=CMD.db=(s,u,a)=>pull(a,s);

/* how much of a thing does a pony have. same question, same number */
CMD.amount=(s,u,a)=>{
if(!a)return out('!amount <question> — e.g. !amount how much porn does jake have saved');
const q=a.toLowerCase().replace(/\s+/g,' ').replace(/[?!.]+$/,'').trim();
if(!q)return out('!amount <question>');
const n=num(q,90000)+9;
const m=q.match(/\b(?:does|did|has|have|is|for|on|about|of)\s+([a-z0-9_]{2,20})/);
const who=m?m[1]:'';
out((who?who.charAt(0).toUpperCase()+who.slice(1)+' has ':'')+n.toLocaleString()+'.');
};

Object.keys(TXT).forEach(k=>{CMD[k]=(s,u,a)=>{const t=pk(TXT[k],s);out(t.replace(/%u/g,()=>u).replace(/%t/g,()=>tgt(s,u,a)))}});
CMD.bap=CMD.bat=(s,u,a)=>{const t=pk(BAT,s);out(t.replace(/%u/g,()=>u).replace(/%t/g,()=>tgt(s,u,a)))};
CMD.whack=(s,u,a)=>out(u+' whacks '+tgt(s,u,a)+' with a rolled-up newspaper.');
CMD.snog=(s,u,a)=>out(u+' snogs '+tgt(s,u,a)+'. It is '+pk(SNOG,s)+'.');
CMD.boop=(s,u,a)=>out(u+' boops '+tgt(s,u,a)+' right on the nose.');
CMD['8ball']=(s,u,a)=>out(u+' asks: '+(a||'...')+' — '+pk(ANS,s));
CMD.rate=(s,u,a)=>out((a||'That')+' is '+pk(RATE,s)+'.');
CMD.compat=(s,u,a)=>{const b=tgt(s,u,a),n=num(u+b,41)+60;out(u+' + '+b+': '+n+'% compatible. '+(n>90?'Disgusting.':n>75?'There is something there.':'One of you is trying too hard.'))};
CMD.pick=(s,u,a)=>{const o=a.split(/\s+or\s+|,|\//).map(x=>x.trim()).filter(Boolean);out(o.length?u+' picks: '+pk(o,s):u+', pick what?')};
CMD.roll=(s,u,a)=>{const n=Math.min(1e6,Math.max(2,parseInt(a,10)||100));out(u+' rolled '+(num(s,n)+1)+' out of '+n)};
CMD.dice=(s,u,a)=>{const n=Math.min(100,Math.max(1,parseInt(a,10)||2));out(u+' rolls '+n+'d6: '+Array.from({length:n},(x,i)=>num(s+'#'+i,6)+1).join(' '))};
CMD.coin=s=>out('Flipping... '+(num(s,2)?'Heads.':'Tails.'));
CMD.party=()=>{for(let i=0;i<150;i++)setTimeout(()=>fly('flake','■',{left:Math.random()*100+'vw',fontSize:8+Math.random()*10,color:'hsl('+Math.random()*360+',90%,65%)',animationDuration:2.5+Math.random()*2+'s'}),i*15)};
CMD.cannon=()=>burst(90);
CMD.confetti=()=>burst(120);
CMD.rainbow=(s,u,a)=>{if(!a)return out('Rainbow what?');outH(Array.from(a.slice(0,240)).map((c,i)=>'<span style="color:hsl('+(i*24)+',95%,65%)">'+esc(c)+'</span>').join(''))};
CMD.owo=(s,u,a)=>{if(a)out(a.replace(/[rl]/g,'w').replace(/[RL]/g,'W')+' owo')};
CMD.big=(s,u,a)=>{if(a)out(a.toUpperCase())};
CMD.small=(s,u,a)=>{if(a)out(a.toLowerCase())};
CMD.bits=(s,u)=>out(u+' has '+bits(u)+' bits.');
CMD.daily=(s,u)=>{const day=new Date().toDateString(),k='pp-daily:'+u;if(ls(k,'')===day)return out(u+' already claimed today.');lset(k,day);setBits(u,bits(u)+100);out(u+' gets 100 bits. Total '+bits(u)+'.')};
CMD.gamble=(s,u,a)=>{const n=Math.min(bits(u),Math.max(1,parseInt(a,10)||10));if(!n)return out(u+' has no bits to gamble. Try !daily');const w=num(s,2);setBits(u,bits(u)+(w?n:-n));out(u+(w?' won ':' lost ')+n+'. Total '+bits(u)+'.')};
CMD.slots=(s,u)=>{if(bits(u)<10)return out('Slots cost 10 bits. Try !daily');const r=['🍎','🎵','🦋','💎','🌈','☁️'],g=[0,1,2].map(i=>pk(r,s+'#'+i));const win=g[0]===g[1]&&g[1]===g[2]?90:(g[0]===g[1]||g[1]===g[2])?15:0;setBits(u,bits(u)-10+win);out(g.join(' | ')+(win===90?' — triple! +90':win?' — pair. +15':' — nothing.'))};
CMD.derby=s=>{
if(race)return out('A race is already running. !bet <pony> <bits>');
const odds=['Applejack','Rainbow Dash','Pinkie Pie','Twilight','Fluttershy','Rarity','Big Mac','Derpy'].map(x=>({x,o:(num(s+x,41)+15)/10}));
race={odds,bets:Object.create(null)};
out("They're lining up! 20s to bet — "+odds.map(o=>o.x+' '+o.o+'x').join(', '));
setTimeout(()=>{
const pool=[];odds.forEach(o=>{for(let i=0;i<12/o.o;i++)pool.push(o.x)});
const w=pk(pool,s+'#win');
out("And they're off... "+w+' takes it!');
Object.keys(race.bets).forEach(u=>{const b=race.bets[u];if(b.p===w){const p=Math.round(b.n*b.o);setBits(u,bits(u)+p);out(u+' wins '+p+' bits.')}else out(u+' loses '+b.n+'.')});
race=null;
},20000);
};
CMD.bet=(s,u,a)=>{
if(!race)return out('No race running. Start one with !derby');
const m=a.match(/^(.+?)\s+(\d+)$/);if(!m)return out('!bet <pony> <bits>');
const p=race.odds.find(o=>o.x.toLowerCase().indexOf(m[1].toLowerCase())===0);
if(!p)return out('Not in this race.');
const n=Math.min(bits(u),parseInt(m[2],10)||0);
if(!n)return out('Not enough bits. Try !daily');
if(race.bets[u])return out(u+' already bet.');
setBits(u,bits(u)-n);race.bets[u]={p:p.x,n,o:p.o};
out(u+' puts '+n+' on '+p.x+' at '+p.o+'x.');
};
CMD.fortune=CMD.crystalball=s=>{out('The crystal ball swirls... '+pk(FORT,s));burst(10)};
CMD.tarot=s=>out('🃏 '+pk(TAROT,s));
CMD.haiku=s=>out(pk(HAIKU,s));
CMD.trivia=s=>{const q=pk(TRIV,s);out('Pony trivia: '+q[0]);setTimeout(()=>out('Answer: '+q[1]),22000)};
CMD.wyr=s=>out('Would you rather '+pk(WYR,s));
CMD.truth=(s,u)=>out(u+' — Truth: '+pk(TRU,s));
CMD.dare=(s,u)=>out(u+' — Dare: '+pk(DARE,s));
CMD.ship=(s,u,a)=>out(u+' + '+tgt(s,u,a)+': '+pk(SHIP,s)+'.');
CMD.spin=s=>{const n=names();out('The bottle spins... and stops on '+(n.length?pk(n,s):'everypony in chat')+'!')};
CMD.quote=s=>out(quotes.length?'"'+pk(quotes,s)+'"':'No quotes yet. !addquote <text>');
CMD.addquote=(s,u,a)=>{if(!a)return out('Add what?');quotes.push(a);quotes=quotes.slice(-200);lset('pp-quotes',JSON.stringify(quotes));out('Saved. ('+quotes.length+')')};
CMD.seen=(s,u,a)=>{if(!a)return out('Seen who?');const k=Object.keys(seenAt).find(x=>same(x,a));out(k?k+' last spoke '+Math.round((Date.now()-seenAt[k])/60000)+' min ago.':'Not since I loaded.')};
CMD.uptime=()=>out('Up '+Math.round((Date.now()-loaded)/60000)+' min.');
CMD.timer=(s,u,a)=>{const n=Math.min(3600,Math.max(1,parseInt(a,10)||30));out(u+' set a timer: '+n+'s.');setTimeout(()=>out(u+', your timer is up.'),n*1000)};
CMD.source=()=>out('chat.js v39.1 — pink.horse');

/* these change the page, so they only run for the person who typed them */
const MINE=Object.create(null);
MINE.pony=a=>pick(a);
MINE.ppadmin=cmdAdmin;
MINE.ppreset=cmdPpReset;
MINE.reload=()=>location.reload();
MINE.reloadmedia=MINE.rm=()=>reloadMedia();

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
const user=d.username||'somepony';
seenAt[user]=Date.now();
if(Date.now()-loaded<5000)return; /* skip chat history */
const raw=(new DOMParser().parseFromString(m,'text/html').body.textContent||'').trim();
const c=raw.match(/^!(\S+)\s*([\s\S]*)$/);
if(!c)return;
const name=c[1].toLowerCase(),arg=c[2].trim();
try{
if(MINE[name]){if(same(user,myName()))MINE[name](arg);return}
if(CMD[name])setTimeout(()=>CMD[name]((d.time||'')+user+raw.toLowerCase(),user,arg),50);
}catch(e){}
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

/* ---- audio control: speaker / amount / speaker, amount click mutes ----
   vol and muted are the source of truth. the native control is only written
   to, never read back for stepping, so a 0-1 slider can't zero the volume. */
const vcBar=$('<span id="pp-vc">');
const mediaEls=()=>{
const a=[];
['ytapiplayer_html5_api','videoplayer'].forEach(id=>{const e=document.getElementById(id);if(e&&typeof e.volume==='number')a.push(e)});
document.querySelectorAll('video,audio').forEach(e=>{if(a.indexOf(e)<0)a.push(e)});
return a;
};
const volEl=()=>document.getElementById('volume-slider')||document.getElementById('volumeslider');
let vol=parseInt(ls('pp-vol','100'),10);if(isNaN(vol))vol=100;
vol=Math.max(0,Math.min(100,vol));
let muted=false,lastVol=vol||100,silent=false;

const SPK=function(waves){
return '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">'+
'<path fill="currentColor" d="M3 9.2h3.4L11 5.4v13.2L6.4 14.8H3z"/>'+
(waves?'<path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M14.4 9.1a4.1 4.1 0 0 1 0 5.8"/>':'')+
(waves>1?'<path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M17.3 6.4a8 8 0 0 1 0 11.2"/>':'')+
'</svg>';
};

const paintVol=()=>{
const n=document.getElementById('pp-vol-n');
if(!n)return;
n.textContent=muted?'0.00':(vol/100).toFixed(2);
n.classList.toggle('on',muted);
n.title=muted?'Unmute':'Click to mute';
};

const player=()=>window.PLAYER||window.player;

/* the slider is a jQuery UI widget on some builds and a plain range on others.
   push in the unit the control actually wants, and flag it so the listener
   below doesn't treat our own write as a user drag */
const setNative=function(v){
const s=volEl();
if(!s)return false;
silent=true;
try{
if(window.jQuery){
try{
if(jQuery(s).hasClass('ui-slider')){jQuery(s).slider('value',v/100);return true}
}catch(e){}
}
if('value' in s){
s.value=(Number(s.max)>1)?v:v/100;
try{
s.dispatchEvent(new Event('input',{bubbles:true}));
s.dispatchEvent(new Event('change',{bubbles:true}));
}catch(e){}
return true;
}
return false;
}finally{silent=false}
};

const pushOut=()=>mediaEls().forEach(e=>{try{e.volume=vol/100;e.muted=muted||vol===0}catch(x){}});

const applyVol=v=>{
vol=Math.max(0,Math.min(100,Math.round(v)));
if(vol>0)muted=false;
lset('pp-vol',vol);
pushOut();
setNative(vol);
try{const yp=player();if(yp&&yp.setVolume)yp.setVolume(vol/100)}catch(e){}
paintVol();
};

const setMuted=m=>{
muted=!!m;
if(muted)lastVol=vol||100;
else if(vol===0)vol=lastVol||100;
lset('pp-vol',vol);
pushOut();
setNative(muted?0:vol);
try{const yp=player();if(yp&&yp.setVolume)yp.setVolume(muted?0:vol/100)}catch(e){}
paintVol();
};

const toggleMute=()=>setMuted(!muted);

function reloadMedia(){
const b=document.getElementById('pp-reload');
if(b){b.classList.add('spin');setTimeout(()=>b.classList.remove('spin'),900)}
try{socket.emit('playerReady')}catch(e){}
setTimeout(()=>{
const v=document.querySelector('#ytapiplayer_html5_api, video');
const dead=!v||(v.tagName==='VIDEO'&&v.readyState<2&&!v.currentTime);
if(!dead)return;
const f=document.getElementById('ytapiplayer');
if(f&&f.tagName==='IFRAME'){
const src=f.src;
f.src='about:blank';
setTimeout(()=>{try{f.src=src}catch(e){}},150);
}
},1600);
}

const volBar=$('<span id="pp-vol">');
$('<button class="btn btn-sm btn-default" type="button" title="Volume down">').html(SPK(0))
.on('click',e=>{e.stopPropagation();applyVol(vol-5)}).appendTo(volBar);
$('<button class="btn btn-sm btn-default" type="button" id="pp-vol-n" title="Click to mute">1.00</button>')
.on('click',e=>{e.stopPropagation();toggleMute()})
.on('wheel',function(ev){
ev.preventDefault();
ev.stopPropagation();
applyVol(vol+(ev.originalEvent.deltaY<0?5:-5));
}).appendTo(volBar);
$('<button class="btn btn-sm btn-default" type="button" title="Volume up">').html(SPK(2))
.on('click',e=>{e.stopPropagation();applyVol(vol+5)}).appendTo(volBar);
vcBar.append(volBar);
vcBar.on('click',e=>e.stopPropagation());
vcBar.on('mousedown dblclick',e=>e.stopPropagation());

const rl=$('<button class="btn btn-sm btn-default" type="button" id="pp-reload" title="Reload media">Reload Media</button>')
.on('click',e=>{e.stopPropagation();reloadMedia()});

$('body').toggleClass('nsfw-on',ls('pp-nsfw','0')==='1');

/* native amount also mutes — decimals allowed */
const bindMute=()=>{
const vc=document.getElementById('videocontrols');
if(!vc)return;
const sl=volEl();
vc.querySelectorAll('span,div,button,label,a').forEach(n=>{
if(n.dataset.ppMute||n.closest('#pp-vc'))return;
const t=(n.textContent||'').trim();
if(!t||t.length>6)return;
if(!/^\d{1,3}(\.\d{1,2})?%?$/.test(t))return;
if(sl&&(n===sl||n.contains(sl)||sl.contains(n)))return;
n.dataset.ppMute='1';
n.title='Click to mute';
n.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();toggleMute()},true);
});
};

/* dragging the native slider updates our state instead of desyncing it */
let bound=false;
const bindSlider=()=>{
const s=volEl();
if(!s||bound)return;
bound=true;
if(window.jQuery){
try{jQuery(s).on('slide',(e,ui)=>{
if(silent)return;
const raw=ui&&typeof ui.value==='number'?ui.value*100:Number(s.value);
if(isNaN(raw))return;
muted=false;
vol=Math.max(0,Math.min(100,Math.round(raw)));
lset('pp-vol',vol);
paintVol();
})}catch(e){}
}
const onIn=()=>{
if(silent)return;
const raw=Number(s.value);
if(isNaN(raw))return;
muted=false;
vol=Math.max(0,Math.min(100,Math.round(raw<=1?raw*100:raw)));
lset('pp-vol',vol);
paintVol();
};
s.addEventListener('input',onIn);
s.addEventListener('change',onIn);
};

let seeded=false;
const vcDock=()=>{
const vc=document.getElementById('videocontrols');
if(!vc)return;
const hd=document.getElementById('hdbutton');
if(hd&&hd.parentNode){
if(vcBar[0].parentNode!==hd.parentNode||vcBar[0].nextElementSibling!==hd)hd.parentNode.insertBefore(vcBar[0],hd);
}else if(vcBar[0].parentNode!==vc){
vc.appendChild(vcBar[0]);
}
const fs=document.getElementById('fullscreenbtn');
if(fs&&fs.parentNode){
if(rl[0].parentNode!==fs.parentNode||rl[0].nextElementSibling!==fs)fs.parentNode.insertBefore(rl[0],fs);
}else if(rl[0].parentNode!==vc){
vc.appendChild(rl[0]);
}
bindMute();
bindSlider();
if(!seeded){
seeded=true;
const s=volEl();
let v=parseInt(ls('pp-vol',''),10);
if(isNaN(v)&&s&&'value' in s){
const raw=Number(s.value);
if(!isNaN(raw)&&raw>0)v=raw<=1?raw*100:raw;
}
if(isNaN(v))v=vol;
applyVol(v);
}
paintVol();
};
vcDock();
setInterval(vcDock,900);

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

buildSel();
const saved=ls('pp-corner','');
setCorner(saved&&find(saved)?saved:'Pinkie Pie');

setInterval(gate,3000);
}
}catch(e){try{console.error('pp ui',e)}catch(x){}}

})();
})();

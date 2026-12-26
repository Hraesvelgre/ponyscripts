/* chat.js v12 */
(function boot(){
if(!window.jQuery||!window.socket||!socket.on)return setTimeout(boot,100);
if(!document.getElementById('messagebuffer'))return setTimeout(boot,100);
if(window.__pp)return; window.__pp=1;
(()=>{
if($('#pp-bar').length)return;
const on=(e,f)=>{if(window.socket&&socket.on)socket.on(e,f)};
const P='https://raw.githubusercontent.com/RoosterDragon/Desktop-Ponies/master/Content/Ponies/';

const CORNER=`Aloe|Aloe/stand_aloe_right.gif
Angel|Angel/angel_stand_right.gif
Apple Bloom|Apple Bloom/stand_right.gif
Applejack|Applejack/stand_aj_right.gif
Berry Punch|Berry Punch/stand_berry_right.gif
Big Mac|Big Mac/stand_bigmac_right.gif
Blossomforth|Blossomforth/blossomforth_stand_right.gif
Braeburn|Braeburn/stand_right.gif
Caramel|Caramel/caramel_stand_right.gif
Cheerilee|Cheerilee/stand_cheerilee_right.gif
Cherry Berry|Cherry Berry/cherry_berry_stand_right.gif
Cloudchaser|Cloudchaser/stand_cloudchaser_right.gif
Coco Pommel|Coco Pommel/stand_coco_right.gif
Daisy|Daisy/daisy_stand_right.gif
Derpy|Derpy Hooves/derpy_stand_right.gif
Diamond Tiara|Diamond Tiara/stand_right.gif
Discord|Discord/stand_right.gif
Fluttershy|Fluttershy/stand_fluttershy_right.gif
Frederic|Frederic Horseshoepin/fred_stand_right.gif
Gummy|Gummy/stand_gummy_right.gif
Hoity-Toity|Hoity-Toity/stand_right.gif
Lemon Hearts|Lemon Hearts/lemon_hearts_stand_right.gif
Lightning Bolt|Lightning Bolt/lightning_bolt_stand_right.gif
Lotus|Lotus/stand_lotus_right.gif
Lyra|Lyra/lyra_stand_right.gif
Mayor Mare|Mayor Mare/stand_right.gif
Minuette|Minuette/colgate_stand_right.gif
Nightmare Moon|Nightmare Moon/stand_right.gif
Octavia|Octavia/stand_right.gif
Opalescence|Opalescence/opal_stand_right.gif
Pear Butter|Pear Butter/pear-butter-stand-right.gif
Pinkamena|Pinkamena Diane Pie/stand_pinkamena_right.gif
Pinkie Pie|Pinkie Pie/stand_pinkiepie_right.gif
Pipsqueak|Pipsqueak/stand_right.gif
Princess Cadance|Princess Cadance/stand_right.gif
Princess Celestia|Princess Celestia/stand_right.gif
Princess Luna|Princess Luna (Season 1)/stand_right.gif
Rainbow Dash|Rainbow Dash/stand_rainbow_right.gif
Rarity|Rarity/stand_rarity_right.gif
Roseluck|Roseluck/rose_stand_right.gif
Royal Guard|Royal Guard/royalguard_stand_right.gif
Sheriff Silverstar|Sheriff Silverstar/stand_right.gif
Shining Armor|Shining Armor/stand_right.gif
Silver Spoon|Silver Spoon/stand_right.gif
Sir Colton Vines|Sir Colton Vines/colton_stand_right.gif
Slendermane|Slendermane/stand_right.gif
Smolder|Smolder/stand_right.gif
Smooze|Smooze/stand_right.gif
Snails|Snails/snails_stand_right.gif
Snips|Snips/snips_stand_right.gif
Snowflake|Snowflake/stand_right.gif
Soarin|Soarin/stand_right.gif
Somnambula|Somnambula/stand_right.gif
Sonata Dusk|Sonata Dusk/stand_right.gif
Songbird Serenade|Songbird Serenade/stand_right.gif
Sparkler|Sparkler/sparkler_stand_right.gif
Sphinx|Sphinx/stand_right.gif
Spike|Spike/spike_stand_right.gif
Spitfire|Spitfire/spitfire_stand_right.gif
Spoiled Rich|Spoiled Rich/stand_right.gif
Starlight Glimmer|Starlight Glimmer/stand_right.gif
Stella|Stella/stand_right.gif
Steven Magnet|Steven Magnet/stand_right.gif
Sugar Belle|Sugar Belle/stand_right.gif
Sunburst|Sunburst/stand_right.gif
Sunset Shimmer|Sunset Shimmer/stand_right.gif
Suri Polomare|Suri Polomare/stand_right.gif
Surprise|Surprise/stand_surprise_right.gif
Sweetie Belle|Sweetie Belle/stand_right.gif
Tank|Tank/stand_right.gif
Tempest Shadow|Tempest Shadow/stand_right.gif
Thunderlane|Thunderlane/stand_right.gif
Tirek|Tirek/stand_right.gif
Tree Hugger|Tree Hugger/stand_right.gif
Trenderhoof|Trenderhoof/stand_right.gif
Trixie|Trixie/stand_right.gif
Trouble Shoes|Trouble Shoes/stand_right.gif
Truffle Shuffle|Truffle Shuffle/stand_right.gif
Twilight Sparkle|Twilight Sparkle/stand_twilight_right.gif
Twilight Sparkle (Filly)|Twilight Sparkle (Filly)/stand_right.gif
Twinkleshine|Twinkleshine/twinkleshine_stand_right.gif
Twist|Twist/stand_right.gif
Uncle Orange|Uncle Orange/orange_stand_right.gif
Vinyl Scratch|Vinyl Scratch/stand_right.gif
Violet|Violet/stand_right.gif
Winona|Winona/winona_stand_right.gif
Yona|Yona/stand_right.gif
Zecora|Zecora/stand_zecora_right.gif
Zephyr Breeze|Zephyr Breeze/stand_right.gif
Zipporwhill|Zipporwhill/stand_right.gif
Apple Fritter|Apple Fritter/stand_right.gif
Babs Seed|Babs Seed/stand_right.gif
Bulk Biceps|Bulk Biceps/stand_right.gif
Cranky Doodle|Cranky Doodle/stand_right.gif
Davenport|Davenport/stand_right.gif
Filthy Rich|Filthy Rich/stand_right.gif
Flim|Flim/stand_right.gif
Flam|Flam/stand_right.gif
Gabby|Gabby/stand_right.gif
Gilda|Gilda/stand_right.gif
Granny Smith|Granny Smith/stand_right.gif
Lightning Dust|Lightning Dust/stand_right.gif
Luna|Luna/stand_right.gif
Maud Pie|Maud Pie/stand_right.gif
Moon Dancer|Moon Dancer/stand_right.gif
Nurse Redheart|Nurse Redheart/stand_right.gif
Pound Cake|Pound Cake/stand_right.gif
Pumpkin Cake|Pumpkin Cake/stand_right.gif
Queen Chrysalis|Queen Chrysalis/stand_right.gif
Saffron Masala|Saffron Masala/stand_right.gif
Screwball|Screwball/stand_right.gif
Silverstream|Silverstream/stand_right.gif
Sombra|King Sombra/stand_right.gif
Sunflower|Sunflower/stand_right.gif
Thorax|Thorax/stand_right.gif
Treehugger|Tree Hugger/stand_right.gif
Trixie Lulamoon|Trixie/stand_right.gif
Cozy Glow|Cozy Glow/stand_right.gif
Starlight|Starlight Glimmer/stand_right.gif
Aria Blaze|Aria Blaze/stand_right.gif
Adagio Dazzle|Adagio Dazzle/stand_right.gif
Wallflower Blush|Wallflower Blush/stand_right.gif
Juniper Montage|Juniper Montage/stand_right.gif
Daybreaker|Daybreaker/stand_right.gif
Flurry Heart|Flurry Heart/stand_right.gif
Ember|Ember/stand_right.gif
Ocellus|Ocellus/stand_right.gif
Yona Yak|Yona/stand_right.gif
Sandbar|Sandbar/stand_right.gif
Gallus|Gallus/stand_right.gif
Big McIntosh|Big Mac/stand_bigmac_right.gif
Sweetie Drops|Bon Bon/stand_right.gif
Bon Bon|Bon Bon/stand_right.gif
Lyra Heartstrings|Lyra/lyra_stand_right.gif
Cheese Sandwich|Cheese Sandwich/stand_right.gif
Coco|Coco Pommel/stand_coco_right.gif
Dinky|Dinky Hooves/stand_right.gif
Doctor Whooves|Doctor Whooves/stand_right.gif
Berry|Berry Punch/stand_berry_right.gif
Cherry Jubilee|Cherry Jubilee/stand_right.gif
Cloudy Quartz|Cloudy Quartz/stand_right.gif
Igneous Rock|Igneous Rock/stand_right.gif
Marble Pie|Marble Pie/stand_right.gif
Limestone Pie|Limestone Pie/stand_right.gif
Scootaloo|Scootaloo/stand_right.gif
Apple Bloom Filly|Apple Bloom/stand_right.gif
Zipporwhill Filly|Zipporwhill/stand_right.gif`.split('\n').map(l=>{
const i=l.indexOf('|'),n=l.slice(0,i).trim(),path=l.slice(i+1).trim();
const enc=encodeURIComponent(path).replace(/%2F/g,'/');
const base=P+enc.replace(/[^/]*$/,'');
const file=path.split('/').pop();
const s=n.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,''),f=s.split('_')[0];
const t=[file,'stand_right.gif',s+'_stand_right.gif','stand_'+f+'_right.gif','stand.gif'];
return{n,urls:t.filter((v,x,a)=>a.indexOf(v)===x).map(x=>base+x)};
}).filter(o=>o.n&&o.urls.length);
CORNER.sort((a,b)=>a.n.localeCompare(b.n,'en',{sensitivity:'base'}));

const bar=$('<div id="pp-bar">').appendTo('body');
const sset=(el,k,v)=>el.style.setProperty(k,v,'important');
sset(bar[0],'display','flex');
sset(bar[0],'flex-wrap','wrap');
sset(bar[0],'gap','4px');
sset(bar[0],'align-items','center');
sset(bar[0],'padding','3px 4px');
sset(bar[0],'border-radius','6px');
sset(bar[0],'background','rgba(20,12,40,.75)');
sset(bar[0],'border','1px solid #6d4aa8');

const gl2=k=>{try{return localStorage.getItem(k)==='1'}catch(e){return 0}};
const sl2=(k,o)=>{try{localStorage.setItem(k,o?'1':'0')}catch(e){}};
const tgl=(id,lb,k)=>{let o=gl2(k);const b=$('<button class="btn btn-sm btn-default" type="button">').attr('id',id);const pt=()=>{b.text(lb+(o?' on':' off')).toggleClass('on',!!o)};b.on('click',()=>{o=!o;sl2(k,o);pt()});pt();bar.append(b);return()=>o};
const snow=tgl('snow-btn','❄ Snow','fx-snow'),spk=tgl('spark-btn','✨ Sparkles','fx-spark');
const pt2=(c,s,css)=>{const e=$('<span>').addClass(c).text(s).css(css).appendTo('body');e.on('animationend',()=>e.remove())};
setInterval(()=>{if(snow()&&!document.hidden)pt2('flake','❄',{left:Math.random()*100+'vw',fontSize:8+Math.random()*12,animationDuration:6+Math.random()*6+'s'})},220);
let last=0;
$(document).on('mousemove',e=>{if(!spk()||Date.now()-last<60)return;last=Date.now();pt2('spark','✦',{left:e.clientX+6,top:e.clientY+6,color:'hsl('+Math.random()*360+',90%,75%)'})});

const ps=new Audio('https://www.myinstants.com/media/sounds/coommando.mp3'),ld=Date.now();
on('newPoll',()=>{if(Date.now()-ld<5000)return;ps.currentTime=0;ps.play().catch(()=>{})});
const au=new Audio('https://www.myinstants.com/media/sounds/mlp-squeee.mp3');au.volume=.2;
on('changeMedia',()=>{if(Date.now()-ld<5000)return;au.currentTime=0;au.play().catch(()=>{})});

const pk=(s,n)=>{let h=0;for(const c of s)h=(Math.imul(h,31)+c.charCodeAt(0))|0;return(h>>>0)%n};
const pick=(a,s)=>a[pk(s,a.length)];
const box=()=>document.getElementById('messagebuffer');
const put=d=>{const b=box();if(!b)return;d.attr('data-t',Date.now()).addClass('bot-msg').appendTo(b);b.scrollTop=b.scrollHeight};
const say=t=>{if(box())put($('<div class="server-msg-reconnect">').text(t))};
const sayH=h=>{if(box())put($('<div class="server-msg-reconnect">').html(h))};
const taken=ms=>{const l=$('#messagebuffer .bot-msg').last();return!!l.length&&Date.now()-(Number(l.attr('data-t'))||0)<ms};
const once=(ms,fn)=>setTimeout(()=>{if(!taken(ms))fn()},Math.floor(Math.random()*120));
const names=()=>$('#userlist .userlist_username').map(function(){return $(this).text().trim()}).get().filter(Boolean);
const tgt=(s,me,a)=>{const n=names();if(a){const h=n.filter(x=>x.toLowerCase()===a.toLowerCase())[0];return h||a}const p=n.filter(y=>y.toLowerCase()!==String(me).toLowerCase());return p.length?pick(p,s):'everypony'};

const CHARS={twilight:'twilight sparkle',pinkie:'pinkie pie',fluttershy:'fluttershy',rarity:'rarity',applejack:'applejack',rainbow:'rainbow dash',spike:'spike',luna:'princess luna',celestia:'princess celestia',cadance:'princess cadance',chrysalis:'queen chrysalis',trixie:'trixie',sunset:'sunset shimmer',starlight:'starlight glimmer',maud:'maud pie',derpy:'derpy hooves',vinyl:'vinyl scratch',octavia:'octavia melody',zecora:'zecora',cheerilee:'cheerilee',bigmac:'big macintosh',scootaloo:'scootaloo',sweetiebelle:'sweetie belle',applebloom:'apple bloom',lyra:'lyra heartstrings',bonbon:'bon bon',berry:'berry punch',rosaluck:'rose luck',braeburn:'braeburn',soarin:'soarin',spitfire:'spitfire',shining:'shining armor',discord:'discord',flurry:'flurry heart',cozy:'cozy glow',sonata:'sonata dusk',aria:'aria blaze',adagio:'adagio dazzle',wallflower:'wallflower blush',juniper:'juniper montage',coco:'coco pommel',cloudchaser:'cloudchaser',flitter:'flitter',gilda:'gilda',gabby:'gabby',ember:'ember',smolder:'smolder',yona:'yona',ocellus:'ocellus',silverstream:'silverstream',gallus:'gallus',sandbar:'sandbar',thorax:'thorax',stygian:'stygian',sunburst:'sunburst',moonie:'moondancer',cherry:'cherry jubilee',saffron:'saffron masala',lightning:'lightning dust',sombra:'king sombra',nightmare:'nightmare moon',daybreaker:'daybreaker',treehugger:'tree hugger',babs:'babs seed'};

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
spank:["%u spanks %t.","%u spanks %t, and %t will feel that tomorrow.","%t gets spanked by %u. Loudly."],
grope:["%u has a feel of %t.","%u gropes %t without ceremony.","%t is groped by %u and pretends not to notice."],
bite:["%u bites %t.","%u nips %t's neck.","%t is bitten by %u and makes a noise."],
tease:["%u teases %t until they complain.","%u drags one hoof down %t's side, slowly.","%t is teased by %u. Unfair."],
quiver:["%u's legs are shaking.","%u trembles and holds on.","%u quivers, then gives up."],
whimper:["%u whimpers.","%u makes a small, embarrassing noise.","%u whines and hides their face."],
wingboner:["%u's wings snap open. No warning.","%u's wings are up and there's no hiding it.","%u's wings flare out. Caught."],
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
prance:["%u prances.","%u prances in front of %t.","%t gets pranced around by %u."],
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
riddle:["%u poses a riddle. %t solves it in four seconds.","%u's riddle is unsolvable.","%u asks a riddle and answers it themselves."],
fact:["%u shares a pony fact nobody asked for.","%u knows a thing about hooves.","%u recites a fact, incorrectly."],
story:["%u starts a story. It goes on.","%u tells a tall tale about %t.","%u's story has three false endings."]
};

const FORT=`The crystal ball swirls: a pink pony arrives with cake before the week is out. Your cutie mark is closer than you think. Keep going. Beware the pony who offers a cupcake with no sprinkles. The library holds the answer. It usually does. Someone in this room has thought about you with the lights off. It isn't who you're hoping. You will find a bit on the ground. Tails up. It still counts. A long nap is in your future, and it is well earned. The mare you're waiting on is waiting on you. Say something. Rain is coming. Bring the good umbrella, not the one with the hole. Three days from now a small kindness will fix your whole week. The ball is foggy. So are you. Take the afternoon off. A door you knocked on years ago is about to open on its own. You will finish tonight and then immediately open the search bar again. A dry spell ends this week. Loudly. The next pony who winks at you, you will not be normal about it. Do not lend your saddlebags out again. You know how that ends.`.split('\n');

const WYR=`have Rainbow Dash's ego, or Fluttershy's anxiety? live in the Everfree Forest, or the middle of Ponyville? be stuck as a filly for a week, or an old mare for a month? have a cutie mark you hate, or none at all? date a changeling who loves you, or a pony who's just using you? have Pinkie plan your birthday, or Applejack cater it? be banished to the moon for a year, or turned to stone for a week? let Rarity dress you, or let Zecora brew for you? have wings you can't control, or a horn that sparks when you're turned on? get a lap dance from a griffon, or a hoof massage from a pony? be caught in a storm with Rainbow Dash, or snowed in with Fluttershy? have a tail you can't stop wagging, or ears that swivel at every noise? talk to animals, or fix anything with your hooves? be in heat in public, or slick in front of a friend? kiss Trixie's ego or Starlight's guilt? spend a night with a changeling or a week with a griffon? have Big Mac's patience or Pinkie's stamina?`.split('\n');

const TRU=`What's the last thing that got you off, pony or not? Have you ever gotten off to a pony? Which one, and what were they doing? What's the filthiest thing in your saved folder right now? Describe your last orgasm in one sentence, out loud. Which pony would you let top you, no questions asked? What tag do you always search and never admit to? How many private browsing tabs have you got open right now? What's the most embarrassing noise you've made in bed? Have you ever finished to something vanilla and felt cheated? Which pony's voice do you want in your ear, and saying what? What's a kink you've never told anypony in this room? Have you ever gone at it with pony art open on the second monitor? How long is your longest dry spell, and what finally broke it? Which pony would be the worst in bed? Be honest. Where's the strangest place you've ever gotten off? Your favourite pony is in your room for one night. What's the first thing you do? How old were you when you first got off to pony art, and what was it? Which pony do you think has the filthiest mind? Justify it. Describe the last time you got off in three words. What's your go-to when you're alone and lazy? Have you ever made a sound you didn't mean to? What was it? Which pony's voice gets you there fastest? Name the pony you'd want whispering in your ear while somepony else works. Has a pony ever made you finish faster than you wanted to admit? Who? What's the strangest thing that's ever turned you on? Describe your ideal night with a pony in one filthy run-on sentence. Which pony's tail would you pull, and how hard? Have you ever gotten off in a shared house? Did they know? Name a pony you'd let walk in on you mid-anything. What's the filthiest thing you own? Ever sent something you shouldn't have? To who? Which pony would you let hold you down, and what would she say? What's a thing you thought was weird and now isn't? Describe your favourite pony's taste. Commit. Have you ever been caught? Full story.`.split('\n');

const DARE=`Describe your last orgasm in exactly six words. Pick a pony and describe what you'd do to her for 30 seconds, no stopping. Type your filthiest search tag with no shame. Rate the last pony you got off to out of ten and justify it. Say your favourite pony's name in your best bedroom voice, then describe how it went. Give a five-sentence filthy pitch for your favourite clopfic. Describe your ideal pony in bed in three tags. Just three. Change your name to a pony plus a body part for the rest of the night. Write one sentence of pony smut, right now, no editing. Name a pony and a position. Nothing else. Describe how your favourite pony tastes. Commit to it. Post the last line of smut you read, verbatim. Explain winking to a stranger in one filthy sentence. Name the pony you'd least want explaining your browsing history. Describe the morning after with your favourite pony, in detail. Pick the pony you'd want to be stuck in a storm with, and say why in one breath. Say a pony's name like you mean it, out loud, then type it. Pick a pony and a piece of tack. Describe the scene in three lines. Describe how you'd wake your favourite pony up. Detail matters. Give your favourite pony a filthy nickname. Use it for the rest of the night. Name the pony you'd let hold you down, and what she'd say first. Describe a storm, a barn, and a pony. One sentence, filthy. Which pony would you let walk in on you? Describe the look. Pick two ponies. Describe the argument they'd have before getting on with it. Describe your favourite pony's morning voice and what she's saying. Name a pony and the noise she makes. One line. Describe the walk home after. Filthy. Pick a pony, a blanket, and a problem. Go. Describe your favourite pony's come-face in four words. Name the pony you'd want waiting in your room. Nothing else. Describe a first kiss with your favourite pony in one sentence. Name two ponies and say which tops. Justify in one line. Describe being teased for an hour in three sentences.`.split('\n');

const BAP=`a rolled-up newspaper a pillow a wooden spoon a riding crop a wet towel a broom a book a bare hoof`.split('\n');
const SNOG=`soft and slow all teeth messy brief and shocking far too long with a hoof on the cheek`.split('\n');
const ANS=`Eeyup. Eenope. Ask again later. Definitely. Doubtful. Absolutely not. Yes, but you'll regret it. The stars say no. The stars say yes. Nope. Nope nope. Almost certainly. Give it a week.`.split('\n');
const SHIP=`would last three minutes and lie about it one of them is topping, you can guess which married within the year, miserable within two they have already discussed it pure filth, no notes loud enough to get complaints somepony is catching feelings three minutes, two of them apologising they'd be sweet about it and that's somehow worse one night, then never spoken of again bickering the entire way through would need a safe word by minute four one of them is in love and hasn't said doomed. beautifully doomed. they'd be good at it and unbearable about it`.split('\n');
const RATE=`absolutely nothing a solid six, no notes unreasonably good fine, if you like that top tier, honestly mid. deeply mid. better than it has any right to be ten. no further questions criminally underrated a mess, but a lovable one`.split('\n');
const TRIV=[['What is the name of Twilight Sparkle\'s dragon assistant?','Spike'],['Which pony runs Sweet Apple Acres?','Applejack'],['What does Pinkie Pie work at?','Sugarcube Corner'],['Which pony is the Element of Kindness?','Fluttershy'],['What is Rainbow Dash\'s lifelong goal?','The Wonderbolts'],['Which town do the Mane Six live in?','Ponyville'],['What is the name of Rarity\'s shop?','Carousel Boutique'],['Which princess raises the moon?','Princess Luna'],['What is Fluttershy\'s pet rabbit called?','Angel'],['Which pony is the Element of Magic?','Twilight Sparkle']];
const TAROT=`The Sun — warmth, and something you did not earn. The Moon — a thing half hidden, and you already know what. The Tower — the plan falls over. Good. The Star — small hope, worth keeping. The Wheel — it turns whether or not you're ready. The Hermit — stay in tonight. The Lovers — pick one. The Fool — go on then. Death — something ends and the room is bigger. Judgement — say it out loud.`.split('\n');
const HAIKU=[['Hooves on a cold floor','the kettle starts to whisper','nobody is up'],['Two wings in the dark','folding and unfolding','she cannot settle'],['Rain on the barn roof','a very small pony snores','the hay is warm'],['Cake in the morning','frosting on the doorknob too','this is normal now']];

const F=56027,q1=t=>t.charAt(0)==='-'?'-"' + t.slice(1)+'"':'\"'+t+'\"',lk=q=>'https://derpibooru.org/search?q='+encodeURIComponent(q)+'&filter_id='+F;
const banFor=t=>{const b=[];if(!t.some(x=>/^scat$/i.test(x)))b.push('-scat');if(!t.some(x=>/^fart/i.test(x)))b.push('-fart');return b.join(',')};
const seen=[];
const pi=(j,s)=>{const a=(j&&j.images)||[];if(a.length<3)return null;let k=pk(s+'#i',a.length);for(let n=1;n<10&&seen.indexOf(a[k].id)>-1;n++)k=pk(s+'#i'+n,a.length);seen.push(a[k].id);if(seen.length>40)seen.shift();return a[k]};
const dsp=(q,s)=>{const u='https://derpibooru.org/api/v1/json/search/images?per_page=50&sf=id&q='+encodeURIComponent(q),g=p=>fetch(u+'&page='+p).then(r=>r.ok?r.json():null);return g(1).then(j=>{if(!j||!j.total)return null;const n=Math.min(20,Math.ceil(j.total/50));if(n<2)return pi(j,s);const p=pk(s,n)+1;return p===1?pi(j,s):g(p).then(k=>pi(k||j,s))})};
const run=(qs,s,i)=>{i=i||0;return dsp(qs[i],s).then(h=>(h||i+1>=qs.length)?h:run(qs,s,i+1))};
const MEDIA=h=>{const r=h.representations||{},st=[r.large,r.medium,r.full,r.small].filter(Boolean),v=/^(webm|mp4)$/i.test(h.format||'')||/\.(webm|mp4)(\?|$)/i.test(h.view_url||'');if(v){const s=[r.full,r.large,h.view_url].filter(Boolean)[0];return s?{v:'<video class="dimg" src="'+s+'" controls autoplay loop playsinline preload="metadata" oncanplay="this.volume=.25;this.play().catch(function(){this.muted=true;this.play()}.bind(this))" onclick="this.muted=!this.muted"></video>'}:null}if(!st.length)return null;return{i:'<img class="dimg" src="'+st[0]+'" referrerpolicy="no-referrer" loading="lazy" alt="" onerror="var c=this.dataset.c.split(\'|\'),i=+this.dataset.i;if(i+1<c.length){this.dataset.i=i+1;this.src=c[i+1]}else{this.style.display=\'none\'}" data-c="'+st.join('|')+'" data-i="0">'}};

let ld2=0;
const doPull=(tags,s,extra)=>{
if(Date.now()-ld2<2500)return;ld2=Date.now();
const grp=(tags+','+(extra||'')).split(',').map(g=>g.trim()).filter(Boolean);
if(!grp.some(g=>/rating:|^safe$/i.test(g)))grp.unshift('safe');
const ban=banFor(grp),lab=grp.join(', '),ex=grp.map(q1).join(','),lo=grp.flatMap(g=>g.split(' ').filter(Boolean)).map(q1).join(',');
const qb=t=>t?(t+','+ban):ban,qs=lo!==ex?[qb(ex),qb(lo)]:[qb(ex)];
run(qs,s).then(h=>{
if(!h)return say('Derpibooru ['+lab+']: nothing. Try '+lk(ex));
const pg='https://derpibooru.org/images/'+h.id,m=MEDIA(h);
if(!m)return say('Derpibooru ['+lab+']: '+pg);
const tg=h.tags||'',rat=/explicit/i.test(tg)?'explicit':/questionable/i.test(tg)?'questionable':'';
const inner='<a href="'+pg+'" target="_blank" rel="noopener noreferrer">'+(m.i||m.v)+'</a>';
sayH('Derpibooru ['+lab+']: '+(rat?'<details class="sp"><summary>'+rat+' — click to reveal</summary>'+inner+'</details>':inner));
}).catch(()=>say('Derpibooru ['+lab+']: '+lk(ex)))};

const B=()=>{try{return parseInt(localStorage.getItem('pp-bits')||'0',10)||0}catch(e){return 0}};
const setB=n=>{try{localStorage.setItem('pp-bits',Math.max(0,n|0))}catch(e){}};
const seenU={};
const QUOTES=(()=>{try{return JSON.parse(localStorage.getItem('pp-quotes')||'[]')}catch(e){return[]}})();
const saveQ=()=>{try{localStorage.setItem('pp-quotes',JSON.stringify(QUOTES.slice(-200)))}catch(e){}};
const burst=(n,m)=>{for(let i=0;i<n;i++)setTimeout(()=>pt2('spark','✦',{left:Math.random()*100+'vw',top:m?Math.random()*70+10+'vh':-20,color:'hsl('+Math.floor(Math.random()*360)+',95%,70%)'}),i*12)};
let race=null;

const CMD={};
const HELP='Core: !help !cmds !pone !lewd !derpibooru | Games: !roll !dice !coin !pick !8ball !rate !compat !slots !gamble !bits !daily !trivia !derby !bet | Social: !ship !spin !boop !bap !whack !hug !truth !dare !wyr !quote !addquote !seen | Fortune: !fortune !tarot !haiku | Fx: !party | Admin: ⚙ effects';

CMD.help=s=>say(HELP);
CMD.commands=s=>CMD.help(s);
CMD.cmds=s=>{const l=Object.keys(CMD).sort().map(k=>'!'+k);for(let i=0;i<l.length;i+=9)setTimeout(()=>say(l.slice(i,i+9).join(' ')),(i/9)*300)};

CMD.pone=(s,u,a)=>doPull(a||'safe,pony',s);
CMD.lewd=(s,u,a)=>doPull(a||'pony',s,'explicit');
CMD.r34=(s,u,a)=>CMD.lewd(s,u,a);
CMD.derpibooru=(s,u,a)=>doPull(a||'*',s);

Object.keys(TXT).forEach(k=>{
CMD[k]=(s,u,a)=>{
const line=pick(TXT[k],s);
say(line.replace(/%u/g,u).replace(/%t/g,line.indexOf('%t')>-1?tgt(s,u,a):''));
};
});

CMD.whack=(s,u,a)=>say(u+' whacks '+tgt(s,u,a)+' with a rolled-up newspaper.');
CMD.bap=(s,u,a)=>say(u+' baps '+tgt(s,u,a)+' with '+pick(BAP,s)+'!');
CMD.snog=(s,u,a)=>say(u+' snogs '+tgt(s,u,a)+'. It is '+pick(SNOG,s)+'.');
CMD.boop=(s,u,a)=>say(u+' boops '+tgt(s,u,a)+' right on the nose.');
CMD['8ball']=(s,u,a)=>say(u+' asks: '+a+' — '+pick(ANS,s));
CMD.rate=(s,u,a)=>say((a||'That')+' is '+pick(RATE,s)+'.');
CMD.compat=(s,u,a)=>{const b=tgt(s,u,a),n=(pk(u+b,s)%41)+60;say(u+' + '+b+': '+n+'% compatible. '+(n>90?'Disgusting.':n>75?'There is something there.':'One of you is trying too hard.'))};
CMD.pick=(s,u,a)=>{const o=(a||'').split(/\s+or\s+|,|\//).map(x=>x.trim()).filter(Boolean);say(o.length?u+' picks: '+pick(o,s):u+', pick what?')};
CMD.roll=(s,u,a)=>{const n=Math.min(1e6,Math.max(2,parseInt(a,10)||100));say(u+' rolled '+(pk(s,n)+1)+' out of '+n)};
CMD.dice=(s,u,a)=>{const n=Math.min(100,Math.max(2,parseInt(a,10)||6));say(u+' rolls '+n+'d6: '+Array.from({length:n},()=>pk(s+Math.random(),6)+1).join(' '))};
CMD.coin=s=>say('Flipping... '+(pk(s,2)?'Heads.':'Tails.'));
CMD.pony=s=>sayH('<img class="dimg" src="'+pick(['https://derpicdn.net/img/view/2023/2/5/3040065.gif','https://derpicdn.net/img/view/2018/7/21/1786032.gif'],s)+'" alt="" loading="lazy">');
CMD.party=()=>{for(let i=0;i<150;i++)setTimeout(()=>pt2('flake','■',{left:Math.random()*100+'vw',fontSize:8+Math.random()*10,color:'hsl('+Math.floor(Math.random()*360)+',90%,65%)',animationDuration:2.5+Math.random()*2+'s'}),i*15)};
CMD.cannon=()=>burst(90,1);
CMD.confetti=()=>burst(120,1);
CMD.rainbow=(s,u,a)=>{if(!a)return say('Rainbow what?');sayH(a.split('').map((c,i)=>'<span style="color:hsl('+(i*24)+',95%,65%)">'+(c===' '?' ':$('<i>').text(c).html())+'</span>').join(''))};
CMD.owo=(s,u,a)=>a&&say(a.replace(/[rl]/g,'w').replace(/[RL]/g,'W')+' owo');
CMD.big=(s,u,a)=>a&&say(a.toUpperCase());
CMD.small=(s,u,a)=>a&&say(a.toLowerCase());
CMD.bits=s=>say(s+' has '+B()+' bits.');
CMD.daily=s=>{const d=new Date().toDateString();try{if(localStorage.getItem('pp-daily')===d)return say('Already claimed today.')}catch(e){};try{localStorage.setItem('pp-daily',d)}catch(e){};setB(B()+100);say('+100 bits. You have '+B()+'.')};
CMD.gamble=(s,u,a)=>{const n=Math.min(B(),Math.max(1,parseInt(a,10)||10));if(!n)return say('No bits to gamble.');if(pk(s,2)){setB(B()+n);say('Won '+n+'. You have '+B()+'.')}else{setB(B()-n);say('Lost '+n+'. You have '+B()+'.')}};
CMD.slots=s=>{if(B()<10)return say('Slots cost 10 bits.');setB(B()-10);const r=['🍎','🎵','🦋','💎','🌈','☁️'];const g=Array.from({length:3},()=>pick(r,s));if(g[0]===g[1]&&g[1]===g[2]){setB(B()+90);say(g.join(' | ')+' — triple! +90')}else if(g[0]===g[1]||g[1]===g[2]){setB(B()+15);say(g.join(' | ')+' — pair. +15')}else say(g.join(' | ')+' — nothing.')};
CMD.derby=s=>{
if(race)return say('A race is already running. !bet <pony> <bits>');
const f=['Applejack','Rainbow Dash','Pinkie Pie','Twilight','Fluttershy','Rarity','Big Mac','Derpy'];
const odds=f.map(x=>({x,o:(Math.round((1.5+Math.random()*4)*10)/10)}));
race={odds,bets:{}};
say('They\'re lining up! 20s to bet — '+odds.map(o=>o.x+' '+o.o+'x').join(', '));
setTimeout(()=>{
if(!race)return;
const pool=[];odds.forEach(o=>{for(let i=0;i<12/o.o;i++)pool.push(o.x)});
const w=pool[Math.floor(Math.random()*pool.length)];
say('And they\'re off... '+w+' takes it!');
Object.keys(race.bets).forEach(u=>{
const b=race.bets[u],o=odds.filter(q=>q.x===b.p)[0];
if(b.p===w){setB(B()+b.n*o.o);say(u+' wins '+(b.n*o.o)+' bits at '+o.o+'x.')}else say(u+' loses '+b.n+'.');
});
race=null;
},20000)};
CMD.bet=(s,u,a)=>{
if(!race)return say('No race running.');
const m=(a||'').match(/^(.+?)\s+(\d+)$/);if(!m)return say('!bet <pony> <bits>');
const p=race.odds.filter(o=>o.x.toLowerCase().startsWith(m[1].toLowerCase()))[0];
if(!p)return say('Not in this race.');
const n=Math.min(B(),parseInt(m[2],10)||0);
if(!n)return say('Not enough bits.');
if(race.bets[u])return say('Already bet.');
setB(B()-n);race.bets[u]={p:p.x,n};
say(u+' puts '+n+' on '+p.x+' at '+p.o+'x.')};
CMD.fortune=s=>{say('The crystal ball swirls... '+pick(FORT,s));for(let i=0;i<10;i++)setTimeout(()=>pt2('spark','✦',{left:Math.random()*40+30+'vw',top:Math.random()*30+35+'vh',color:'hsl(280,90%,80%)'}),i*45)};
CMD.crystalball=s=>CMD.fortune(s);
CMD.tarot=s=>say('🃏 '+pick(TAROT,s));
CMD.haiku=s=>{const h=pick(HAIKU,s);say(h[0]+' / '+h[1]+' / '+h[2])};
CMD.trivia=s=>{const q=pick(TRIV,s);say('Pony trivia: '+q[0]);setTimeout(()=>say('Answer: '+q[1]),22000)};
CMD.wyr=s=>say('Would you rather '+pick(WYR,s));
CMD.truth=(s,u)=>say(u+': '+pick(TRU,s));
CMD.dare=(s,u)=>say(u+': '+pick(DARE,s));
CMD.ship=(s,u,a)=>{const n=names();let b=a&&n.filter(x=>x.toLowerCase()===a.toLowerCase())[0];if(!b){const p=n.filter(y=>y.toLowerCase()!==u.toLowerCase());b=p.length?pick(p,s):'the nearest hay bale'}say(u+' + '+b+': '+pick(SHIP,s)+'.')};
CMD.spin=s=>{const n=names();say('The bottle spins... and stops on '+(n.length?pick(n,s):'everypony in chat')+'!')};
CMD.quote=s=>{if(!QUOTES.length)return say('No quotes yet. !addquote <text>');say('"'+pick(QUOTES,s)+'"')};
CMD.addquote=(s,u,a)=>{if(!a)return say('Add what?');QUOTES.push(a);saveQ();say('Saved. ('+QUOTES.length+')')};
CMD.seen=(s,u,a)=>{if(!a)return say('Seen who?');const k=Object.keys(seenU).filter(x=>x.toLowerCase()===a.toLowerCase())[0];say(k?k+' was last seen '+Math.round((Date.now()-seenU[k])/60000)+' min ago.':'Not since I loaded.')};
CMD.uptime=s=>say('Up '+Math.round((Date.now()-ld)/60000)+' min.');
CMD.timer=(s,u,a)=>{const n=Math.min(3600,Math.max(1,parseInt(a,10)||30));say('Timer: '+n+'s.');setTimeout(()=>say(u+', your timer is up.'),n*1000)};
CMD.reload=()=>location.reload();
CMD.source=()=>say('chat.js v12 — hosted on jsDelivr.');

/* hook the admin module installs into the chat handler */
let applyRemote=null;

on('chatMsg',d=>{
let raw;try{raw=$('<div>').html(d.msg).text().trim()}catch(e){return}
if(d.username)seenU[d.username]=Date.now();
if(Date.now()-ld<5000)return;
if(applyRemote&&raw.indexOf('⚙fx ')==0){applyRemote(raw);return}
const low=raw.toLowerCase(),cm=low.split(' ')[0],s=(d.time||'')+(d.username||'')+low;
if(cm[0]!=='!')return;
const f=CMD[cm.slice(1)];
if(f)once(900,()=>f(s,d.username||'somepony',raw.slice(cm.length+1).trim()));
});

/* ---- dock the bar: panel if possible, fixed fallback if not ---- */
const dock=()=>{
try{
const l=document.getElementById('leftcontrols');
const emo=document.getElementById('emotelistbtn');
if(l&&emo&&emo.parentNode===l){
if(bar[0].parentNode!==l||bar[0].previousElementSibling!==emo)l.insertBefore(bar[0],emo.nextSibling);
sset(bar[0],'position','static');
sset(bar[0],'width','100%');
sset(bar[0],'margin','4px 0');
sset(bar[0],'left','auto');sset(bar[0],'right','auto');sset(bar[0],'bottom','auto');sset(bar[0],'z-index','auto');
}else{
if(bar[0].parentNode!==document.body)document.body.appendChild(bar[0]);
sset(bar[0],'position','fixed');
sset(bar[0],'left','10px');sset(bar[0],'bottom','140px');
sset(bar[0],'width','auto');sset(bar[0],'z-index','2147483000');
}
}catch(e){}
};
dock();setInterval(dock,600);

/* ---- corner pony ---- */
try{
const gPos=()=>{try{return JSON.parse(localStorage.getItem('pp-pos')||'null')}catch(e){return null}};
const sPos=p=>{try{localStorage.setItem('pp-pos',JSON.stringify(p))}catch(e){}};

const wrap=$('<div id="pp-corner-wrap">').appendTo('body');
sset(wrap[0],'position','fixed');
sset(wrap[0],'left','10px');
sset(wrap[0],'bottom','10px');
sset(wrap[0],'width','120px');
sset(wrap[0],'height','120px');
sset(wrap[0],'z-index','9001');
sset(wrap[0],'cursor','grab');
sset(wrap[0],'touch-action','none');
sset(wrap[0],'user-select','none');
sset(wrap[0],'filter','drop-shadow(0 0 8px rgba(255,120,220,.7))');

const im=$('<img id="pony-corner" alt="" draggable="false">').appendTo(wrap);
sset(im[0],'display','block');
sset(im[0],'width','100%');
sset(im[0],'height','100%');
sset(im[0],'object-fit','contain');
sset(im[0],'pointer-events','none');
sset(im[0],'max-width','none');
sset(im[0],'margin','0');

const dims=()=>({w:wrap[0].offsetWidth||120,h:wrap[0].offsetHeight||120});
const clamp=(x,y,w,h)=>({x:Math.min(Math.max(0,x),Math.max(0,innerWidth-w)),y:Math.min(Math.max(0,y),Math.max(0,innerHeight-h))});
const moveTo=(x,y)=>wrap.css({left:x+'px',top:y+'px',bottom:'auto',right:'auto'});
const home=()=>{moveTo(10,innerHeight-(wrap[0].offsetHeight||120)-10);sPos(null)};

let cur=null,ui=0,skips=0;
const load=()=>{if(cur!=null)im.attr('src',CORNER[cur].urls[ui])};
const setPony=n=>{
const i=CORNER.findIndex(x=>x.n===n);
cur=i>-1?i:0;ui=0;skips=0;
sel[0].value=CORNER[cur].n;
try{localStorage.setItem('pp-corner',CORNER[cur].n)}catch(e){}
load();
};
im.on('error',()=>{
if(cur==null)return;
if(ui+1<CORNER[cur].urls.length){ui++;load()}
else if(skips++<CORNER.length){cur=(cur+1)%CORNER.length;ui=0;sel[0].value=CORNER[cur].n;load()}
});

const sel=$('<select id="pony-pick" title="Corner pony">');
CORNER.forEach(x=>$('<option>').val(x.n).text(x.n).appendTo(sel));
bar.append(sel);
sel.on('change',function(){setPony(this.value)});

const p0=gPos();
if(p0&&typeof p0.x==='number')moveTo(p0.x,p0.y);else home();
setPony(localStorage.getItem('pp-corner')||CORNER[0].n);

let drag=null;
wrap[0].addEventListener('pointerdown',e=>{
if(e.button)return;
const d=dims(),r=wrap[0].getBoundingClientRect();
drag={dx:e.clientX-r.left,dy:e.clientY-r.top,w:d.w,h:d.h};
wrap.addClass('dragging');sset(wrap[0],'cursor','grabbing');
try{wrap[0].setPointerCapture(e.pointerId)}catch(x){}
});
wrap[0].addEventListener('pointermove',e=>{
if(!drag)return;
const p=clamp(e.clientX-drag.dx,e.clientY-drag.dy,drag.w,drag.h);
moveTo(p.x,p.y);
});
const stop=()=>{
if(!drag)return;
const r=wrap[0].getBoundingClientRect();
sPos({x:Math.round(r.left),y:Math.round(r.top)});
drag=null;wrap.removeClass('dragging');sset(wrap[0],'cursor','grab');
};
wrap[0].addEventListener('pointerup',stop);
wrap[0].addEventListener('pointercancel',stop);
wrap[0].addEventListener('dblclick',home);
$(window).on('resize',()=>{if(!drag){const r=wrap[0].getBoundingClientRect();const p=clamp(r.left,r.top,r.width,r.height);moveTo(p.x,p.y)}});
}catch(e){try{console.warn('pp pony',e)}catch(x){}}

/* ---- admin: broadcast effects rack ---- */
try{
const amAdmin=()=>{
if(localStorage.getItem('pp-force-admin')==='1')return true;
if(window.CLIENT&&typeof CLIENT.rank==='number')return CLIENT.rank>=2;
return $('#userlist .userlist_op').length>0;
};

const MARK='⚙fx ';
const FXK='pp-fx';
const DEF={sat:1,hue:0,bri:1,inv:0,gray:0,sep:0,blur:0,flip:0,flipY:0,spin:0,wob:0,rainbow:0,scan:0};
const KEY={sat:'s',hue:'h',bri:'b',inv:'i',gray:'g',sep:'e',blur:'u',flip:'x',flipY:'y',spin:'p',wob:'w',rainbow:'r',scan:'c'};
let fx=Object.assign({},DEF);
try{Object.assign(fx,JSON.parse(localStorage.getItem(FXK)||'{}'))}catch(e){}

const fxWrap=$('<div id="pp-fx">');
const adminBtn=$('<button class="btn btn-sm btn-default" id="pp-admin" type="button" title="Admin effects">⚙</button>');
adminBtn.on('click',()=>fxWrap.css('display',fxWrap.css('display')==='none'?'flex':'none'));
bar.append(adminBtn,fxWrap);

const enc=()=>Object.keys(KEY).filter(k=>fx[k]!==DEF[k]).map(k=>KEY[k]+'='+fx[k]).join(' ');
const dec=t=>{const o=Object.assign({},DEF);
t.split(/\s+/).forEach(p=>{
const i=p.indexOf('=');if(i<1)return;
const k=Object.keys(KEY).filter(x=>KEY[x]===p.slice(0,i))[0];
if(k)o[k]=Number(p.slice(i+1))||0;
});
return o;
};

const paint=()=>{
const r=document.documentElement,b=document.body;
const f=[];
if(fx.sat!==1)f.push('saturate('+fx.sat+')');
if(fx.hue)f.push('hue-rotate('+fx.hue+'deg)');
if(fx.bri!==1)f.push('brightness('+fx.bri+')');
if(fx.inv)f.push('invert(1)');
if(fx.blur)f.push('blur('+fx.blur+'px)');
if(fx.gray)f.push('grayscale(1)');
if(fx.sep)f.push('sepia(1)');
r.style.filter=f.join(' ')||'';
const t=[];
if(fx.flip)t.push('scaleX(-1)');
if(fx.flipY)t.push('scaleY(-1)');
b.style.transform=t.join(' ')||'';
r.classList.toggle('fx-spin',!!fx.spin);
b.classList.toggle('fx-wobble',!!fx.wob);
b.classList.toggle('fx-rainbow',!!fx.rainbow);
b.classList.toggle('fx-scan',!!fx.scan);
try{localStorage.setItem(FXK,JSON.stringify(fx))}catch(e){}
const i=$('#pp-sat');if(i.length&&+i.val()!==fx.sat)i.val(fx.sat);
$('#pp-sat-lb').text('×'+fx.sat.toFixed(1));
fxWrap.find('[data-k]').each(function(){$(this).toggleClass('on',!!fx[$(this).attr('data-k')])});
};

let sendT=null;
const push=()=>{
if(!amAdmin()||!window.socket)return;
clearTimeout(sendT);
sendT=setTimeout(()=>{try{socket.emit('chatMsg',{msg:MARK+enc()})}catch(e){}},420);
};

const applyFx=local=>{paint();if(local)push()};

applyRemote=raw=>{
fx=dec(raw.slice(MARK.length));
paint();
setTimeout(()=>{
$('#messagebuffer').children().filter(function(){return $(this).text().trim()===raw}).last().remove();
},90);
};

const mk=(label,title,fn,key)=>{
const b=$('<button class="btn btn-sm btn-default" type="button">').attr('title',title).text(label);
if(key)b.attr('data-k',key);
b.on('click',fn);
fxWrap.append(b);
return b;
};
const tog=(label,title,key,val)=>mk(label,title,()=>{fx[key]=fx[key]?0:(val||1);applyFx(1)},key);
const step=(label,title,key,d,min,max)=>mk(label,title,()=>{fx[key]=Math.min(max,Math.max(min,+(fx[key]+d).toFixed(2)));applyFx(1)});

const satRow=$('<div id="pp-sat-row">').appendTo(fxWrap);
satRow.append($('<span>').text('Sat').css({font:'700 11px sans-serif',color:'#ffb3e6'}));
satRow.append($('<input id="pp-sat" type="number" min="1" max="40" step="0.5" value="1">').on('input change',function(){
fx.sat=Math.max(1,Math.min(40,Number(this.value)||1));applyFx(1);
}));
satRow.append($('<span id="pp-sat-lb">').text('×1.0'));
satRow.append($('<button class="btn btn-sm btn-default" type="button" title="Re-send current effects">📣</button>').on('click',()=>{
clearTimeout(sendT);push();
}));
satRow.append($('<button class="btn btn-sm btn-default" type="button" title="Reset everything">↺ reset all</button>').on('click',()=>{
fx=Object.assign({},DEF);applyFx(1);try{localStorage.removeItem(FXK)}catch(e){}
}));

mk('🔥','Deep fry',()=>{fx.sat=Math.min(40,Math.max(4,fx.sat*2));fx.hue+=15;applyFx(1)});
step('◀','Hue back','hue',-30,-360,360);
step('▶','Hue forward','hue',30,-360,360);
step('☀−','Darker','bri',-.15,.2,3);
step('☀+','Brighter','bri',.15,.2,3);
tog('◐','Invert','inv');
tog('◻','Grayscale','gray');
tog('🟤','Sepia','sep');
tog('🌫','Blur','blur',3);
tog('⇄','Flip horizontally','flip');
tog('⇅','Flip vertically','flipY');
tog('🌀','Slow spin','spin');
tog('🎐','Wobble','wob');
tog('🌈','Rainbow cycle','rainbow');
tog('📺','CRT scanlines','scan');

paint();
const gate=()=>adminBtn.css('display',amAdmin()?'':'none');
gate();setInterval(gate,4000);
}catch(e){try{console.warn('pp admin',e)}catch(x){}}

/* ---- emote button + queue times ---- */
try{
$('<button class="btn btn-sm btn-default" type="button" title="Emotes">☺</button>')
.on('click',()=>$('#emotelistbtn').trigger('click'))
.prependTo('#videocontrols');
}catch(e){}

const uq=e=>{let w=null;$('#queue .qe_start').remove();$('#queue .queue_entry').each(function(){const li=$(this),x=(li.data('media')||{}).seconds||0;if(li.hasClass('queue_active'))w=x?Math.max(0,x-e):null;else if(w!==null){const t2=new Date(Date.now()+w*1000).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});$('<span class="qe_start">').text('starts ~'+t2).appendTo(li);w=x?w+x:null}})};
setInterval(()=>{const n=$('#currenttitle').text().replace('Currently Playing: ','');if(n&&n!=='Nothing Playing')document.title=n;if(window.PLAYER&&PLAYER.getTime)PLAYER.getTime(t2=>uq(Number(t2)||0))},5000);
(()=>{try{if(sessionStorage.getItem('ch'))return;sessionStorage.setItem('ch','1')}catch(e){}
setTimeout(()=>{if(!taken(4000))say(HELP)},3000)})();
})();
})();

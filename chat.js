/* chat.js v1 */
(function boot(){
  if(!window.jQuery||!window.socket||!socket.on)return setTimeout(boot,100);
  if(!document.getElementById('messagebuffer')||!document.getElementById('leftcontrols')||!document.getElementById('videocontrols'))return setTimeout(boot,100);
  if(window.__pp)return; window.__pp=1;
(()=>{
if($('#snow-btn').length)return;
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
Octavia|Octavia/octavia_stand_right.gif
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
Snails|Snails/snails_stand_right.gif
Snips|Snips/snips_stand_right.gif
Sparkler|Sparkler/sparkler_stand_right.gif
Spike|Spike/spike_stand_right.gif
Spitfire|Spitfire/spitfire_stand_right.gif
Stella|Stella/stand_right.gif
Sunset Shimmer|Sunset Shimmer/stand_right.gif
Surprise|Surprise/stand_surprise_right.gif
Sweetie Belle|Sweetie Belle/stand_right.gif
Trixie|Trixie/stand_right.gif
Twilight Sparkle|Twilight Sparkle/stand_twilight_right.gif
Twinkleshine|Twinkleshine/twinkleshine_stand_right.gif
Uncle Orange|Uncle Orange/orange_stand_right.gif
Vinyl Scratch|Vinyl Scratch/stand_right.gif
Winona|Winona/winona_stand_right.gif
Zecora|Zecora/stand_zecora_right.gif`.split('\n').map(l=>{const i=l.indexOf('|');return{n:l.slice(0,i),g:P+encodeURIComponent(l.slice(i+1)).replace(/%2F/g,'/')}});

const bar=$('<div id="pp-bar">').appendTo('body');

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
wingboner:["%u's wings snap open. No warning.","%u's wings are up and there's no hiding it.","%u's wings flare out. Caught."],
blush:["%u goes red to the ears.","%u is blushing furiously.","%u hides their face."],
squee:["%u squee.","%u makes a sound only bats can hear.","%u squees and bounces."],
fluff:["%u fluffs %t's chest.","%u ruffles %t up.","%t gets fluffed by %u."],
bake:["Pinkie shoves a tray of cupcakes at %u.","%u bakes. The kitchen will not survive.","%u produces a cake from nowhere."],
cupcake:["%u gets a cupcake. Sprinkles included.","%u eats a cupcake in one bite.","%u is handed a cupcake by a passing pink blur."],
cider:["%u gets a mug of cider.","%u drinks cider until the world softens.","%u is on their third cider and feeling it."],
cook:["%u cooks. It's edible. Mostly.","%u makes a mess of the kitchen.","%u burns something and calls it caramelised."],
eat:["%u eats.","%u demolishes a plate of something.","%u eats like it's their job."],
brew:["Zecora hands %u a bottle. It's green.","%u brews something that smells like a mistake.","%u drinks a potion and their coat changes colour."],
tea:["%u puts the kettle on.","%u drinks tea and reads the leaves.","%u has tea. Everything is fine for four minutes."],
picnic:["%u lays out a blanket. Ants incoming.","%u sets up a picnic and immediately sits on a sandwich.","%u eats outdoors. It's nice until it isn't."],
nap:["%u flops down for a nap.","%u naps. Do not disturb.","%u is asleep in the sun like a cat."],
sleep:["%u is out cold.","%u sleeps with their mouth open.","%u has gone to bed and shut the door."],
wake:["%u wakes up. Reluctantly.","%u is dragged awake.","%u opens one eye and closes it again."],
stretch:["%u stretches, spine cracking.","%u stretches out long.","%u yawns and stretches and takes up the whole sofa."],
yawn:["%u yawns hugely.","%u yawns, jaw cracking.","%u yawns and sets off three others."],
sing:["%u sings. Off-key but committed.","%u belts out a number.","%u sings and the birds join in."],
dance:["%u dances. Badly.","%u does a little dance.","%u drags %t up to dance."],
prance:["%u prances. Show-off.","%u prances across the room.","%u does a smug little prance."],
gallop:["%u gallops off.","%u thunders past at a full gallop.","%u takes off at a gallop and nearly clips a doorframe."],
canter:["%u canters along, easy.","%u breaks into a canter.","%u canters in a lazy circle."],
trot:["%u trots off.","%u trots along, tail swishing.","%u goes off at a trot."],
fly:["%u takes off.","%u is airborne and showing off.","%u flaps up to the ceiling and stays there."],
teleport:["%u blinks out and reappears two feet to the left.","%u teleports and lands in the wrong room.","%u vanishes with a pop."],
zap:["%u zaps %t. Static and everything.","%u's horn sparks and %t gets it.","%t is zapped by %u. Hair standing up."],
freeze:["%u freezes %t solid.","%t is encased in ice by %u.","%u freezes the room and %t with it."],
mirror:["%u steps through and comes back with a duplicate.","%u looks in the pool and doesn't like what's there.","%u meets their reflection and argues with it."],
portal:["%u opens a portal and steps through.","%u falls through a portal and lands badly.","%u is somewhere they shouldn't be."],
moon:["%u banishes %t to the moon.","%t is sent to the moon by %u.","%u points at %t. Off to the moon."],
stone:["%u turns %t to stone.","%t is petrified by %u.","%u turns %t to stone and dusts their hooves."],
sun:["%u raises the sun. Somepony has to.","%u pulls the sun up and squints.","%u drags the day into being."],
stars:["%u hangs the stars.","%u strings lights across the sky.","%u paints constellations and names them badly."],
dream:["%u falls asleep and dreams of %t.","%u dreams. It's a strange one.","%u has a dream and wakes up confused."],
wish:["%u makes a wish.","%u wishes on a star. Nothing happens yet.","%u wishes for something and won't say what."],
curse:["%u curses %t.","%u puts a hex on %t.","%t is cursed by %u. Itchy ears for a week."],
bless:["%u blesses %t.","%u gives %t a blessing.","%t is blessed by %u. Lucky."],
hex:["%u hexes %t with something petty.","%u casts a small, annoying hex on %t.","%t gets hexed by %u."],
cutiemark:["%u's cutie mark is a half-eaten apple and a bent spoon.","%u's cutie mark appears: three coins and a moth.","%u gets a cutie mark. It's a door. Just a door."],
ponyname:["%u is now known as Bramble Tock.","%u's pony name is Saffron Wobble.","%u is henceforth Clover Brisk."],
bandname:["%u's band is called The Wet Blankets.","%u's band: Hoof & Safety.","%u's band: Three Legs and a Grudge."],
haiku:["Hooves on the cold floor / %u waits for something warm / the kettle won't boil","Rain on the window / %u has forgotten why / they came in here","Tail up, ears forward / %u pretends not to care / everybody knows"],
acronym:["%u: Actually Quite Reasonable.","%u: Barely Functioning, Frankly.","%u: Certified Horse."],
tarot:["%u draws The Tower. Reversed. Of course.","%u draws The Moon. Somepony is lying.","%u draws The Sun and relaxes."],
runes:["The runes say: mind the third step.","The runes say: yes, but later.","The runes are unhelpful and smell of iron."],
bones:["The bones land badly. Badly for %t.","The bones say a stranger brings good news.","The bones say: eat something."],
palm:["%u's life line is long and their patience line is not.","%u's palm says: stop doing that.","%u has a very interesting hoof."],
prophecy:["A prophecy: %u will be late for something that matters.","A prophecy: %t will say the wrong name.","A prophecy: it ends in rain."],
horoscope:["%u: today favours boldness. %u is not bold.","%u: a small betrayal by a close friend. Probably %t.","%u: the stars suggest a nap."],
weather:["Ponyville: sunny with a chance of scheduled chaos.","Ponyville: clear, until it isn't.","Ponyville: 60% chance of pegasus argument."],
forecast:["%u: cloudy, brightening later.","%u: storms in the afternoon, clearing by evening.","%u: unseasonably warm."],
element:["%u represents the Element of Bluntness.","%u represents the Element of Getting On With It.","%u represents the Element of Sighing."],
talent:["%u's talent is remembering where things are.","%u's talent is a very specific whistle.","%u's talent is leaving rooms quietly."],
destiny:["%u is destined for something small and important.","%u's destiny involves a boat.","%u's destiny is a paperwork error."],
marry:["%u marries %t. Somepony cried.","%u and %t are married. It was a short ceremony.","%u proposes to %t with a ring pop."],
adopt:["%u adopts %t.","%t is adopted by %u, paperwork pending.","%u signs the papers. %t is theirs now."],
divorce:["%u and %t are divorcing over a blanket.","%u and %t split the furniture.","%u and %t are done. %t keeps the good mug."],
steal:["%u steals %t's blanket.","%u lifts %t's last cider.","%t is robbed blind by %u."],
fight:["%u and %t fight. %u wins on points.","%u and %t scrap. Nobody wins.","%t swings at %u and misses. %u swings and doesn't."],
duel:["%u and %t duel at dawn. %u cheats.","%u challenges %t. %t accepts. It's over fast.","%u and %t duel. Both apologise afterwards."],
hunt:["%u hunts. Comes back with a stick.","%u tracks something for an hour and gives up.","%u catches dinner. Barely."],
fish:["%u fishes. Catches a boot.","%u pulls up a fish and is thrilled.","%u sits by the water and catches nothing."],
mine:["%u digs. Finds a gem and a lot of dirt.","%u strikes a vein of something shiny.","%u comes back covered in dust and grinning."],
confess:["%u confesses something small.","%u admits they've fancied %t for ages.","%u blurts it out and immediately regrets it."],
oath:["%u swears an oath. It's binding.","%u makes a promise and means it.","%u gives their word. That's that."],
danceoff:["%u challenges %t to a dance-off. %t wins.","%u and %t dance off. It's a draw and a mess.","%u wins the dance-off by default."],
stare:["%u stares at %t until %t cracks.","%u and %t lock eyes. Somepony blinks.","%u stares. Uncomfortable."],
race:["%u and %t race. %u trips.","%u challenges %t to a race and loses.","%t beats %u by a nose."],
argue:["%u and %t argue about the correct way to hang a towel.","%u starts it. %t finishes it.","%u and %t bicker until somepony else intervenes."],
sorry:["%u says sorry. %t accepts.","%u apologises badly.","%u mumbles an apology and shuffles."],
squeak:["%u squeaks.","%u lets out a tiny squeak.","%u squeaks and covers their mouth."],
whinny:["%u whinnies.","%u lets out a long whinny.","%u whinnies and startles %t."],
snort:["%u snorts.","%u snorts at %t.","%u gives a derisive snort."],
stamp:["%u stamps a hoof.","%u stamps and cracks the floorboard.","%u stamps impatiently."],
buck:["%u bucks.","%u kicks out with both back legs.","%t gets bucked by %u."],
rear:["%u rears up.","%u goes up on their back legs.","%u rears and nearly overbalances."],
shove:["%u shoves %t.","%u gives %t a shove.","%t is shoved aside by %u."],
lean:["%u leans into %t.","%u leans on %t and stays.","%t gets leaned on by %u."],
rest:["%u rests their head on %t.","%u rests. Finally.","%u puts their head down."],
sigh:["%u sighs.","%u sighs heavily at %t.","%u lets out a long, pointed sigh."],
grin:["%u grins.","%u grins at %t. Trouble.","%u gives a lopsided grin."],
smirk:["%u smirks.","%u smirks at %t.","%u smirks like they know something."],
pout:["%u pouts.","%u pouts at %t.","%u sticks out their bottom lip."],
sulk:["%u sulks in the corner.","%u sulks. Nobody asks why.","%u is sulking and wants it noticed."],
glare:["%u glares at %t.","%u shoots %t a look.","%t is glared at by %u."],
wink:["%u winks at %t.","%u winks. %t misses it.","%u gives %t a slow, deliberate wink."],
nod:["%u nods.","%u nods at %t.","%u nods slowly."],
shrug:["%u shrugs.","%u shrugs at %t.","%u shrugs. Useless."],
wave:["%u waves at %t.","%u waves.","%u waves both hooves."],
chase:["%u chases %t.","%u is after %t and gaining.","%t is chased across the room by %u."],
hide:["%u hides.","%u hides behind %t.","%u dives behind the sofa."],
peek:["%u peeks out.","%u peeks at %t.","%u peeks round the doorframe."],
gossip:["%u leans in to gossip about %t.","%u has news and it's about %t.","%u whispers something about %t."],
brag:["%u brags.","%u brags about something small.","%u is insufferable about it."],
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

const FORT=`The crystal ball swirls: a pink pony arrives with cake before the week is out.
Your cutie mark is closer than you think. Keep going.
Beware the pony who offers a cupcake with no sprinkles.
The library holds the answer. It usually does.
Someone in this room has thought about you with the lights off. It isn't who you're hoping.
You will find a bit on the ground. Tails up. It still counts.
A long nap is in your future, and it is well earned.
The mare you're waiting on is waiting on you. Say something.
Rain is coming. Bring the good umbrella, not the one with the hole.
Three days from now a small kindness will fix your whole week.
The ball is foggy. So are you. Take the afternoon off.
A door you knocked on years ago is about to open on its own.
You will finish tonight and then immediately open the search bar again.
A dry spell ends this week. Loudly.
The next pony who winks at you, you will not be normal about it.
Do not lend your saddlebags out again. You know how that ends.`.split('\n');

const TRIV=[
["Which pony runs Sugarcube Corner?","The Cakes, with Pinkie Pie helping."],
["What is Twilight Sparkle's special talent?","Magic."],
["What kind of animal does Fluttershy care for most?","All of them, but especially the shy ones."],
["Which pony is the fastest flyer in Equestria?","Rainbow Dash."],
["What is Applejack's family farm called?","Sweet Apple Acres."],
["Which princess raises the moon?","Princess Luna."],
["What does Rarity do for a living?","Fashion design. Carousel Boutique."],
["What is the town called?","Ponyville."],
["Which pony speaks in rhymes?","Zecora."],
["What is the party cannon loaded with?","Confetti. And chaos."],
["Name the three pony tribes.","Earth ponies, pegasi and unicorns."],
["Who is Spike?","Twilight's baby dragon assistant."],
["What is the name of the school Twilight runs?","The School of Friendship."],
["Which pony is Applejack's little sister?","Apple Bloom."]
];

const WYR=`be a pegasus who can't land, or a unicorn whose magic always misfires?
have Rainbow Dash's ego, or Fluttershy's anxiety?
live in the Everfree Forest, or the middle of Ponyville?
be stuck as a filly for a week, or an old mare for a month?
have a cutie mark you hate, or none at all?
date a changeling who loves you, or a pony who's just using you?
have Pinkie plan your birthday, or Applejack cater it?
be banished to the moon for a year, or turned to stone for a week?
let Rarity dress you, or let Zecora brew for you?
have wings you can't control, or a horn that sparks when you're turned on?
get a lap dance from a griffon, or a hoof massage from a pony?
be caught in a storm with Rainbow Dash, or snowed in with Fluttershy?
have a tail you can't stop wagging, or ears that swivel at every noise?
talk to animals, or fix anything with your hooves?
be in heat in public, or slick in front of a friend?
kiss Trixie's ego or Starlight's guilt?
spend a night with a changeling or a week with a griffon?
have Big Mac's patience or Pinkie's stamina?`.split('\n');

const TRU=`What's the last thing that got you off, pony or not?
Have you ever gotten off to a pony? Which one, and what were they doing?
What's the filthiest thing in your saved folder right now?
Describe your last orgasm in one sentence, out loud.
Which pony would you let top you, no questions asked?
What tag do you always search and never admit to?
How many private browsing tabs have you got open right now?
What's the most embarrassing noise you've made in bed?
Have you ever finished to something vanilla and felt cheated?
Which pony's voice do you want in your ear, and saying what?
What's a kink you've never told anypony in this room?
Have you ever gone at it with pony art open on the second monitor?
How long is your longest dry spell, and what finally broke it?
Which pony would be the worst in bed? Be honest.
Where's the strangest place you've ever gotten off?
Your favourite pony is in your room for one night. What's the first thing you do?
How old were you when you first got off to pony art, and which pony?
Have you ever gotten off somewhere you shouldn't have? Where?
What's a pony you got off to once and never went back to? Why?
Which pony's cutie mark do you find weirdly hot?
Name the pony you'd let ruin you, no questions asked.
Ever read clop in public? Did anypony notice?
What's the lewdest thing you've done with the lights on?
Which pony do you think has the filthiest mind? Justify it.
Describe the last time you got off in three words.
What's your go-to when you're alone and lazy?
Have you ever made a sound you didn't mean to? What was it?
Which pony's voice gets you there fastest?
Name the pony you'd want whispering in your ear while somepony else works.
Has a pony ever made you finish faster than you wanted to admit? Who?
What's the strangest thing that's ever turned you on?
Describe your ideal night with a pony in one filthy run-on sentence.
Which pony's tail would you pull, and how hard?
Have you ever gotten off in a shared house? Did they know?
Name a pony you'd let walk in on you mid-anything.
What's the filthiest thing you own?
Ever sent something you shouldn't have? To who?
Which pony would you let hold you down, and what would she say?
What's a thing you thought was weird and now isn't?
Describe your favourite pony's taste. Commit.
Have you ever been caught? Full story.`.split('\n');

const DARE=`Describe your last orgasm in exactly six words.
Pick a pony and describe what you'd do to her for 30 seconds, no stopping.
Type your filthiest search tag with no shame.
Rate the last pony you got off to out of ten and justify it.
Say your favourite pony's name in your best bedroom voice, then describe how it went.
Give a five-sentence filthy pitch for your favourite clopfic.
Describe your ideal pony in bed in three tags. Just three.
Change your name to a pony plus a body part for the rest of the night.
Write one sentence of pony smut, right now, no editing.
Name a pony and a position. Nothing else.
Describe how your favourite pony tastes. Commit to it.
Post the last line of smut you read, verbatim.
Explain winking to a stranger in one filthy sentence.
Name the pony you'd least want explaining your browsing history.
Describe the morning after with your favourite pony, in detail.
Pick the pony you'd want to be stuck in a storm with, and say why in one breath.
Say a pony's name like you're begging. Go.
Describe your favourite pony's taste in one sentence. Commit.
Write three tags for your ideal night, no explaining.
Rate your own stamina out of ten. Honest.
Describe a pony's afterglow in five words.
Pick a pony and describe what she does with her hooves. Thirty seconds.
Name a pony and a place in Ponyville. Describe the first minute.
Say the filthiest sentence you know out loud, then type it.
Pick a pony and a piece of tack. Describe the scene in three lines.
Describe how you'd wake your favourite pony up. Detail matters.
Give your favourite pony a filthy nickname. Use it for the rest of the night.
Name the pony you'd let hold you down, and what she'd say first.
Describe a storm, a barn, and a pony. One sentence, filthy.
Which pony would you let walk in on you? Describe the look.
Pick two ponies. Describe the argument they'd have before getting on with it.
Describe your favourite pony's morning voice and what she's saying.
Name a pony and the noise she makes. One line.
Describe the walk home after. Filthy.
Pick a pony, a blanket, and a problem. Go.
Describe your favourite pony's come-face in four words.
Name the pony you'd want waiting in your room. Nothing else.
Describe a first kiss with your favourite pony in one sentence.
Name two ponies and say which tops. Justify in one line.
Describe being teased for an hour in three sentences.`.split('\n');

const WHACK=`a rolled-up newspaper
a pillow
a wooden spoon
a riding crop
a wet towel
a broom
a book
a bare hoof`.split('\n');

const BAT=`EEEEEEEEEEEEEEEEEEEEEEEE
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
%u eeeeee's a whole tune. It is not a good tune.
%u is asleep by dawn and awake at dusk, obviously.
%u does the bat thing where they hang and sulk at the same time.
%u's fangs are out. %t is being examined.
%u boops %t with a nose like a cold bean.
%u eeeeeeeEEEEEEEEEs directly into %t's ear.
%u flutters up to the rafters and refuses to come down.`.split('\n');

const SNOG=`soft and slow
all teeth
messy
brief and shocking
far too long
with a hoof on the cheek`.split('\n');
const ANS=`Eeyup.
Eenope.
Ask again later.
Definitely.
Doubtful.
Absolutely not.
Yes, but you'll regret it.
The stars say no.
The stars say yes.
Nope. Nope nope.
Almost certainly.
Give it a week.`.split('\n');
const SHIP=`would last three minutes and lie about it
one of them is topping, you can guess which
married within the year, miserable within two
they have already discussed it
pure filth, no notes
loud enough to get complaints
somepony is catching feelings
three minutes, two of them apologising
they'd be sweet about it and that's somehow worse
one night, then never spoken of again
bickering the entire way through
would need a safe word by minute four
one of them is in love and hasn't said
doomed. beautifully doomed.
they'd be good at it and unbearable about it`.split('\n');
const RATE=`absolutely nothing
a solid six, no notes
unreasonably good
fine, if you like that
top tier, honestly
mid. deeply mid.
better than it has any right to be
ten. no further questions
criminally underrated
a mess, but a lovable one`.split('\n');

const F=56027,q1=t=>t.charAt(0)==='-'?'-"' + t.slice(1)+'"':'"'+t+'"',lk=q=>'https://derpibooru.org/search?q='+encodeURIComponent(q)+'&filter_id='+F;
const banFor=t=>{const b=[];if(!t.some(x=>/^scat$/i.test(x)))b.push('-scat');if(!t.some(x=>/^fart/i.test(x)))b.push('-fart');return b.join(',')};
const seen=[];
const pi=(j,s)=>{const a=(j&&j.images)||[];if(a.length<3)return null;let k=pk(s+'#i',a.length);for(let n=1;n<10&&seen.indexOf(a[k].id)>-1;n++)k=pk(s+'#i'+n,a.length);seen.push(a[k].id);if(seen.length>40)seen.shift();return a[k]};
const dsp=(q,s)=>{const u='https://derpibooru.org/api/v1/json/search/images?per_page=50&sf=id&filter_id='+F+'&q='+encodeURIComponent(q),g=p=>fetch(u+'&page='+p).then(r=>r.ok?r.json():null);return g(1).then(j=>{if(!j||!j.total)return null;const n=Math.min(20,Math.ceil(j.total/50));if(n<2)return pi(j,s);const p=pk(s,n)+1;return p===1?pi(j,s):g(p).then(k=>pi(k||j,s))})};
const run=(qs,s,i)=>{i=i||0;return dsp(qs[i],s).then(h=>(h||i+1>=qs.length)?h:run(qs,s,i+1))};
const MEDIA=h=>{const r=h.representations||{},st=[r.large,r.medium,r.full,r.small].filter(Boolean),v=/^(webm|mp4)$/i.test(h.format||'')||/\.(webm|mp4)(\?|$)/i.test(h.view_url||'');if(v){const s=[r.full,r.large,h.view_url].filter(Boolean)[0];return s?{v:'<video class="dimg" src="'+s+'" controls autoplay loop playsinline preload="metadata" oncanplay="this.volume=.25;this.play().catch(function(){this.muted=true;this.play()}.bind(this))" onclick="this.muted=!this.muted"></video>'}:null}if(!st.length)return null;return{i:'<img class="dimg" src="'+st[0]+'" referrerpolicy="no-referrer" loading="lazy" alt="" onerror="var c=this.dataset.c.split(\'|\'),i=+this.dataset.i;if(i+1<c.length){this.dataset.i=i+1;this.src=c[i+1]}else{this.style.display=\'none\'}" data-c="'+st.join('|')+'" data-i="0">'}};

let ld2=0;
const doPull=(tags,s)=>{
if(Date.now()-ld2<2500)return;ld2=Date.now();
const grp=(tags||'').split(',').map(g=>g.trim()).filter(Boolean);
if(!grp.some(g=>/rating:|^safe$/i.test(g)))grp.unshift('safe');
const ban=banFor(grp),lab=grp.join(', '),ex=grp.map(q1).join(','),lo=grp.flatMap(g=>g.split(' ').filter(Boolean)).map(q1).join(',');
const qb=t=>t?(t+','+ban):ban,qs=lo!==ex?[qb(ex),qb(lo)]:[qb(ex)];
run(qs,s).then(h=>{
if(!h)return say('Derpibooru ['+lab+']: nothing. Try '+lk(ex));
const pg='https://derpibooru.org/images/'+h.id,m=MEDIA(h);
if(!m)return say('Derpibooru ['+lab+']: '+pg);
sayH('Derpibooru ['+lab+']: <a href="'+pg+'" target="_blank" rel="noopener noreferrer">'+(m.i||m.v)+'</a>');
}).catch(()=>say('Derpibooru ['+lab+']: '+lk(ex)))};

const B=()=>{try{return parseInt(localStorage.getItem('pp-bits')||'0',10)||0}catch(e){return 0}};
const setB=n=>{try{localStorage.setItem('pp-bits',Math.max(0,n|0))}catch(e){}};
const seenU={};
const QUOTES=(()=>{try{return JSON.parse(localStorage.getItem('pp-quotes')||'[]')}catch(e){return[]}})();
const save

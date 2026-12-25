/* chat.js v5 */
(function boot(){
  if(!window.jQuery||!window.socket||!socket.on)return setTimeout(boot,100);
  if(!document.getElementById('messagebuffer'))return setTimeout(boot,100);
  if(window.__pp)return; window.__pp=1;
(()=>{
const on=(e,f)=>{if(window.socket&&socket.on)socket.on(e,f)};
const P='https://raw.githubusercontent.com/RoosterDragon/Desktop-Ponies/master/Content/Ponies/';

/* name|folder */
const LIST=`Aloe|Aloe
Angel|Angel
Apple Bloom|Apple Bloom
Applejack|Applejack
Applejack (Filly)|Applejack (Filly)
Aria Blaze|Aria Blaze
Autumn Blaze|Autumn Blaze
Babs Seed|Babs Seed
Berry Punch|Berry Punch
Big Mac|Big Mac
Blossomforth|Blossomforth
Bon-Bon|Bon-Bon
Braeburn|Braeburn
Bulk Biceps|Bulk Biceps
Button Mash|Button Mash
Caramel|Caramel
Carrot Top|Carrot Top
Cheerilee|Cheerilee
Cheese Sandwich|Cheese Sandwich
Cherry Berry|Cherry Berry
Cloud Kicker|Cloud Kicker
Cloudchaser|Cloudchaser
Coco Pommel|Coco Pommel
Cozy Glow|Cozy Glow
Cranky Doodle Donkey|Cranky Doodle Donkey
Daisy|Daisy
Daring Do|Daring Do
Davenport|Davenport
Derpy|Derpy Hooves
Diamond Tiara|Diamond Tiara
Dinky Hooves|Dinky Hooves
Discord|Discord
Doctor Whooves|Doctor Whooves
Donut Joe|Donut Joe
Double Diamond|Double Diamond
Elsie|Elsie
Fancypants|Fancypants
Featherweight|Featherweight
Fiddlesticks|Fiddlesticks
Filthy Rich|Filthy Rich
Flash Sentry|Flash Sentry
Fleur de lis|Fleur de lis
Flitter|Flitter
Flurry Heart|Flurry Heart
Flutterbat|Flutterbat
Fluttershy|Fluttershy
Fluttershy (Filly)|Fluttershy (Filly)
Frederic|Frederic Horseshoepin
Gallus|Gallus
Gilda|Gilda
Goldie Delicious|Goldie Delicious
Granny Smith|Granny Smith
Gummy|Gummy
Hoity-Toity|Hoity-Toity
Iron Will|Iron Will
King Sombra|King Sombra
King Thorax|King Thorax
Lightning Dust|Lightning Dust
Lily|Lily
Limestone Pie|Limestone Pie
Little Strongheart|Little Strongheart
Lotus|Lotus
Luster Dawn|Luster Dawn
Lyra|Lyra
Marble Pie|Marble Pie
Matilda|Matilda
Maud Pie|Maud Pie
Mayor Mare|Mayor Mare
Minuette|Minuette
Moondancer|Moondancer
Mr Cake|Mr Cake
Mrs Cake|Mrs Cake
Nightmare Moon|Nightmare Moon
Nurse Redheart|Nurse Redheart
Octavia|Octavia
Ocellus|Ocellus
Opalescence|Opalescence
Owlowiscious|Owlowiscious
Party Favor|Party Favor
Pear Butter|Pear Butter
Photo Finish|Photo Finish
Pinkamena|Pinkamena Diane Pie
Pinkie Pie|Pinkie Pie
Pinkie Pie (Filly)|Pinkie Pie (Filly)
Pipsqueak|Pipsqueak
Prince Blueblood|Prince Blueblood
Princess Cadance|Princess Cadance
Princess Celestia|Princess Celestia
Princess Celestia (Filly)|Princess Celestia (Filly)
Princess Ember|Princess Ember
Princess Luna|Princess Luna (Season 1)
Princess Luna (Filly)|Princess Luna (Filly)
Princess Twilight|Princess Twilight Sparkle
Pumpkin Cake|Pumpkin Cake
Queen Chrysalis|Queen Chrysalis
Rainbow Dash|Rainbow Dash
Rainbow Dash (Filly)|Rainbow Dash (Filly)
Raindrops|Raindrops
Rarity|Rarity
Rarity (Filly)|Rarity (Filly)
Roseluck|Roseluck
Royal Guard|Royal Guard
Royal Night Guard|Royal Night Guard
Ruby Pinch|Ruby Pinch
Sandbar|Sandbar
Sapphire Shores|Sapphire Shores
Scootaloo|Scootaloo
Screwball|Screwball
Sea Swirl|Sea Swirl
Shadowbolt|Shadowbolt
Sheriff Silverstar|Sheriff Silverstar
Shining Armor|Shining Armor
Shoeshine|Shoeshine
Silver Spoon|Silver Spoon
Silverstream|Silverstream
Sir Colton Vines|Sir Colton Vines
Slendermane|Slendermane
Smolder|Smolder
Smooze|Smooze
Snails|Snails
Snips|Snips
Soarin|Soarin'
Somnambula|Somnambula
Sonata Dusk|Sonata Dusk
Songbird Serenade|Songbird Serenade
Sparkler|Sparkler
Sphinx|Sphinx
Spike|Spike
Spitfire|Spitfire
Spoiled Rich|Spoiled Rich
Starlight Glimmer|Starlight Glimmer
Stella|Stella
Steven Magnet|Steven Magnet
Sugar Belle|Sugar Belle
Sunburst|Sunburst
Sunset Shimmer|Sunset Shimmer
Suri Polomare|Suri Polomare
Surprise|Surprise
Sweetie Belle|Sweetie Belle
Tank|Tank
Tempest Shadow|Tempest Shadow
Thunderlane|Thunderlane
Tirek|Tirek
Tree Hugger|Tree Hugger
Trenderhoof|Trenderhoof
Trixie|Trixie
Trouble Shoes|Trouble Shoes
Truffle Shuffle|Truffle Shuffle
Twilight Sparkle|Twilight Sparkle
Twilight Sparkle (Filly)|Twilight Sparkle (Filly)
Twinkleshine|Twinkleshine
Twist|Twist
Uncle Orange|Uncle Orange
Vinyl Scratch|Vinyl Scratch
Violet|Violet
Winona|Winona
Yona|Yona
Zecora|Zecora
Zephyr Breeze|Zephyr Breeze
Zipporwhill|Zipporwhill`;

const FIX={
'Twilight Sparkle':'stand_twilight_right.gif',
'Pinkie Pie':'stand_pinkiepie_right.gif',
'Pinkamena':'stand_pinkamena_right.gif',
'Applejack':'stand_aj_right.gif',
'Rainbow Dash':'stand_rainbow_right.gif',
'Rarity':'stand_rarity_right.gif',
'Fluttershy':'stand_fluttershy_right.gif',
'Spike':'spike_stand_right.gif',
'Derpy':'derpy_stand_right.gif',
'Big Mac':'stand_bigmac_right.gif',
'Minuette':'colgate_stand_right.gif',
'Roseluck':'rose_stand_right.gif',
'Pear Butter':'pear-butter-stand-right.gif',
'Uncle Orange':'orange_stand_right.gif',
'Zecora':'stand_zecora_right.gif',
'Royal Guard':'royalguard_stand_right.gif',
'Gummy':'stand_gummy_right.gif',
'Winona':'winona_stand_right.gif',
'Frederic':'fred_stand_right.gif',
'Sir Colton Vines':'colton_stand_right.gif',
'Sparkler':'sparkler_stand_right.gif',
'Octavia':'octavia_stand_right.gif',
'Lotus':'stand_lotus_right.gif',
'Aloe':'stand_aloe_right.gif',
'Cherry Berry':'cherry_berry_stand_right.gif',
'Cloudchaser':'stand_cloudchaser_right.gif',
'Coco Pommel':'stand_coco_right.gif',
'Cheerilee':'stand_cheerilee_right.gif',
'Caramel':'caramel_stand_right.gif',
'Berry Punch':'stand_berry_right.gif',
'Blossomforth':'blossomforth_stand_right.gif',
'Angel':'angel_stand_right.gif',
'Lyra':'lyra_stand_right.gif',
'Daisy':'daisy_stand_right.gif',
'Snails':'snails_stand_right.gif',
'Snips':'snips_stand_right.gif',
'Spitfire':'spitfire_stand_right.gif',
'Twinkleshine':'twinkleshine_stand_right.gif',
'Opalescence':'opal_stand_right.gif',
'Surprise':'stand_surprise_right.gif',
'Flutterbat':'stand_right.gif'
};

const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
const CORNER=LIST.split('\n').map(l=>{
  const i=l.indexOf('|');
  const n=l.slice(0,i).trim(), f=l.slice(i+1).trim();
  const base=P+encodeURIComponent(f).replace(/%2F/g,'/')+'/';
  const s=slug(n), first=s.split('_')[0];
  const tryList=[].concat(FIX[n]?[FIX[n]]:[],
    ['stand_right.gif',s+'_stand_right.gif','stand_'+first+'_right.gif',s+'_stand.gif','stand.gif',s+'_right.gif']);
  const urls=tryList.filter((v,ix,a)=>a.indexOf(v)===ix).map(x=>base+x);
  return {n,f,g:urls[0],urls};
});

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

const gl2=k=>{try{return localStorage.getItem(k)==='1'}catch(e){return 0}};
const sl2=(k,o)=>{try{localStorage.setItem(k,o?'1':'0')}catch(e){}};
const pt2=(c,s,css)=>{const e=$('<span>').addClass(c).text(s).css(css).appendTo('body');e.on('animationend',()=>e.remove())};
const burst=(n,m)=>{for(let i=0;i<n;i++)setTimeout(()=>pt2('spark','✦',{left:Math.random()*100+'vw',top:m?Math.random()*70+10+'vh':-20,color:'hsl('+Math.floor(Math.random()*360)+',95%,70%)'}),i*12)};

setInterval(()=>{if(gl2('fx-snow')&&!document.hidden)pt2('flake','❄',{left:Math.random()*100+'vw',fontSize:8+Math.random()*12,animationDuration:6+Math.random()*6+'s'})},220);
let last=0;
$(document).on('mousemove',e=>{if(!gl2('fx-spark')||Date.now()-last<60)return;last=Date.now();pt2('spark','✦',{left:e.clientX+6,top:e.clientY+6,color:'hsl('+Math.random()*360+',90%,75%)'})});

const ld=Date.now();
const ps=new Audio('https://www.myinstants.com/media/sounds/coommando.mp3');
on('newPoll',()=>{if(Date.now()-ld<5000)return;ps.currentTime=0;ps.play().catch(()=>{})});
const au=new Audio('https://www.myinstants.com/media/sounds/mlp-squeee.mp3');au.volume=.2;
on('changeMedia',()=>{if(Date.now()-ld<5000)return;au.currentTime=0;au.play().catch(()=>{})});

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
snuggle:["%u snuggles under %t's wing.","%u snuggles into %t.","%t is snuggled by %u and stops arguing."],
headbutt:["%u headbutts %t affectionately.","%u gives %t a proper headbutt.","%t is headbutted by %u. That's love."],
tackle:["%u tackles %t to the floor.","%t is tackled by %u.","%u takes %t out at the knees."],
carry:["%u scoops %t up and carries them off.","%u puts %t over their back.","%t is carried away by %u."],
tuck:["%u tucks %t into bed.","%u tucks %t in and turns the light off.","%t gets tucked in by %u."],
blush:["%u goes red to the ears.","%u is blushing furiously.","%u hides their face."],
squee:["%u squee.","%u makes a sound only bats can hear.","%u squees and bounces."],
wingboner:["%u's wings snap open. No warning.","%u's wings are up and there's no hiding it.","%u's wings flare out. Caught."],
sigh:["%u sighs.","%u sighs heavily at %t.","%u lets out a long, pointed sigh."],
wink:["%u winks at %t.","%u winks. %t misses it.","%u gives %t a slow, deliberate wink."],
nod:["%u nods.","%u nods at %t.","%u nods slowly."],
trot:["%u trots off.","%u trots along, tail swishing.","%u goes off at a trot."],
gallop:["%u gallops off.","%u thunders past at a full gallop.","%u takes off at a gallop and nearly clips a doorframe."],
prance:["%u prances. Show-off.","%u prances across the room.","%u does a smug little prance."],
fly:["%u takes off.","%u is airborne and showing off.","%u flaps up to the ceiling and stays there."],
zap:["%u zaps %t. Static and everything.","%u's horn sparks and %t gets it.","%t is zapped by %u. Hair standing up."],
freeze:["%u freezes %t solid.","%t is encased in ice by %u.","%u freezes the room and %t with it."],
moon:["%u banishes %t to the moon.","%t is sent to the moon by %u.","%u points at %t. Off to the moon."],
stone:["%u turns %t to stone.","%t is petrified by %u.","%u turns %t to stone and dusts their hooves."],
teleport:["%u blinks out and reappears two feet to the left.","%u teleports and lands in the wrong room.","%u vanishes with a pop."],
bake:["Pinkie shoves a tray of cupcakes at %u.","%u bakes. The kitchen will not survive.","%u produces a cake from nowhere."],
cupcake:["%u gets a cupcake. Sprinkles included.","%u eats a cupcake in one bite.","%u is handed a cupcake by a passing pink blur."],
cider:["%u gets a mug of cider.","%u drinks cider until the world softens.","%u is on their third cider and feeling it."],
tea:["%u puts the kettle on.","%u drinks tea and reads the leaves.","%u has tea. Everything is fine for four minutes."],
nap:["%u flops down for a nap.","%u naps. Do not disturb.","%u is asleep in the sun like a cat."],
sleep:["%u is out cold.","%u sleeps with their mouth open.","%u has gone to bed and shut the door."],
wake:["%u wakes up. Reluctantly.","%u is dragged awake.","%u opens one eye and closes it again."],
chase:["%u chases %t.","%u is after %t and gaining.","%t is chased across the room by %u."],
hide:["%u hides.","%u hides behind %t.","%u dives behind the sofa."],
peek:["%u peeks out.","%u peeks at %t.","%u peeks round the doorframe."],
gossip:["%u leans in to gossip about %t.","%u has news and it's about %t.","%u whispers something about %t."],
thank:["%u thanks %t.","%u thanks %t properly.","%t gets thanked by %u."],
greet:["%u greets %t.","%u says hello to %t.","%u wanders over to %t."],
joke:["%u tells a joke. It lands.","%u tells a joke. It doesn't.","%u's joke gets one pity laugh from %t."],
dance:["%u dances. Badly.","%u does a little dance.","%u drags %t up to dance."],
sing:["%u sings. Off-key but committed.","%u belts out a number.","%u sings and the birds join in."],
stare:["%u stares at %t until %t cracks.","%u and %t lock eyes. Somepony blinks.","%u stares. Uncomfortable."],
race:["%u and %t race. %u trips.","%u challenges %t to a race and loses.","%t beats %u by a nose."],
argue:["%u and %t argue about the correct way to hang a towel.","%u starts it. %t finishes it.","%u and %t bicker until somepony else intervenes."],
sorry:["%u says sorry. %t accepts.","%u apologises badly.","%u mumbles an apology and shuffles."],
fight:["%u and %t fight. %u wins on points.","%u and %t scrap. Nobody wins.","%t swings at %u and misses. %u swings and doesn't."],
steal:["%u steals %t's blanket.","%u lifts %t's last cider.","%t is robbed blind by %u."],
cutiemark:["%u's cutie mark is a half-eaten apple and a bent spoon.","%u's cutie mark appears: three coins and a moth.","%u gets a cutie mark. It's a door. Just a door."],
ponyname:["%u is now known as Bramble Tock.","%u's pony name is Saffron Wobble.","%u is henceforth Clover Brisk."],
tarot:["%u draws The Tower. Reversed. Of course.","%u draws The Moon. Somepony is lying.","%u draws The Sun and relaxes."],
haiku:["Hooves on the cold floor / %u waits for something warm / the kettle won't boil","Rain on the window / %u has forgotten why / they came in here","Tail up, ears forward / %u pretends not to care / everybody knows"],
wish:["%u makes a wish.","%u wishes on a star. Nothing happens yet.","%u wishes for something and won't say what."],
marry:["%u marries %t. Somepony cried.","%u and %t are married. It was a short ceremony.","%u proposes to %t with a ring pop."]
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
%u eeeeeeeEEEEEEEs directly into %t's ear.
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
const doPull=(tags,s,raw)=>{
if(Date.now()-ld2<2500)return;ld2=Date.now();
const grp=(tags||'').split(',').map(g=>g.trim()).filter(Boolean);
if(!raw&&!grp.some(g=>/rating:|^safe$/i.test(g)))grp.unshift('safe');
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
const saveQ=()=>{try{localStorage.setItem('pp-quotes',JSON.stringify(QUOTES.slice(-200)))}catch(e){}};
let race=null;

const CMD={};
const HELP='Core: !help !cmds !pone !derpibooru | Games: !roll !dice !coin !pick !8ball !rate !compat !slots !gamble !bits !daily !trivia !derby !bet | Social: !ship !spin !boop !bap !whack !hug !truth !dare !wyr !quote !addquote !seen | Fortune: !fortune !tarot !haiku | Fx: !party';

CMD.help=s=>say(HELP);
CMD.cmds=s=>{const l=Object.keys(CMD).sort().map(k=>'!'+k);for(let i=0;i<l.length;i+=9)setTimeout(()=>say(l.slice(i,i+9).join(' ')),(i/9)*300)};

CMD.pone=(s,u,a)=>doPull(a||'pony',s);
CMD.derpibooru=(s,u,a)=>doPull(a||'',s,1);
CMD.derp=(s,u,a)=>CMD.derpibooru(s,u,a);

Object.keys(TXT).forEach(k=>{
  CMD[k]=(s,u,a)=>{
    const line=pick(TXT[k],s);
    say(line.replace(/%u/g,u).replace(/%t/g,line.indexOf('%t')>-1?tgt(s,u,a):''));
  };
});

CMD.bap=(s,u,a)=>{const line=pick(BAT,s);say(line.replace(/%u/g,u).replace(/%t/g,line.indexOf('%t')>-1?tgt(s,u,a):''))};
CMD.bat=CMD.bap;

CMD.fortune=s=>{say('The crystal ball swirls... '+pick(FORT,s));for(let i=0;i<10;i++)setTimeout(()=>pt2('spark','✦',{left:Math.random()*40+30+'vw',top:Math.random()*30+35+'vh',color:'hsl(280,90%,80%)'}),i*45)};
CMD.trivia=s=>{const q=pick(TRIV,s);say('Pony trivia: '+q[0]);setTimeout(()=>say('Answer: '+q[1]),22000)};
CMD.wyr=s=>say('Would you rather '+pick(WYR,s));
CMD.truth=(s,u)=>say(u+': '+pick(TRU,s));
CMD.dare=(s,u)=>say(u+': '+pick(DARE,s));
CMD.ship=(s,u,a)=>{const n=names();let b=a&&n.filter(x=>x.toLowerCase()===a.toLowerCase())[0];if(!b){const p=n.filter(y=>y.toLowerCase()!==u.toLowerCase());b=p.length?pick(p,s):'the nearest hay bale'}say(u+' + '+b+': '+pick(SHIP,s)+'.')};
CMD.spin=s=>{const n=names();say('The bottle spins... and stops on '+(n.length?pick(n,s):'everypony in chat')+'!')};
CMD.boop=(s,u,a)=>say(u+' boops '+tgt(s,u,a)+' right on the nose.');
CMD.whack=(s,u,a)=>say(u+' whacks '+tgt(s,u,a)+' with '+pick(WHACK,s)+'!');
CMD.snog=(s,u,a)=>say(u+' snogs '+tgt(s,u,a)+'. It is '+pick(SNOG,s)+'.');
CMD['8ball']=(s,u,a)=>say(u+' asks: '+a+' — '+pick(ANS,s));
CMD.rate=(s,u,a)=>say((a||'That')+' is '+pick(RATE,s)+'.');
CMD.compat=(s,u,a)=>{const b=tgt(s,u,a),n=(pk(u+b,s)%41)+60;say(u+' + '+b+': '+n+'% compatible. '+(n>90?'Disgusting.':n>75?'There is something there.':'One of you is trying too hard.'))};
CMD.pick=(s,u,a)=>{const o=a.split(/\s+or\s+|,|\//).map(x=>x.trim()).filter(Boolean);say(o.length?u+' picks: '+pick(o,s):u+', pick what?')};
CMD.roll=(s,u,a)=>{const n=Math.min(1e6,Math.max(2,parseInt(a,10)||100));say(u+' rolled '+(pk(s,n)+1)+' out of '+n)};
CMD.dice=(s,u,a)=>{const n=Math.min(100,Math.max(2,parseInt(a,10)||6));say(u+' rolls '+n+'d6: '+Array.from({length:n},()=>pk(s+Math.random(),6)+1).join(' '))};
CMD.coin=s=>say('Flipping... '+(pk(s,2)?'Heads.':'Tails.'));
CMD.party=()=>{for(let i=0;i<150;i++)setTimeout(()=>pt2('flake','■',{left:Math.random()*100+'vw',fontSize:8+Math.random()*10,color:'hsl('+Math.floor(Math.random()*360)+',90%,65%)',animationDuration:2.5+Math.random()*2+'s'}),i*15)};
CMD.rainbow=(s,u,a)=>{if(!a)return say('Rainbow what?');sayH(a.split('').map((c,i)=>'<span style="color:hsl('+(i*24)+',95%,65%)">'+(c===' '?'&nbsp;':$('<i>').text(c).html())+'</span>').join(''))};
CMD.bits=s=>say(s+' has '+B()+' bits.');
CMD.daily=s=>{const d=new Date().toDateString();try{if(localStorage.getItem('pp-daily')===d)return say('Already claimed today.')}catch(e){};try{localStorage.setItem('pp-daily',d)}catch(e){};setB(B()+100);say('+100 bits. You have '+B()+'.')};
CMD.gamble=(s,u,a)=>{const n=Math.min(B(),Math.max(1,parseInt(a,10)||10));if(!n)return say('No bits to gamble.');if(pk(s,2)){setB(B()+n);say('Won '+n+'. You have '+B()+'.')}else{setB(B()-n);say('Lost '+n+'. You have '+B()+'.')}};
CMD.slots=s=>{if(B()<10)return say('Slots cost 10 bits.');setB(B()-10);const r=['🍎','🎵','🦋','💎','🌈','☁️'];const g=Array.from({length:3},()=>pick(r,s));if(g[0]===g[1]&&g[1]===g[2]){setB(B()+90);say(g.join(' | ')+' — triple! +90')}else if(g[0]===g[1]||g[1]===g[2]){setB(B()+15);say(g.join(' | ')+' — pair. +15')}else say(g.join(' | ')+' — nothing.')};
CMD.derby=s=>{
if(race)return say('A race is already running. !bet <pony> <bits>');
const f=['Applejack','Rainbow Dash','Pinkie Pie','Twilight','Fluttershy','Rarity','Big Mac','Derpy'];
const odds=f.map(x=>({x,o:2+pk(s+x,7)}));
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
const m=a.match(/^(.+?)\s+(\d+)$/);if(!m)return say('!bet <pony> <bits>');
const p=race.odds.filter(o=>o.x.toLowerCase().startsWith(m[1].toLowerCase()))[0];
if(!p)return say('Not in this race.');
const n=Math.min(B(),parseInt(m[2],10)||0);
if(!n)return say('Not enough bits.');
if(race.bets[u])return say('Already bet.');
setB(B()-n);race.bets[u]={p:p.x,n};
say(u+' puts '+n+' on '+p.x+' at '+p.o+'x.')};
CMD.quote=s=>{if(!QUOTES.length)return say('No quotes yet. !addquote <text>');say('"'+pick(QUOTES,s)+'"')};
CMD.addquote=(s,u,a)=>{if(!a)return say('Add what?');QUOTES.push(a);saveQ();say('Saved. ('+QUOTES.length+')')};
CMD.seen=(s,u,a)=>{if(!a)return say('Seen who?');const k=Object.keys(seenU).filter(x=>x.toLowerCase()===a.toLowerCase())[0];say(k?k+' was last seen '+Math.round((Date.now()-seenU[k])/60000)+' min ago.':'Not since I loaded.')};
CMD.timer=(s,u,a)=>{const n=Math.min(3600,Math.max(1,parseInt(a,10)||30));say('Timer: '+n+'s.');setTimeout(()=>say(u+', your timer is up.'),n*1000)};
CMD.reload=()=>location.reload();

/* ---- chat handler FIRST, so commands always work ---- */
on('chatMsg',d=>{
  let raw;try{raw=$('<div>').html(d.msg).text().trim()}catch(e){return}
  if(d.username)seenU[d.username]=Date.now();
  if(Date.now()-ld<5000)return;
  const low=raw.toLowerCase(),cm=low.split(' ')[0],s=(d.time||'')+(d.username||'')+low;
  if(cm.charAt(0)!=='!')return;
  const f=CMD[cm.slice(1)];
  if(!f)return;
  once(900,()=>{try{f(s,d.username||'somepony',raw.slice(cm.length+1).trim())}catch(e){}});
});

/* ---- UI: everything below is cosmetic and must not kill commands ---- */
try{
  const bar=$('<div id="pp-bar">').css({
    display:'inline-flex',flexWrap:'wrap',gap:'4px',alignItems:'center',
    position:'static',right:'auto',bottom:'auto',
    margin:'4px 0 0',verticalAlign:'middle',padding:'3px 4px',
    borderRadius:'6px',background:'rgba(20,12,40,.6)',border:'1px solid #6d4aa8'
  });

  const attach=()=>{
    const l=document.getElementById('leftcontrols');
    if(!l||document.body.contains(bar[0]))return;
    const emo=document.getElementById('emotelistbtn');
    if(emo&&emo.parentNode===l)$(emo).after(bar);else l.appendChild(bar[0]);
  };
  attach();
  setInterval(attach,800);

  const tgl=(id,lb,k)=>{
    let o=gl2(k);
    const b=$('<button class="btn btn-sm btn-default" type="button">').attr('id',id);
    const pt=()=>{b.text(lb+(o?' on':' off')).toggleClass('on',!!o)};
    b.on('click',()=>{o=!o;sl2(k,o);pt()});
    pt();bar.append(b);return()=>o;
  };
  tgl('snow-btn','❄ Snow','fx-snow');
  tgl('spark-btn','✨ Sparkles','fx-spark');

  const sel=$('<select id="pony-pick" title="Corner pony">').css({
    font:"700 12px 'Baloo 2',sans-serif",padding:'3px 5px',maxWidth:'130px',
    color:'#fff',background:'#3b2668',border:'1px solid #6d4aa8',
    borderRadius:'4px',cursor:'pointer'
  });
  CORNER.forEach(x=>$('<option>').val(x.n).text(x.n).appendTo(sel));
  bar.append(sel);

  const wrap=$('<div id="pp-corner-wrap">').css({
    position:'fixed',left:'10px',bottom:'10px',top:'auto',right:'auto',
    width:'140px',height:'140px',zIndex:2147483001,
    pointerEvents:'auto',touchAction:'none',cursor:'grab',
    userSelect:'none',WebkitUserSelect:'none',overflow:'visible'
  }).appendTo('body');

  const im=$('<img id="pony-corner" alt="" draggable="false">').css({
    display:'block',position:'static',width:'100%',height:'100%',
    objectFit:'contain',pointerEvents:'none',userSelect:'none',
    maxWidth:'none',margin:'0'
  }).appendTo(wrap);

  const home=()=>wrap.css({left:'10px',bottom:'10px',top:'auto',right:'auto'});
  const dims=()=>({w:wrap[0].offsetWidth||140,h:wrap[0].offsetHeight||140});
  const clamp=(x,y,w,h)=>({
    x:Math.min(Math.max(0,x),Math.max(0,innerWidth-w)),
    y:Math.min(Math.max(0,y),Math.max(0,innerHeight-h))
  });
  const place=(x,y)=>wrap.css({left:x+'px',top:y+'px',right:'auto',bottom:'auto'});
  const pin=()=>{
    if(!wrap[0].style.left||wrap[0].style.top==='auto')return;
    const d=dims(),p=clamp(parseFloat(wrap[0].style.left)||0,parseFloat(wrap[0].style.top)||0,d.w,d.h);
    place(p.x,p.y);
  };

  let drag=null;
  const start=(x,y)=>{
    const r=wrap[0].getBoundingClientRect();
    drag={dx:x-r.left,dy:y-r.top,w:r.width||140,h:r.height||140};
    wrap.addClass('dragging').css({cursor:'grabbing'});
  };
  const move=(x,y)=>{
    if(!drag)return;
    const p=clamp(x-drag.dx,y-drag.dy,drag.w,drag.h);
    place(p.x,p.y);
  };
  const end=()=>{
    if(!drag)return;
    drag=null;wrap.removeClass('dragging').css({cursor:'grab'});
    const l=parseFloat(wrap[0].style.left),t=parseFloat(wrap[0].style.top);
    if(!isNaN(l)&&!isNaN(t)){try{localStorage.setItem('pp-pos',JSON.stringify({x:l,y:t}))}catch(e){}}
  };

  wrap[0].addEventListener('mousedown',e=>{
    if(e.button!==0)return;
    start(e.clientX,e.clientY);
    e.preventDefault();e.stopPropagation();
  });
  wrap[0].addEventListener('touchstart',e=>{
    const t=e.touches[0];if(!t)return;
    start(t.clientX,t.clientY);
    e.preventDefault();e.stopPropagation();
  },{passive:false});
  wrap[0].addEventListener('dragstart',e=>e.preventDefault());

  document.addEventListener('mousemove',e=>{if(drag)move(e.clientX,e.clientY)});
  document.addEventListener('mouseup',end);
  document.addEventListener('touchmove',e=>{
    if(!drag)return;
    const t=e.touches[0];if(!t)return;
    move(t.clientX,t.clientY);
    e.preventDefault();
  },{passive:false});
  document.addEventListener('touchend',end);
  document.addEventListener('touchcancel',end);
  $(window).on('resize',pin);
  wrap.on('dblclick',()=>{try{localStorage.removeItem('pp-pos')}catch(e){}home()});

  let cur=-1,ci=0,skips=0;
  const load=()=>{im.attr('src',CORNER[cur].urls[ci])};
  const show=i=>{
    cur=((i%CORNER.length)+CORNER.length)%CORNER.length;
    ci=0;skips=0;
    sel[0].value=CORNER[cur].n;
    try{localStorage.setItem('pp-corner',CORNER[cur].n)}catch(e){}
    load();
  };
  im.on('load',pin);
  im.on('error',()=>{
    if(ci+1<CORNER[cur].urls.length){ci++;load()}
    else if(skips++<CORNER.length)show(cur+1);
  });

  sel.on('change',function(){
    const i=CORNER.findIndex(x=>x.n===this.value);
    if(i>-1)show(i);
  });

  try{
    const p=JSON.parse(localStorage.getItem('pp-pos')||'null');
    if(p&&typeof p.x==='number')place(p.x,p.y);else home();
  }catch(e){home()}
  const saved=localStorage.getItem('pp-corner');
  const si=CORNER.findIndex(x=>x.n===saved);
  show(si>-1?si:Math.floor(Math.random()*CORNER.length));
}catch(e){
  try{console.warn('pp ui',e)}catch(x){}
}

/* ---- emote button + queue times ---- */
try{
  $('<button class="btn btn-sm btn-default" type="button" title="Emotes">☺</button>')
    .on('click',()=>$('#emotelistbtn').trigger('click'))
    .prependTo('#videocontrols');
}catch(e){}

const uq=e=>{let w=null;$('#queue .qe_start').remove();$('#queue .queue_entry').each(function(){const li=$(this),x=(li.data('media')||{}).seconds||0;if(li.hasClass('queue_active'))w=x?Math.max(0,x-e):null;else if(w!==null){const t2=new Date(Date.now()+w*1000).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});$('<span class="qe_start">').text('starts ~'+t2).appendTo(li);w=x?w+x:null}})};
setInterval(()=>{const n=$('#currenttitle').text().replace('Currently Playing: ','');if(n&&n!=='Nothing Playing')document.title=n;if(window.PLAYER&&PLAYER.getTime)PLAYER.getTime(t2=>uq(Number(t2)||0))},5000);

try{if(!sessionStorage.getItem('ch')){sessionStorage.setItem('ch','1');setTimeout(()=>{if(!taken(4000))say(HELP)},3000)}}catch(e){}
})();
})();

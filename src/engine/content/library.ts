/**
 * The writing library: one template per line. See grammar.ts for the syntax
 * and compose.ts for the conditions and slots. Lines should sound like one
 * particular person on one particular day, never like a slogan.
 */
const b = (text: string) => ({ text });

export const POSTS = {
  everyday: b(`
Nothing quite like getting home from work and realizing you forgot to buy groceries.
{Spent|Just spent} {ten|twenty|forty} minutes looking for my [thing]. {It was in my hand.|It was in the fridge.|It was on my head.|Still looking.|It was in the first place I looked.}
{Did|Finally did} {a load of|all the} laundry and {I’m|now I’m} choosing to believe it will fold itself.
The [appliance] is making {a|that} noise again. {We’re all pretending it isn’t.|I’ve turned the radio up.|I hit it. It stopped. I’m basically an engineer.|It knows it’s {payday|the end of the month}.}
Somebody {two floors up|across the road|next door} is learning the {trumpet|violin|drums|accordion}. {Day [n].|God give me strength.|They’re getting better, actually.|I now know one song very well.}
{Bought|Just bought} [veg]. {I’ll eat some. I’ll watch the rest wilt.|We all know how this ends.|New me.}
<morning>{Woke up|Up} before the alarm. {Lay there|Just lay there} {feeling smug|waiting for it like an enemy}.
<morning>{The|This} {light|quiet} at this hour. {Worth it every time.|Shame about the hour.|Nobody about but me and one {cat|jogger|very serious pigeon}.}
<morning,cold>{Three|Two} layers and a hat and I’m still {losing|in the kitchen}.
<morning,weekday>Missed the [transit] by {four seconds|one door|the length of my own arm}. The driver {saw me|and I made eye contact}. {We both know what happened.|I’ll remember him.}
<morning,mon>{Monday.|Monday again.} {No further comment.|I’ve already lost a [thing].|Coffee’s on. That’s all I can promise.|Somehow it’s only {8|9}.}
<evening>{Dinner’s|Tea’s} {done|on}, {phone’s on silent|feet up}, {don’t need anything|that’ll do me}.
<evening,fri>{Friday.|FRIDAY.} {Shoes off.|I’ve got nothing planned and I’m going to do every bit of it.|Made it.}
<night>{Can’t sleep.|Awake.|Wide awake.} {Thinking about something I said in {2008|2011|2014}.|Fridge is humming. I’m humming back.|Anyone else?|So I’ve reorganised the spice drawer.}
<night>{The|This} street’s so quiet {tonight|now} I can hear {the traffic lights click|next door’s clock|someone’s telly two houses down}.
<rain>{Rain|It’s been raining} {since breakfast|all day|sideways}. {Washing’s still out.|Perfect excuse to do nothing.|Shoes are on the radiator.|The gutter’s singing.}
<rain>Took an umbrella {all week|every day this week}. Left it at home {today|this morning}. {You’ll never guess.|Ask me how that went.}
<storm>{Did anyone else|Did you all} hear that? {The windows are rattling.|The dog’s under the bed. I’m considering joining.|Power flickered twice.}
<snow>{It’s SNOWING.|Snow!|Snow. Proper snow.} {I’m [age] and I still ran to the window.|Everything’s gone quiet.|Give it an hour and it’ll be grey.|Buses are off. What a shame. What a terrible shame.}
<hot>[temp] degrees. {I’m one with the floor tiles.|Ate an ice cream so fast I saw the future.|Even the {pigeons|cats} have given up.|Slept in front of the fan like an offering.}
<cold>[temp] degrees {this morning|out there}. {My face hurts.|Saw a man in shorts. There’s always one.|I can’t feel anything and I’ve only been to the bins.}
<fog>Can’t see the end of the street. {Could be anything out there.|Lovely, actually.|Bit dramatic for a [weekday].}
<windy>{Chased|Just chased} {a hat|my own recycling|someone’s receipt} {down the road|across a car park}. {It wasn’t even mine.|Lost.|Won, eventually.}
<sunny,weekend>{Sun’s out.|Actual sunshine.} {Every chair in the city is outside.|Hung the washing out like a person in an advert.|Burnt my nose. Every year. EVERY year.}
{Swapped|Changed} {the bulb|the batteries|the sheets} {finally|today}. {Only took me {three weeks|two months}.|I’d like some recognition.}
{I went out for|Popped out for} {milk|bread|one thing} and came back with {a plant|a [thing] and no milk|six things, none of them milk}.
The [neighbour] {waved|nodded} at me {today|this morning}. {Eleven years.|It’s taken [n] years but we’re there.|I think we’re friends now.}
{Cleaned|Cleaning} out the {kitchen drawer|hall cupboard|glovebox}. {Found|So far:} [n] {keys|batteries|takeaway menus|single gloves}, {a photo of someone I don’t know|a coin from a country that doesn’t exist any more|half a candle}. 
{Third|Second} coffee. {I can hear my hair.|Don’t judge me.|Hands are doing their own thing now.}
<student>{Library|Study room} {is full|was full}. {Working|Working on this essay} on {the stairs|the floor|a windowsill}. {It’s going fine.|It’s not going.}
<student>{Two|Three} deadlines on the same day. {Who hurt them.|Cool cool cool.|I’ve cleaned my room twice instead.}
<teen>{mum|my mum} just {used|said} {“slay”|“no cap”|“vibes”} in front of my friends {and i have to move countries now|goodbye forever}
<retired>{Every day is Saturday|No alarm} {since I retired|these days}. {Still wake at six.|I’ve never been so busy.|I don’t know how I found time to work.}
<old>{The knees|My knees} {are predicting rain|say there’s weather coming}. {They’re never wrong.|Better than the forecast.}
<old>{Went|Went back} {up the stairs|into the kitchen} {and forgot why|for something}. {Stood there a while. Nice view.|Came back down. Remembered.|It’ll come to me.}
Finally got around to fixing the [homething]. Only took me {six months|two years|one argument}.
{The|Our} lift’s broken {again|still}. {[n] flights.|I live on the top floor.|Met more neighbours on the stairs today than in {five|ten} years.}
{My phone|The phone} fell {down the back of the sofa|between the seats}. {Found it. Also found [n] in coins and a {raisin|crisp} from another era.|It lives there now.}
{Haircut.|New haircut.} {Nobody’s said a word.|Shorter than I asked for. Shorter than anyone would ask for.|The man asked what I wanted and I panicked.|I look like my {mother|father|passport photo}.}
`),
  complaint: b(`
{Who|What kind of person} {puts|leaves} {an empty carton back in the fridge|one square of toilet paper on the roll|a wet towel on a bed}? {I live with them.|Show yourself.|WHO.}
{On hold|Been on hold} for [n] minutes. {The music has a second verse now.|“Your call is important to us.” Is it.|I know every note.}
{Why|Why oh why} does {every website|everything} need {an account|my date of birth|a password with a symbol in it}? I just want to {buy a [thing]|pay the bill}.
{Four|Five|Three} different {apps|cards|codes} to {park|pay for parking|get on the [transit]}. {I walked.|It used to be a coin.}
Prices {in this town|at the shop|these days}. {I put the [veg] back.|For ONE {pepper|avocado|cheese}?|I’ve started saying hello to the reduced section like an old friend.}
{The|Our} {upstairs|downstairs} neighbour {moves furniture|vacuums|bowls, apparently,} at {midnight|6am|all hours}. {Every night. Where’s it all going.|I’m going to learn the bagpipes.}
{Package|Parcel} “delivered.” {Delivered WHERE.|To whom.|The photo is of a door. It is not my door.}
They’ve {dug up|closed} {the same road|our road} for the {third|fourth} time {this year|since [season]}. {Leave it open. Put a zip on it.|I’m starting to think they’ve lost something down there.}
<weekday,morning>[transit] {late again|cancelled again}. {Reason given: “operational reasons.”|Standing here with [n] strangers, all of us sighing in harmony.}
<hot>{The|Our} {fan|air con} {has died|gave up}. Today. {Of all days.|The hottest day. Naturally.}
<job>{Someone|Somebody} {microwaved fish|ate my lunch|took my mug} at work. {There were labels.|It had my NAME on it.|I’m calm. I’m so calm.}
<job,mon>{Whoever|The person who} {books|booked} meetings for {eight on a Monday|Monday at nine}: {why.|I hope your socks are always slightly wet.}
<grump>{People|Can people} {stop|please stop} {standing in doorways|playing videos out loud on the [transit]|saying “we should catch up” and then vanishing}. {Thank you.|That’s it. That’s the post.}
<grump>{Everything|Everything these days} {has a screen on it|is a subscription}. {My TOASTER asked me to log in.|I don’t want a relationship with my toothbrush.}
<rain>{Weather app said|Forecast said} {0%|dry all day}. {I’m soaked to the bone.|I’d like to speak to it.}
{New|The new} packaging. {Needs scissors to open. The thing inside: scissors.|I’ve been in here ten minutes. Tell my family I tried.}
{Self-checkout|The self-checkout} {called|has called} {someone over|for assistance} [n] times. {For a bag of onions.|I just want to buy bread and leave with my dignity.}
{Dentist|The dentist} {asked|asks} me questions with {both hands|half a workshop} in my mouth. {What do they want from us.|We had a lovely chat, I assume.}
{It’s|IT’S} {ten|quarter|twenty} to {six|seven} and somebody’s {using a drill|cutting a hedge}. {On a [weekday].|Is there no law.}
`),
  joke: b(`
{My|Our} [appliance] and I have {a lot in common|the same problem}: {we’re old, we’re loud, and nobody can find the manual|we both stop working at five}.
{Told|I told} the {kids|class|cat} {a joke about paper|my best joke}. {It was tearable.|Nothing. Tough crowd.}
I’m not {lazy|late|messy}, I’m {on energy-saving mode|building anticipation|creating a rich inner environment}.
{Diet|My diet}, day [n]: {I’ve eaten the calendar.|the biscuits have won again.|I’ve lost four days.}
{My|The} {doctor|physio} said {I need to watch my {drinking|weight}|to avoid stress}, so {I’ve put a mirror in the kitchen|I’ve stopped opening the post}.
Bought a {book about procrastination|self-help book}. {Haven’t opened it.|It’s not helping itself onto the shelf.}
{Parallel parked|I parallel parked} {first try|in one go} {and nobody saw|with no witnesses}. {Typical.|I’d like it on my headstone.}
{Spent|I’ve spent} my whole life {trying to be normal|being careful} and {it turns out the goose is viral|I pulled a muscle sneezing}.
{I|Honestly I} {don’t need a personal trainer|don’t need therapy}. I need {someone to follow me round and gently take the {biscuits|phone} away|[n] uninterrupted hours and a {sandwich|barge}}.
<old>{At my age|At [age],} “getting lucky” means {finding the car|walking into a room and remembering why}.
<old>{I’ve reached the age where|You know you’re old when} {my back goes out more than I do|I say “ooh” sitting down AND getting up|a good parking space makes my week}.
<partner>{[Spouse]|My [spouserel]} said {I never listen|I should do more round the house}, or something like that.
<partner>{Asked|I asked} [spouse] {if I look tired|to be honest about the haircut}. {The pause was the answer.|We’ll be having soup, separately.}
<smallkids>{My|The} [age-kid]-year-old {told me|just told me} I have {“a good face for hats”|“old hands”|“a lot of forehead”}. {Thanks, sweetheart.|Bedtime is now 5pm.}
<smallkids>Me: what did you do at school today? [Kid]: {nothing.|“ate a crayon.”|“I’m not allowed to say.”} {Money well spent.|Great.|Phone’s ringing. It’s the school.}
<job>{My boss|The boss} {asked|asked me} where I see myself in five years. {I said “in the mirror, same as now.”|Lunch, hopefully.}
{Two|Three} {fish|muffins|tomatoes} {in a tank|in an oven|crossing a road}… {you know the rest|I’ll stop|my dad told this one [n] times and I finally get it}.
<teen>{my|my actual} toxic trait is thinking {i can do a full skincare routine|i can revise everything} {the night before|in one night}
<young>me: {i’m going to bed early|i’ll just rest my eyes}. also me, {3|4}am: {how do submarines work|watching a man restore a {bench|knife}|researching if snails sleep}
{Whoever|The person who} said {money can’t buy happiness|less is more} {never found a fiver in an old coat|has never seen my nan’s portions}.
`),
  question: b(`
Anyone know a good place to get {coffee|breakfast|a haircut|noodles|decent bread} around {here|[city]} that isn’t ridiculously expensive?
{Does|DOES} anyone {else|out there} {still use|remember} [oldthing]? {Or is it just me.|Asking for me. I’m the friend.}
{Can|Can anyone} recommend a {plumber|dentist|mechanic|good vet|piano teacher} in [city]? {Ours {retired|moved away}.|Not the one with the van. Never again.}
{Serious question:|Genuine question:|Quick one:} {how often do you wash|what do people actually do with} {pillows|a “guest towel”|the good plates|leftover candles}? 
{What’s|What is} everyone {watching|reading|cooking} {at the moment|this week}? {I need something new.|I’ve run out of everything.|Nothing sad please.}
{Is it|Is it just me or is it} {too early|too late} for {a nap|soup|a second breakfast|christmas songs}? {Wrong answers only.|Answer carefully.}
{How do you|How do you all} get {red wine|turmeric|candle wax|grass} out of {a white shirt|a carpet|something that isn’t mine}? {Asking quite urgently.|She’s back at six.}
{Settle something for us:|Settle an argument:} {does milk go in first|is a tomato soup a drink|do you fold or scrunch|is [n] too many cushions}? {Somebody at this table is wrong and I need witnesses.|Family group chat has collapsed.}
<rain>{Is it raining|Anyone else getting this rain} {where you are|over by the {river|station}}? {It’s biblical here.|Our street’s a canal.}
<home>{What do I do|Does anyone know what to do} about {a pigeon in the chimney|ants, polite ones, but a lot of them|a door that only sticks when guests come}?
<dog>{Dog people:|Dog owners:} is it normal for {him|a dog} to {stare at one specific wall|be afraid of {bags|the letter S|his own tail}}?
<cat>{Cat people:|Cat owners,} why {does she|do they} {scream at an empty room|only drink from MY glass|sit exactly on the page I’m reading}?
<smallkids>{Parents:|Other parents:} {when does it get easier|what’s a snack that takes longer to eat than to make|how do you get slime out of a {rug|child}}?
<trip>We’ve got {one day|a free afternoon} in [tripcity]. {What do we do?|Where do we eat? No tourist traps please.}
{Has anyone|Anybody} {lost|missing} {a grey cat|a small brown dog|one very fancy glove|a set of keys with a {duck|tiny boot} on them}? {Found near {the bakery|the park|the bus stop} in [city].|Currently in my {kitchen|coat pocket}.}
{What did you|What did everyone} want to be when you were {seven|six|a kid}? {I wanted to be a bus.|I wanted to be a {vet|pirate|weatherman}. I’m [ajob].|Not this, that’s for sure.}
{If you could|If you could only} eat one {thing|meal} for the rest of your life? {Mine’s [food]. No hesitation.|I need to know who I’m dealing with.}
{Need|I need} a name for {a cat|a boat|a sourdough starter|a goldfish}. {Go.|Nothing cute.|The kids want “Kevin.”}
`),
  food: b(`
{Made|I made} [food] {tonight|for dinner|from scratch}. {There were no leftovers.|Too much {garlic|chilli}. No such thing.|Kitchen looks like a crime scene.|Three people asked for the recipe. There is no recipe.}
[Food]. {That’s it, that’s the post.|End of the week done right.|I have no regrets.|Second plate. Don’t @ me.}
{My|My late} {grandmother|mother|aunt} always {said|told me} {the secret to|the trick with} [food] is {patience|butter|not looking at it|a pinch of something she never told us}. {Still can’t get it right.|Tonight I got it. Tonight it tasted like her kitchen.}
{Tried|We tried} the new {place|café|noodle shop} {by the {station|river|market}|on the corner}. [Food] was {unreal|a bit sad|the best I’ve had in years}{. Going back {Thursday|tomorrow}|}.
{Burnt|I’ve burnt} the {rice|toast|garlic|onions}. {Again.|We’re calling it smoked.|Ordering in.}
<morning>{Breakfast:|Breakfast today:} [breakfast]. {Fight me.|As it should be.|Champions, etc.}
<weekend>{Slow|Lazy} {breakfast|cooking} {today|this weekend}. [Food], {the good radio|nobody rushing|everyone at the table for once}.
<cold>{Soup weather.|It’s soup season and I’m ready.} {Big pot on.|Bread’s warming.}
<hot>{Too hot to cook.|Not turning that oven on.} {[Fruit] for dinner. I’m an adult.|Cold noodles. Forever.}
<partner>[Spouse] {cooked|made dinner} {tonight|for the first time since {spring|the incident}}. {It was [food]. It was edible. I’m so proud.|I said it was lovely. It was mostly lovely.}
<kids>{Hid|I hid} [veg] in the {sauce|pancakes}. {They know.|[Kid] held up a piece like evidence.|Nobody noticed!!! I’m a genius!!!}
Nobody {talks|warns you} about how much of being an adult is {deciding what to have for dinner|dinner. Every night. Again}.
{Rate|Please rate} my {plating|lunch}. {Be kind.|Be honest. Not that honest.}
{First|My first} [fruit] of the year. {Ate it over the sink like a raccoon.|Juice to the elbows.|Summer can begin.}
{Market|Went to the market} {this morning|early}. {Came home with [veg], [veg2] and {a fish that’s still judging me|no plan whatsoever}.|The [veg] man gave me {an extra handful|a wink and a discount}.}
{The good [food] place|My favourite [food] place} {is closing down|has closed}. {[n] years.|I’m not ready.|Went for one last plate. He wouldn’t let me pay.}
`),
  pets: b(`
[Pet] {has|’s got} {a new favourite spot|taken over}: {my {pillow|keyboard|clean laundry}|the one patch of sun|on top of the thing I need}.
{Came home|Got home} to {a chewed [thing]|feathers everywhere|total silence, which is worse}. [Pet] {is saying nothing.|looked me dead in the eye.|has a lawyer.}
[Pet] {is [petage] today!|turned [petage]!} {Got {cheese|a whole sausage|a tiny cake}. Ate it in one breath.|Doesn’t know. Doesn’t care. Had a great day anyway.}
{Vet says|The vet says} [pet] {needs to lose weight|is “a character”|is perfectly healthy and just dramatic}. {We don’t say the V word in this house.|[Pet] has not forgiven me.}
{I|I’ve} {pay|been paying} {rent|the bills} {so|just so} [pet] can {sleep eighteen hours a day|look out of a window}. {Worth it.|Fair enough.}
<dog>{Walked|Took} [dog] {in the rain|round the long way|to the {beach|woods|river}}. {He rolled in something. We don’t know what. We’ll never know what.|Muddy dog, muddy me, muddy car. Good day.|She found a stick bigger than the car.}
<dog>[Dog] {barked at {a bag|a statue|his own reflection|the moon}} for [n] minutes. {Won.|We’re safe now.}
<dog>{There’s a|Met a} new dog {at the park|on our street} and [dog] {is in love|has decided they’re enemies}.
<cat>[Cat] {knocked|has knocked} {a glass|my tea|a whole plant} off the {table|shelf} {while looking at me|slowly}. {On purpose. With intent.|We don’t own nice things.}
<cat>{4am|5am.} [Cat] {has decided|would like it known that} {breakfast is late|the hallway is haunted}.
<cat>[Cat] {sat on my lap|fell asleep on me} {an hour ago|at seven}. {I live here now. Tell work.|My leg’s gone. Worth it.}
<rabbit>[Rabbit] {ate|has eaten} {the internet cable|the corner of a book|my charger}. {It wasn’t even a good book.|Sending this from {work|the library}.}
<parrot>[Parrot] {has learned|now does} {the microwave beep|my phone alarm|my exact sigh}. {I’m going to lose my mind.|Every guest is confused.}
{Look at this face.|This face.} {I can’t be angry.|How am I supposed to go to work.|Zero thoughts in there. Beautiful.}
`),
  family: b(`
<smallkids>[Kid] {drew|drew a picture of} {our family|me} {today|at school}. {I have [n] fingers and a moustache.|I’m the same size as the house.|The dog’s bigger than me. Accurate.}
<smallkids>[Kid] {asked|just asked} me {where the sun goes|if I was alive in black and white|why cheese}. {I need five minutes.|Didn’t have an answer. Still don’t.}
<smallkids>[Kid] {slept through|slept all night}. {WE slept all night.|I’d forgotten what my own face looks like.}
<smallkids>{Lost tooth number [n].|[Kid] lost a tooth.} {The tooth fairy’s going to need a loan.|She’s rich now.|Found it in a sandwich.}
<schoolkids>{[Kid]’s school play|Went to [kid]’s school play} {tonight|today}. {A tree with ONE line. Nailed it.|Best third sheep I’ve ever seen.|I cried. At a sheep.}
<schoolkids>{Maths homework|Helped with maths homework}. {When did they change maths.|I have a job and a mortgage and I couldn’t do it.|We’re both crying.}
<teens>{[Kid] {came|came out of [kidhis] room} {and sat with us|and talked to me} for {ten|twenty} minutes today.|Drove [kid] to a friend’s and we talked the WHOLE way.} {Didn’t say anything. Didn’t want to scare {[kidhim]|it} off.|I’ll be living off this till {spring|Christmas}.}
<teens>[Kid] {is taller than me now|borrowed my jacket and it FITS}. {Nobody asked me.|I had to look UP to tell [kidhim] off.}
<kids>{Can’t believe|I can’t believe} [kid] is [kidage] already. {Where did the time go?|I blinked.|I was only gone for a minute.}
<partner>[Spouse] {and I have|and I’ve} been {together|putting up with each other} {[years]|so long} {years|now}. {Still steals the blanket.|Still my favourite person to do nothing with.|We’ve run out of arguments. We’re on repeats.}
<partner>{Caught|I caught} [spouse] {singing to the {plants|dog|soup}|dancing in the kitchen|apologising to {a chair|the oven}|having a full argument with the {printer|satnav}}. {Didn’t say a word. Watched from the door.|I’m keeping this one.|I’ve never loved anyone more.}
<married>{Caught|Found} [spouse] {practising a speech in the mirror|teaching the {cat|neighbour’s kid} to {waltz|whistle}|asleep with a book on [spousehis] face}. {Married well.|Eleven out of ten, would marry again.}
<parentAlive>{Rang|Called} [parent] {today|tonight}. {Forty minutes. Thirty-eight of them about {the neighbour’s hedge|someone I’ve never met}.|“I won’t keep you.” Kept me an hour. Loved it.}
<parentAlive>[Parent] {has learned|has just discovered} {voice messages|stickers|how to video call}. {It’s been [n] messages since lunch.|I’ve seen a lot of ceiling today.}
<parentAlive>{I’ve turned|Turned} into [parent]. {Said “we have food at home” out loud and heard the echo.|Switched off a light in an empty room and sighed.}
<sibling>{Lunch|Whole day} with [sibling] {today|this weekend}. {We’re {forty|adults} and we still fought over the front seat.|Laughed so much I had to leave the table.|Same jokes. Same punchlines. Same us.}
<grandkids>{The grandkids|[Grandkid]} {came over|stayed the weekend}. {House is destroyed. Heart is full. Back is gone.|Gave them back at six. Slept at seven.|I say yes to everything. It’s in the rules.}
<weekend>{Whole family|Everyone} {round the table|in one room} {today|for once}. {Loud. Perfect.|[n] people, one bathroom.|Someone cried, someone sang, someone broke a chair.}
{Found|Mum found} {an old video|a box of photos} {of us as kids|from when we were small}. {My HAIR.|We were so little. They were so young.|Nobody warned me I’d cry before breakfast.}
{Family group chat|The family group chat} {has [n] unread|is at it again}. {It’s about {a lasagne|who has the ladder|a photo from 1997}.|I was gone for ONE hour.}
<single,young>{My aunt|My auntie} asked {when I’m settling down|if there’s “anyone special”}. {There is. It’s [food].|I showed her a photo of my dinner.}
`),
  work: b(`
{First|Last} {shift|day} of the week {done|over}. {Feet up.|Nobody speak to me.}
<morning>{Early start|Early one} {today|again}. {The sun and I arrived together.|Coffee is doing all the work.}
<evening>{Home.|Finally home.} {Long one today.|What a day.} {Shoes off before the door shut.|Dinner standing up at the counter.|Going to stare at a wall for a bit.}
<promoted>{Being|Turns out being} {the one in charge|a [job]} means {more meetings and the same mug|everyone tells you when the toilet’s broken}.
<longjob>[jobyears] years at [company]. {I’ve outlasted [n] {managers|kettles|office plants}.|They gave me a pen. It’s a nice pen.|Same chair. Different knees.}
<newjob>{Week {one|two|three}|Still new} at [company]. {I’ve learned [n] names and forgotten [n2].|Still can’t find the good toilet.|Everyone’s so nice it’s suspicious.}
{People ask|Someone asked} what a [job] {actually does|does all day}. {Mostly emails, honestly.|I said “it depends” and stared into the distance.|Even I’m not sure after today.}
{A good day|Good day} at work. {They do happen.|Writing it down so I remember.}
{Lunch break:|Lunch:} {eleven minutes|a sandwich, over the sink|cut short}. {Living the dream.|Luxury.}
<mon>{Back at it.|Back at work.} {[n] emails.|Someone’s moved my chair.|The plant didn’t make it.}
`),
  exercise: b(`
{[n] km|Went for a [n] km run|Walked [n] km} {today|this morning|before work}. {Legs have resigned.|Slow, but it counts.|Rained the whole way. Loved it.}
{Joined|I’ve joined} a {gym|running club|swimming class}. {Again. This time it’s different. It’s not different.|Met a man called {Keith|Omar|Bruno} who’s eighty and faster than me.}
{Day [n]|Week [n]} of {actually exercising|stretching every morning}. {I can touch my shins.|Everything hurts in a new place.|I hate that it works.}
{Did|Tried} {a class|a workout video} {today|at home}. {The instructor said “last one” and lied.|The cat joined in and did better.|Cried a bit during the {planks|cooldown}. Good cry.}
{Took the stairs.|Took the stairs today.} {All of them.|I want a medal and an oxygen tank.}
<old>{Doctor said walk more,|The doctor says keep moving,} so {we walk every morning now|I do two laps of the park}. {There’s a whole gang of us. We have a bench.|I know every dog by name.}
<cold>{Ran|Went running} in {[temp] degrees|the cold}. {My eyelashes froze.|Passed one other runner. We nodded like astronauts.}
`),
  travel: b(`
{[Tripcity]!|Made it to [tripcity].|Hello from [tripcity].} {Suitcase didn’t.|Already lost once. Best way to see a place.|I’m never coming home.|It’s [temp2] degrees and I packed for the opposite.}
<trip>{Day [tripday]|Day [tripday] in [tripcity]}. {My feet are a different size now.|I’ve eaten [n] meals today and I’m not finished.|We’ve taken [n] photos of the same bridge.|Got completely lost and found the best {bakery|noodle shop|little square}.}
<trip>{An old man|A woman at the market|The taxi driver} in [tripcity] {taught me how to {eat this properly|say “cheers”|bargain}|gave us {plums from his garden|directions and then just walked us there}|told us his whole life story}. {Didn’t share a language. Didn’t matter.|That’s the bit I’ll remember.}
<trip>{Sunset|Sunrise} over [tripcity]. {No filter.|Phone doesn’t do it justice.|Everyone on the {bridge|beach|roof} just went quiet.}
<trip,partner>[Spouse] {has the map|planned everything}. {We’ve seen the same fountain four times.|There’s a spreadsheet. I love [spousehim].}
<trip,kids>{[n] hours|Long day} {in the car|on a train} with {the kids|[kid]}. {“Are we there yet” count: [n2].|We’ve played I-Spy with the same cow.|Bribery works. I’m not proud.}
<trip>{Three hours into this road trip and we’ve already stopped four times.|He said it was “just past the next hill.” There were many hills.}
<trip>{Last night in [tripcity].|Last day here.} {Not ready.|I’ve priced up houses. We could sell the car.|Bag weighs twice what it did. It’s mostly {cheese|pottery|sand}.}
`),
  recommendation: b(`
{If you’re|Anyone} in [city]{,| and hungry:} {go to|try} the {little|tiny} [food] place {behind the {station|church|market}|with no sign on it}. {Thank me later.|Tell them I sent you. They won’t know who I am.}
{Just finished|Just finished reading} “[booktitle].” {Read it. Then ring me.|I’ve been staring at the wall for twenty minutes.|Slow start, stick with it.}
{Life tip:|Small tip:} {freeze your {herbs|bananas|bread}|put {a towel|your keys} in the same place every day|keep a spare charger at your mum’s|always say yes to a window seat}. {You’re welcome.|Changed my life. Low bar.}
{Best|The best} {thing I’ve bought|money I’ve spent} {this year|in ages}: {a decent {lamp|pan|pillow}|proper socks|a [thing]}. {I’m boring now and I love it.|I’ve told everyone I know.}
{Shout-out|Big shout-out} to {the {mechanic|locksmith|pharmacist} on {the corner|our street}|the {bus driver|nurse|postman} who {waited|walked back|remembered my name}}. {Go to him. He’s honest.|Good people still exist.}
{Watched|We watched} “[showtitle]” {last night|over the weekend}. {Don’t read anything about it. Just watch.|The {dog|aunt|soundtrack} is the best thing in it.}
{Take the|Always take the} {slow train|coast road|long way} {to [tripcity2]|once in your life}. {That’s all. That’s the advice.|Sit on the left.}
`),
  nostalgia: b(`
{Remember|Does anybody remember} [oldthing]? {We had one in {green|orange|the hall}.|I can still {hear|smell} it.|Kids today will never know.}
{Walked past|Drove past} {my old school|the old house|our first flat} {today|this morning}. {It’s so much smaller.|They’ve painted the door. It was better {blue|green}.|Somebody else’s bike outside.}
{Found|I found} {a mixtape|a letter|a ticket stub} from [oldyear] {in a coat|in a book|behind the drawer}. {Who WAS I.|I remember everything about that day.|Had to sit down for a minute.}
{Smelled|Just smelled} {cut grass|chalk|that floor polish|sun cream} and {I was eight again|I was back in my {grandparents’ kitchen|old school} for a full second}.
<old>{When I was a [boy],|When I was young,} {we shared one {bicycle|coat|phone} between [n] of us|you could hear the {milkman|market} from {our window|bed}}. {Wouldn’t swap it.|Some of it was awful, mind you.}
<old>{Fifty|Forty} years ago {today|this week} I {started my first job|danced with someone at a {wedding|village hall}|got on a train with one bag}. {Seems like a Tuesday.|I can tell you what I was wearing.}
<school>{Bumped into|Saw} {someone|an old friend} from [school] {today|at the shops}. {Hadn’t changed. Neither of us had. We both lied beautifully.|Talked for an hour in the freezer aisle.}
{This song came on|Heard our song|That song came on} {in the taxi|in the supermarket}. {[oldyear]. That whole summer in three minutes.|Everyone I loved at nineteen walked in.}
`),
  reflection: b(`
{Sometimes|Some days} {the whole day is just|it’s enough to} {getting through it|do the dishes and go to bed}. {That’s fine too.|Tomorrow then.}
{Been|I’ve been} {thinking|thinking a lot} about {my grandad|a friend I lost touch with|what I’d say to myself at twenty} {today|lately}. {Don’t know why.|Ring your people.}
{Hard|Bit of a hard} {week|day}. {Not looking for anything. Just saying it out loud.|A stranger held a door for me and I nearly cried.|Going to bed. Trying again tomorrow.}
{It’s|It’s funny,} {the small things|the little things}. {Someone saved me a seat today.|Clean sheets.|The lady at the bakery said “the usual?” and I’ve been happy all day.}
{Nobody|Nobody tells you} {how much of being {[age]|an adult} is|that growing up is mostly} {missing people|paperwork|pretending you know what the noise in the car is}.
<old>{I’m [age].|[Age] years old.} {Still learning.|I thought I’d know more by now.|What I know: call your friends, wear the good shoes, don’t save the nice soap.}
<night>{Quiet|Late} night. {Counting the good ones.|Window open. Somebody somewhere is playing a piano badly and I hope they never stop.}
{Said no|I said no} to something today {and the world didn’t end|for the first time in years}. {Interesting.|Going to try it again.}
<sunnyp>{Good|Today was a good} day. {No reason.|Just wanted to put that somewhere.}
{Deleted|I deleted} {[n]|a lot of} old {numbers|messages} today. {Kept one.|Couldn’t do the last one.}
{Forgave|I think I’ve forgiven} {someone|myself|an old boss} on the {bus|walk} home. {Just like that. They’ll never know.|Took [n] years and one good song.}
`),
  random: b(`
{Do|Do you think} {fish|snails|pigeons} {know|ever wonder} {it’s [weekday]|they’re being watched}? {Anyway.|Goodnight.}
{There are|There are only} two kinds of people: {those who stack the cups and those who don’t|people who read the instructions, and my {brother|dad|husband}}.
{I’ve|I have} decided {“{moist|squelch|bungalow|spatula}” is|“Wednesday” is} {a terrible word|the best word}. {Discuss.|No further questions.}
{Somewhere|Right now, somewhere,} {there’s a person|someone is} {wearing my lost {umbrella|scarf}|buying a trampoline with total confidence}. {Good for them.|I hope they’re happy.}
{A pigeon|A crow|A seagull} just {looked at me|walked past} like {I owed it money|it had a meeting}.
{If I ever|If I} {disappear|go missing}, {check the {hammock|garden centre|bakery}|it was the {goose|neighbour|crossword}}.
{Saw|Just saw} a man {carrying a door|walking a cat|eating soup on a bicycle}. {[city], never change.|Nobody else looked up.|He seemed to be having a better day than me.}
{Every|Why does every} {spoon|sock|pen} I own {has|have} {left me|run away}? {Is it something I said.|There’s one left. We don’t talk about it.}
{Heard|Overheard} on the [transit]: {“and THAT’S why I can’t go back to {the zoo|Belgium|that Tuesday class}.”|“no, the OTHER goat.”|“she married him for the caravan.”} {Got off before the end. Devastated.|I’ll think about it forever.}
{Today I learned|TIL} {octopuses have three hearts|bananas are berries and strawberries aren’t|a group of flamingos is a flamboyance|honey never goes off}. {I’ve told [n] people.|Nobody at {work|home} cared.}
{The word “{soon|just|quick}” has done a lot of damage.|The number [n] has been following me all day.} {That’s it, that’s the thought.|}
`),
  article: b(`
{This.|Read this.|Worth reading.} {Took me back.|Couldn’t stop.|Long but good.}
{Interesting,|Hm.} {not sure I agree.|makes you think.|never thought about it that way.}
{Well|Well,} {this explains {a lot|my entire family}.|I feel seen.|I feel attacked.}
{See?|SEE?} {I’ve been saying this for years.|I was RIGHT.|Told you, [friend].}
{Only|Only in} {here|[city]}. {Honestly.|I love this place.}
{Sending this|Leaving this here} {to no one in particular|for a certain someone}. {You know who you are.|}
{I read the whole thing|Read the whole thing} {instead of working|on the toilet}. {No regrets.|Ask me anything.}
{Can’t|I can’t} tell if this is {a joke|real}. {Hope it’s real.|Either way I’m in.}
`),
  meme: b(`
{Me.|Literally me.|It me.} {No notes.|}
{Who made this.|Who did this.} {I just want to talk.|}
{Too accurate.|Painfully accurate.|I’m in this picture and I don’t like it.}
{Tag|Someone tag} {someone who does this|my {boss|sister|flatmate}}.
{I’ve been laughing at this for|Laughing at this for} {ten minutes|an hour}. {Send help.|I’m at work.}
{Found this.|Stolen from my {cousin|nephew}.} {Enjoy.|You’re welcome.}
{My whole|The entire} {week|personality|family} in one picture.
`),
  local: b(`
{The new {bike lane|playground|bridge|library branch} in [city] is open.|They’ve finally opened the new {bike lane|playground|bridge|library branch} in [city].} {Only [n] {months|years} late.|Went to look. It’s nice! I came ready to complain and it’s nice.}
{Heads up|Heads up [city]}: {water’s off|power’s out|road’s closed} {by the {station|market|stadium}|on our side} {till {six|tomorrow}|for “an hour,” so, all day}.
{They want to|The council wants to} {knock down|close} the {old cinema|market hall|swimming pool}. {Meeting’s on [weekday2]. Come and shout politely.|Over my dead body.|I learned to swim there.}
{Lost|Found:} {a tortoise. Yes, a tortoise.|a child’s shoe by the {fountain|bus stop}.|a very calm chicken.} {[city], do your thing.|Message me if it’s yours.}
{Whoever|To whoever} {left {flowers|cakes|a note} on {every door|the bench} {on our street|in the stairwell}}: {thank you.|you’ve made a lot of people’s day.|we have theories.}
{[City] at {six in the morning|this hour}|This city}. {Best seat in the world.|Smells of {bread|rain|diesel and jasmine}. Wouldn’t live anywhere else.|You drive me mad and I love you.}
<movedin>[yearsin] {years|yrs} in [city] {now|this month} and {I still say “back home” and mean [oldcity]|somebody asked ME for directions today}. {I got them right!|I sent them the wrong way. Sorry.}
{Traffic|The traffic} {on the ring road|by the bridge|in [city]} {today|this morning}. {I’ve aged.|A man got out and did stretches.|I finished an audiobook. The whole book.}
{Our street|The street} {had a power cut|got together} {last night|on {Saturday|Sunday}}. {Everyone came outside. First time I’ve met half of them.|Candles, chairs, someone’s guitar. Do it again.}
`),
  project: b(`
{Still|Update: still} [projecting]. {Day [n].|It’s going. Slowly. But it’s going.|Don’t ask.|I’ve told too many people to stop now.}
<early>{Started|I’ve started} [projecting]. {Telling you all so I can’t back out.|How hard can it be.|I’ve bought the equipment, so that’s half of it.}
<early>{So|Okay so} I’m [projecting] {now|, apparently}. {Wish me luck.|[Spouse2] has asked for a timeline. There’s no timeline.}
<middle>{Halfway through|About halfway through} [projecting]. {This is the bit in the film with the sad music.|I have regrets and blisters.|Past the point where quitting is easier.}
<middle>{Bad day|Bit of a setback}. Still [projecting], technically. {Tomorrow.|Sat on the floor for a while. Got up again.}
<late>{Nearly there|So close} with [projecting]. {I can taste it.|Nobody touch anything.|Then I’m never doing this again. (I will.)}
<late>{Two weeks|A few days} {left|to go} of [projecting]. {Didn’t think I’d get this far, honestly.|Can’t sleep. Good can’t-sleep.}
`),
  photo: b(`
{Today.|This morning.|On the way home.|Just now.}
{No filter.|Had to stop.|Look at that.|Worth the walk.}
{[city], {this evening|today|five minutes ago}.|From my {window|roof|desk}.}
{Sky did this|The sky did a thing} {tonight|just now}. {Everyone at the {bus stop|crossing} was looking up.|}
{Can’t|I can’t} stop looking at this.
{The light|The light today.} {Honestly.|For about four minutes.|}
{Same spot, every {year|autumn|week}.|Same walk, different day.}
<warm>{Needed this.|Exactly what I needed.}
{Put the phone away after this one.|One photo then I just sat there.}
`),
};

/** What people write the first time they post after something happens to them. */
export const NEWS: Record<string, { text: string }> = {
  joined: b(`
{Is this thing on?|Hello?} {Hello everyone.|I think I’ve done it right.|}
{Well.|Okay.} {I’m here.|Finally joined.} {[friend] made me.|Everyone else was already here.|Now what do I do.}
{First post!|FIRST POST} {No idea what to write.|This is my {dog|lunch|foot}. Just kidding.|Hi Mum.}
{I said I’d never|Swore I’d never} join {one of these|this}. {Anyway hello.|And yet.}
{Hi,|Hi all,} {I’m new|new here}. {Be nice.|How do I turn off the noises.}
`),
  graduated: b(`
{I DID IT.|DONE.|Graduated!} [name]{. {Four|All those} years, [n] all-nighters and one very patient family.|!!! I can’t feel my face.}
{They gave me a|Got the} {piece of paper|certificate}! {Officially|I am officially} done with [name]. {Somebody hire me.|Going to sleep till August.}
{Last exam.|Walked out of my last exam.} {Threw my notes in a bin and then went back for them. Sentimental.|I don’t know what to do with my hands.}
{Hats in the air|We threw the hats} at [name] today. {Mine hit a professor.|Mum cried first. Then everyone.}
`),
  university: b(`
{Moved in|All moved in}. {First week|Day one} at [name]. {I’ve met [n] people and they’re all called {Alex|Sara|Dan}.|Kitchen is a biohazard already.|Mum’s been gone an hour. I’m fine. I’m FINE.}
{Officially a student at|Started at} [name]. {Got lost [n] times. One of them was in a cupboard.|Everyone seems to know what they’re doing. Liars.}
`),
  job: b(`
{Some news:|News!} {I’ve got|I got} {a new job|the job}! {[job] at [name], as of {Monday|this week}.|Starting at [name]. Terrified. Delighted.}
{First day|First day done} at [name]. {Nobody told me where the toilets are and at this point I’m too scared to ask.|They gave me a badge and I’ve looked at it [n] times.|I nodded a lot.}
{New chapter:|New job:} [job]{ at [name]|}. {Wish me luck.|My mum’s told the whole street.|Bought new shoes for it. Blisters already.}
`),
  promotion: b(`
{Bit of news.|Small brag:} {They’ve made me|I’m now} [name]. {I keep looking behind me for the real one.|Same desk, more worry.|Told my {mum|dad|dog} first.}
{Got promoted!|I GOT PROMOTED.} {After [n] {months|years} of thinking nobody noticed.|Drinks on me. One drink. Each. Small.}
`),
  retired: b(`
{That’s it.|Well, that’s it.} {Handed in|Gave back} {the keys|my badge} today. {Retired.|Forty-odd years.} {Going to have a very long breakfast.|I didn’t cry until the car park.}
{Officially retired!|RETIRED.} {They gave me a clock. The one thing I don’t need.|What day is it? Doesn’t matter!}
{Last day at work.|Last day.} {Turned the light off myself.|They made a cake shaped like my desk.} {Thank you, all of you.|What a funny lot you were.}
`),
  moved: b(`
{We’re|I’m} in! {Goodbye [name], hello [newcity].|[newcity], be nice to me.} {Everything I own is in boxes marked “misc.”|Dinner on the floor. Best dinner in months.}
{Moved to [newcity].|Officially live in [newcity] now.} {I know nobody and one bakery.|Already miss [name]. Already lost.|The kettle was in the last box. The LAST box.}
{Last night in [name].|Handed back the keys in [name].} {Walked round the empty rooms saying goodbye like an idiot.|[newcity] tomorrow. Heart’s in my throat.}
{So|Big one:} {I’ve moved|moved} to [newcity]. {Who do I know here? Anyone?|If you’re nearby, I have two chairs and a lot of wine.}
`),
  relationship: b(`
{So.|Okay.} {I’ve met someone.|There’s someone.} {[who]. That’s all you’re getting.|I’m smiling at my phone like an idiot.}
{Me and [who].|[who] and me.} {Yes, really.|No questions at this time.|It’s official, [whohe] met my {mother|cat}.}
`),
  engaged: b(`
{I SAID YES|SHE SAID YES|WE’RE ENGAGED}. {I’m shaking.|[who], you absolute wonder.|It was raining and [whohe] dropped the ring and it was perfect.}
{Engaged!!|We’re engaged!} {To [who], obviously.|[who] asked over {burnt toast|a crossword|the washing up}. Of course I said yes.} {My mum has already booked a hat.|}
`),
  married: b(`
{Married!|We did it.|MARRIED.} {[who] and me. It rained. Nobody cared.|To [who]. I’d do it again tomorrow, minus the shoes.}
{Yesterday|This week} I married [who]. {My face hurts from smiling.|My uncle danced till he broke a chair.|Best day. I don’t remember eating.}
{Thank you|Thank you all} {for coming|for yesterday}. {[who] and I have {eaten cake for breakfast|not stopped smiling}.|Mr and Mrs, or something like that!}
`),
  separated: b(`
{Changed|I’ve changed} my status, so {before you all ask|yes}. {We’re okay. We’re just not us any more.|It’s been a long year. Be kind to [whohim] too.}
{Not going to|I won’t} say much. {It’s over with [who] and I’m alright.|Learning to cook for one.} {Tell me something nice.|Please don’t bring casseroles. Okay, one casserole.}
{Living on my own|My own place} {for the first time in years|again}. {Bought exactly the lamp I wanted.|It’s very quiet. I’m getting used to it.}
`),
  child: b(`
{[who] is here.|Welcome to the world, [who].} {[weight], [n] fingers I’ve counted [n2] times.|We’re tired and ruined and so happy.|Everyone’s well. I’m a mess.}
{Everybody, meet [who].|Meet [who].} {[whohis] {feet|ears} are the size of my thumb.|Looks like {my dad|an angry potato}. A perfect one.}
{Home|We’re home} with [who]. {They just LET us leave with a whole person.|Nobody move. [whoHe]’s asleep.}
{[who]!|[who].} {Born {at dawn|in the middle of a storm|on the hottest night of the year}. I’ll never be bored or rested again.|I had no idea. I had absolutely no idea.}
`),
  grandchild: b(`
{I’m a|I’m officially a} {grandparent|grandparent!!}. {[who] arrived this week.|Welcome, little [who].} {I’ve already bought three hats.|I held [whohim] for two hours. They had to ask for [whohim] back.}
{[who] is here,|Our [who] has arrived,} {my first|a new} grandchild. {Everything works, including the lungs.|I thought my heart was full before. Silly me.}
`),
  pet: b(`
{Everyone,|World,} meet [name]. {[name] has already claimed my side of the bed.|We were “just looking.”|Said I didn’t want a {dog|cat|pet}. We’ve been inseparable since Thursday.}
{New family member!|There’s a new boss in the house.} [name]. {Slept in my shoe.|Scared of the {kettle|stairs|bin}. We’ll work on it.}
{This is [name].|[name].} {Found {under a car|behind the shop|at the shelter, last cage on the left}. Coming home with us.|I cleaned the whole house. It lasted nine minutes.}
`),
  petloss: b(`
{Said goodbye to|We lost} [name] {today|this week}. {The house is so quiet.|[n2] years. I keep listening for the paws.|Best friend I ever had.}
{Goodnight, [name].|Rest easy, [name].} {Thank you for all of it. Even the shoes.|I still put two bowls out this morning.}
`),
  home: b(`
{We’ve got the keys.|KEYS!|I own a door.} {It needs a roof, some walls and a miracle.|Ate chips on the floor of our own living room.|The bank owns the rest.}
{Bought a house.|We bought a place!} {Every plug socket is in the wrong place and I love it.|I’m going to be paying for this until I’m [n2]0.|I knocked on my own wall. MY wall.}
`),
  loss: b(`
{We lost|I lost} my [name] {this week|on {Sunday|Thursday}}. {[n2]0-something and sharp as a tack.|I’ve got the {recipe book|watch|reading glasses}. I can’t open it yet.}
{Goodbye to|Saying goodbye to} my [name]. {You taught me {to whistle|cards|how to peel an orange in one go}. I’ll keep doing it.|The funeral was full. Standing room only. Good.}
`),
  project: b(`
{It’s done.|DONE.|Finished!} {I’ve|I have actually} [name]. {I didn’t think I would.|Nobody’s more surprised than me.|Going to lie down for a year.}
{Remember when I said I was going to?|Told you.} {Well, I’ve|I’ve} [name]. {Took longer than I said. Everything does.|I cried a bit. In a cool way.}
`),
  hobby: b(`
{Trying something new:|New obsession:} [name]. {I’m terrible at it. It’s wonderful.|I’ve known about it for a week and it’s my whole personality.|Bank account is nervous.}
{So I’ve got into|I’ve got really into} [name] {lately|}. {Nobody warned me.|Sorry in advance to everyone I live with.}
`),
};

/** Posts about the milestones of close relatives. */
export const KIN_NEWS: Record<string, { text: string }> = {
  graduated: b(`
{So proud of|Look at} my [rel] [who]! {Graduated today.|All done with school.} {I’m the one crying in the back row.|Where did my little one go.|I’ve told the postman.}
[who] {graduated|finished}! {First thing I thought of was {the lunchbox with the dinosaur on it|how [whohe] used to hide under the table}.|I’m allowed to shout about it. I’m family.}
`),
  married: b(`
{My [rel] [who] got married!|[who] is MARRIED.} {I danced. There’s footage.|I made a speech and forgot half of it.|What a day. What a party.}
{Beautiful wedding|What a wedding} for my [rel] [who]. {Not a dry eye. Not a dry anything, it poured.|My feet are ruined.}
`),
  engaged: b(`
{My [rel] [who] is getting married!!|[who]’s engaged!!!} {I found out by phone and screamed in a supermarket.|I’ve already picked the hat.}
`),
  child: b(`
{My [rel] [who] has had a baby!|[who] is a parent!} {My baby [rel]. With a baby.|I’ve been staring at one photo all day.}
`),
  job: b(`
{Proud of my [rel] [who] today.|My [rel] [who] got the job!} {New job, new shoes, same face when nervous.|Drinks on [whohim] from now on.}
`),
};

export const BIRTHDAY = {
  own: b(`
{Thank you|Thank you all so much|Thanks everyone} for the birthday {messages|wishes}! {[age]. How.|I read every one.|I’m [age] and I’ve eaten cake for two meals.}
[Age] {today|years old today}. {Don’t feel it. (I feel it.)|Woke up, checked, all bits still attached.|No fuss please. Okay some fuss.}
{Another year.|Birthday.} {Spent it with the right people.|Quiet one this year. Perfect.|[n] calls before nine. I love you all. I was asleep.}
<young>{it’s my birthday|birthday behaviour} {be nice to me|so i’m right about everything today}
<old>{[Age]!|[Age] years.} {Can’t blow out that many candles without a lie down.|My mother would’ve laughed.|Every one’s a bonus.}
`),
  kin: b(`
{Happy birthday|HAPPY BIRTHDAY} to my [rel], [who]! {[whoage] today.|Love you more than you know.|You’re still annoying and I still love you.|Lucky to have you.}
{It’s [who]’s birthday!|[who] is [whoage] today.} {Best [rel] I could have asked for.|There’s cake. There’s always cake.|Everyone go and embarrass [whohim].}
{Happy [whoage]th-ish to|Happy birthday to} [who], my [rel]. {Thanks for putting up with me.|I hid your present in the usual place.}
`),
  child: b(`
{[whoage] years ago today|[whoage] years ago} [who] arrived {in a snowstorm|two weeks early|and changed everything}. {Happy birthday, my love.|I still remember the weight of [whohim].|Best thing I ever did.}
{Happy birthday|Happy [whoage]} to my [rel] [who]. {You’ll always be small to me.|I’ll stop crying in a minute.|So proud of who you are.}
`),
};

/** Holiday posts by holiday id, with a general fallback. */
export const HOLIDAY: Record<string, { text: string }> = {
  any: b(`
Happy [holiday] {everyone|to all who celebrate|from our house to yours}! {Eat too much.|Call your family.|}
[holiday] at {ours|mum’s|the in-laws’}. {[n] people, [n2] chairs.|I’ve eaten things I can’t name.|Someone’s already asleep on the sofa.}
{Quiet|A quiet} [holiday] this year. {Kind of love it.|Missing a few faces at the table.}
{The house smells|Kitchen smells} {incredible|like when I was small}. Happy [holiday].
`),
  newyear: b(`
Happy New Year! {Resolution: fewer resolutions.|Going to be the year I finally fix the [homething].|I made it to 12:04.|Be good to each other.}
{[year].|So this is [year].} {Feels the same. Bit colder.|I’ve already written the wrong date twice.|Let’s go gently.}
{First walk|First coffee|First sunrise} of the year. {Whole world’s asleep.|Good start.}
{No headache|A small headache} and {a full heart|a fridge full of leftovers}. Happy New Year.
`),
  nye: b(`
{Last one|Last post} of the year. {Thank you for the jokes.|What a year. What a ridiculous year.|See you on the other side.}
{Out tonight|Staying in tonight}? {I’ll be in bed by ten and I’m thrilled.|I own one sparkly thing and it’s time.}
{This year:|My year:} {[n] books, [n2] headaches, one good haircut.|I laughed more than I cried. Just about.}
`),
  christmas: b(`
Merry Christmas! {The {dog|cat} ate a bauble. Everyone’s fine.|Burnt the potatoes, nobody died.|Paper everywhere. I found Dad in it.}
{Merry Christmas|Merry Christmas from us}. {[n] people, one oven.|Same jumper since {2009|2012}.|Nan won at cards. Nan cheats.}
<smallkids>{5am.|4:50am.} {“HE’S BEEN.”|[Kid] is awake so we’re all awake.} {Merry Christmas from the floor.|Best day of the year.}
<hot>Christmas {on the beach|in the shade}. {[temp] degrees and Dad’s still wearing the hat.|Prawns, sunburn, cricket in the yard.}
`),
  xmaseve: b(`
{Wrapping|Still wrapping}. {I’ve run out of tape and I’m using plasters.|I’ve wrapped my own scissors into something.}
Christmas Eve. {Everything’s peeled.|The good glasses are out.|Last bus home was all carrier bags and tired smiling faces.}
`),
  halloween: b(`
{[n] trick-or-treaters|Ran out of sweets by seven} {so far|tonight}. {Best costume: a boy dressed as a tax return.|A tiny ghost said thank you and then walked into a hedge.|One was at least forty.}
{Carved|I carved} a pumpkin. {It looks like my uncle.|Ten fingers still attached.}
`),
  valentine: b(`
<partner>{[Spouse]:|To [spouse]:} {still you.|thanks for the {flowers|bread|good parking spot}.|you warm the car up before I get in. That’s love.}
<single>{Table for one,|Date night with} {two desserts|a pizza and a blanket}. {Best Valentine’s in years.|I’m a great listener.}
{Bought|I bought} myself flowers. {We’re very happy together.|}
`),
  mothersday: b(`
<parentAlive>{Happy Mother’s Day|Happy Mother’s Day to the boss}. {Sorry about the {carpet|haircut|nineties}.|She says she doesn’t want anything. It’s a trap.}
{Thinking of|Thinking about} everyone whose mum isn’t {here|a phone call away} today.
<kids>{Breakfast in bed:|They made me breakfast:} {cereal, cold tea, a drawing of a horse.|toast with a bite missing. “Quality control.”} {Perfect.|Wouldn’t swap it.}
`),
  eid: b(`
Eid Mubarak {everyone|to all of you|from our family}! {New clothes, full plates, kids counting their money.|I’ve had breakfast [n] times at [n2] houses.}
{Eid Mubarak.|Eid Mubarak!} {Mum was up at four cooking. We’re not worthy.|Everyone together this year, alhamdulillah.}
`),
  ramadan: b(`
Ramadan Mubarak. {First day. Strong start. Ask me at five.|May it be an easy and peaceful one.|Whole street’s quiet till sunset, then the smells start.}
`),
  diwali: b(`
Happy Diwali! {Every window on our street is lit.|I’ve eaten my own weight in sweets.|The {dog|cat} is under the bed, the rest of us are on the roof.}
{Lights are up,|Rangoli’s done,} {knees are gone|fingers are pink for a week}. Happy Diwali {all|from us}.
`),
  holi: b(`
Happy Holi! {I’m green. Possibly forever.|Found colour in my ears. BOTH ears.|White shirt retired with honours.}
`),
  lunar: b(`
Happy New Year! {[n] red envelopes, [n2] dumplings, zero regrets.|Three days of eating. I’m in training.|The trains were packed and nobody minded.}
{Home for the new year.|Everyone’s home.} {Same table, bigger family.|Auntie has asked about my job, my hair and my marriage. Record time.}
`),
  thanksgiving: b(`
Happy Thanksgiving! {The turkey was dry and the arguments weren’t.|Grateful for elastic waistbands.|[n] pies. We’re six people.}
Thankful for {this lot|loud tables|the people who do the dishes}. {That’s all.|}
`),
  songkran: b(`
{Soaked.|Completely soaked.} Happy Songkran! {A grandmother got me with a bucket. She was waiting.|My phone’s in a bag of rice.}
`),
  nowruz: b(`
Nowruz mobarak! {House cleaned, table set, goldfish looks nervous.|New year, first flowers, same loud family.}
`),
  neighborday: b(`
Happy Neighbour Day! {I took a cake next door and came home with a ladder and a cat.|Table down the middle of the street. {Forty|Sixty} chairs, none matching.}
{Neighbour Day:|It’s Neighbour Day:} go and {knock on a door|learn one name}. {I’ll start.|Mine’s called {Ivan|Rosa|Mr Okoro} and he plays the trombone.}
`),
};

/** Posts about shared fictional events, by event kind. */
export const EVENT: Record<string, { text: string }> = {
  show: b(`
{Three|Two|Four} episodes of “[title]” last night {and I regret nothing|and I regret everything}. {It’s Tuesday.|}
{My theory|Theory}: [detail] in “[title]” {is a clue|means nothing and they’re messing with us|was a mistake they kept in}.
“[title]” {has ruined|is ruining} my sleep, my diet and {my marriage|my ability to look at [detail] normally}.
<partner>{[Spouse] watched ahead.|[Spouse] watched “[title]” without me.} {There will be consequences.|I found out from the “continue watching.”}
{I started|Started} “[title]” to have something on while I cook. {Dinner burned.|We ate cereal.}
Whoever wrote [detail] in “[title]”: {who hurt you?|come to my house, I’ll make you soup.|thank you and how dare you.}
{Rewatching|I’m rewatching} “[title]” from the start {because of [detail]|so I can spot everything}. {It was there the WHOLE time.|You can see it coming now.}
<old>{The grandchildren|The kids} told me to watch “[title].” {I’ve finished it. They haven’t.|I don’t know who anyone is but I like the coats.}
<!old>Work was just {four hours|a whole day} of people pretending they hadn’t seen “[title].”
{Nobody spoil|No spoilers for} “[title].” {I’m two episodes behind and trusting no one.|I MEAN IT.}
“[title]”: {I knew it was [detail].|can we talk about [detail]?|[detail]. I’m on the floor.} {I KNEW it.|No sleep tonight.|}
{Everyone’s|Is everyone} watching “[title]”{ and I don’t get it|?}. {It’s three hours of people looking out of windows.|Fine. I’ll start it tonight.}
{Stayed up till|It’s} {two|three} {finishing|because of} “[title].” {Worth it.|Work’s going to be fun.}
<grump>“[title]” was better {when it was a book|last season}. {It was never a book. I just feel it.|I said what I said.}
`),
  film: b(`
{Took|I took} my mum to “[title].” {She talked through all of it. Perfect night.|She cried at [detail] and denies it.}
{Went into|I went into} “[title]” knowing nothing. {Do that.|Best way.}
{Everybody|Everyone} clapped at the end of “[title].” {For a FILM.|I clapped. I don’t know why. Who were we clapping for?}
{Still|I’m still} thinking about [detail] {in|from} “[title]” {in the shower|at work|on the [transit]}.
{Fell asleep in|I slept through half of} “[title]” and woke up {for|during} [detail]. {Great film.|Five stars.}
“[title]” {is what happens when|feels like} someone {gives a director a horse and no limits|films a poem}. {Loved it.|I want my evening back.}
{Saw|Just saw} “[title].” {Stay for [detail].|I ugly-cried. In public. With a stranger.|Bit long. Loved it.|[detail]!!}
{Anyone|Has anyone} seen “[title]” yet? {I need to talk about [detail].|Don’t tell me ANYTHING.}
“[title]”: {ten out of ten.|four out of five, lost a point because the man behind me explained it to his wife.|overrated. Good popcorn though.}
`),
  album: b(`
{On my fourth|That’s my fourth} listen of “[title]” {today|since breakfast}. {The neighbours know the words.|}
[name] {wrote|made} “[title]” about me specifically. {I’m sure of it.|Don’t tell me otherwise.}
{Track one|First song} of “[title]” and I was {gone|sitting on the kitchen floor}.
“[title]” in the car, windows down, {[temp] degrees|no plans}. {That’s the post.|}
<old>My daughter played me “[title].” {It’s all right, you know.|I said it sounds like something from 1983. She was not pleased.}
{The new|This new} [name] album{!| though.} {[detail]. On repeat. All day.|I had to pull over.|I’m not crying, it’s [detail].}
“[title]” {is|might be} the best thing [name] {’s ever done|has done}. {Don’t argue with me today.|[detail]. That’s all.}
{Is it just me|Unpopular opinion} {or is|:} “[title]” {a bit boring?|is background music for a dentist.}
`),
  celebrity: b(`
{My whole|The whole} office stopped working because [name] [what]. {Productivity: zero.|}
[name] [what] and {my phone hasn’t stopped|the group chat has [n]0 new messages}.
{Woke up to|I woke up to} the news that [name] [what]. {I need a coffee before I can have an opinion.|Go on then.}
{Everyone’s|People are} being weird about [name]. {Leave [whohim] alone.|Let people live.}
{Calling it now|Prediction}: {we’ll have forgotten about [name] by {Thursday|next week}.|[name] is about to be everywhere.}
{So [name] [what].|[name] [what]???} {Good for [whohim].|I’ve got more questions than answers.|That’s the energy I need this year.}
{I don’t follow this stuff but|Why do I care that} [name] [what]{. {I’m invested now.|I do, though.}|?}
`),
  meme: b(`
{My|The} group chat is now just [meme]. {There’s no conversation. Only that.|I muted it. I unmuted it.}
{Heard|I heard} a stranger on the [transit] {explain|describing} [meme] to {his wife|her grandad|a small child}. {Beautiful.|He did all the voices.}
<kids>[Kid] {has asked|asked} to be [meme] for {the school play|her birthday|dress-up day}. {How do I sew that.|I’ve bought felt.}
{I|I’ve} said “[meme]” out loud in a meeting. {One person laughed. We’re friends now.|Nobody knew. Ten people know now that I’m online too much.}
{Someone|Somebody} has {painted|made a cake of} [meme] and it’s {in the window of the bakery|on the wall by the station}.
Scale of one to [meme], how’s everyone’s {week|[weekday]}?
<old>{The grandchildren showed me|I’ve been shown} [meme]. {I laughed. I don’t know what at.|I had to sit down.}
{Can’t sleep.|I can’t sleep.} {Keep thinking about|It’s} [meme].
{I can’t stop thinking about|Still laughing at} [meme].
{Showed|I showed} my {mum|dad|boss|class} [meme]. {[n] minutes of explaining. Not a flicker.|Biggest mistake of my life. It’s in the group chat now.|“Is that a real one?”}
{Okay|Okay,} [meme] {got me|is the only good thing on here}. {Weeping.|I’m [age], this shouldn’t be this funny.|I had to leave the room.|Send help.|My stomach hurts.}
{Day [n] of|We’re on day [n] of} [meme]. {Still funny.|Make it stop.|}
<grump>{Can someone explain|I don’t understand} [meme]. {Actually don’t.|Is this what we do now.}
`),
  gadget: b(`
{Queue|There’s a queue} outside the shop for the [title]. {It’s raining. They look so happy.|One of them had a tent.}
{Held|I held} the [title] in the shop today. {Put it down slowly. Walked out. Proud of me.|[detail] is real. Everybody’s right about [detail].}
{Got|I got} the [title]. {[detail]: fine. Me: poorer.|I use it to check the weather.}
<grump>In my day a phone {was attached to the wall|fell down the stairs and kept working}. {Nobody asked about [detail].|}
{The new|That new} [title]. {[detail] though.|My old one works. My old one works. My old one works.|I don’t need it. (I’ve already looked up the price.)}
{Who’s buying|Is anyone actually buying} the [title]? {For THAT price?|My phone’s held together with tape and hope.}
`),
  sky: b(`
{Drove|We drove} forty minutes out of town for [title]. {Worth every pothole.|Forgot the blanket. Remembered the biscuits.}
{My dad|Grandad} is explaining [title] to {the whole street|the neighbours} with {two oranges and a torch|a grape}. {Better than any documentary.|}
{Too cloudy|Clouds again} for [title]. {I’ve seen a very nice cloud.|Three nights in a row. I’m taking it personally.}
{Phone photo|My photo} of [title] is a white dot. {It was not a white dot. You had to be there.|I love my white dot.}
{SAW IT.|I saw it!} [title], {just above the {rooftops|water tower|trees}|clear as anything}. {The whole street was out in slippers.|I didn’t expect to feel so small. In a nice way.}
{Anyone else|Is anyone else} {out looking for|freezing in a field for} [title]? {Clouds. Obviously.|My neck hurts. Worth it.}
{Woke the kids|Woke everyone} up to see [title]. {They were furious and then very quiet.|It won’t be back for {900|4,000} years. School can wait.}
`),
  cup: b(`
{Extra time|Extra time.} {took|Took} ten years off my life. {[score]!!|[a]!!!}
{The baby|The dog|My mother} slept through [cup]. {Through THAT.|[score] and not a blink.}
{I promised|Promised} to shave my head if [a] won [cup]. {So.|Appointment is at ten.}
{[b] fans|If you support [b]}, come here. {Hug.|There’s soup.}
{Did anyone|Did you} see the {save|header|winner} in [cup]? {I’ve watched it [n] times.|I’ll be telling my grandchildren about that one.}
{Work tomorrow is|Tomorrow’s} cancelled. {[a] said so.|[score]. The boss supports [a]. We’re fine.}
[score]. {[score]!!!!|I’ve lost my voice.|I can’t speak.|My heart.} {What a match.|What a final.|}
{[a]!!! CHAMPIONS!!!|[a]. I can’t believe it.} {My neighbour is on his roof.|Grown men crying on the [transit].|}
{Gutted for [b].|Oh, [b].} {Penalty all day long.|Next time. There’s always a next time. (There’s never a next time.)}
{I don’t even like football|I don’t watch football} and I {screamed|cried|broke a lamp} at {[cup]|that final}.
{The whole|Our whole} street {went up|roared} when that {last goal|winner} went in. {You could hear it from here to the river.|}
`),
  odd: b(`
{Update on|Any update on} [short]? {I’ve been refreshing all morning.|I need to know.}
{My uncle|My cousin|A bloke at work} {claims he knows|swears he’s met} [short]. {He claims this about everything.|I’m going to need proof.}
{Never mind the elections|Forget the economy}, {what’s happening with|how is} [short]?
[short] {for president|deserves a statue|has more sense than most of us}. {Write it on my grave.|}
<kids>[Kid] has drawn [short]. {It’s on the fridge.|There are seven of them now.}
{Has everyone seen|Everyone seen} [story]? {This is the news I want.|Finally, real journalism.|}
{Rooting for|I’m on the side of} [short]. {Completely.|No hesitation.|}
{Drove past|My cousin saw} [short] {today|yesterday}. {It’s real.|Smaller than I expected.}
{[story]. I love this country.|Of course it was in [oddcity]. Of COURSE it was.}
`),
  storm: b(`
{Our|The} trampoline is {gone|in a tree}. {Thank you, [storm].|If you see it, it answers to nothing.}
{Trains cancelled|No trains}, {buses cancelled|no buses}, me on the sofa {under two blankets|with the good biscuits}. {Stay in, everyone.|}
{Listening to|I’m lying here listening to} [storm]. {Something’s banging. I’ve decided it’s not ours.|The house is making noises I haven’t heard before.}
{If anyone|If anybody} {needs a hot meal|needs to charge a phone} on our side of [city], {we’ve still got power|the door’s open}. {[storm] can’t have everything.|}
{[storm] is|[storm]’s} {here|not messing about}. {Fence is in next door’s garden.|Bins are travelling.|Candles out, torches ready, crisps gone already.}
{Everyone okay|You all okay} {out there|near the river}? {[storm] just took a tree down on our road.|Check on your neighbours.}
{Power’s out.|No power.} {Typing this at 9%.|Playing cards by candlelight thanks to [storm]. Honestly? Lovely.}
{Three hours|Whole night} of [storm]. {The roof held. Good roof.|The dog and I shared a blanket.}
`),
  festival: b(`
{Lost|I’ve lost} everyone at the [fest]. {Found a churro. Priorities.|I’m by the big drum if anyone’s looking.}
{Thirty years|Every year since I was six} at the [fest] and {it still gets me|I still cry at the lights}.
<kids>[Kid] {won|has won} a goldfish at the [fest]. {We don’t have a tank. We have a salad bowl.|His name is already Kevin.}
{My feet|Feet} are {finished|dead}. {My heart is full.|} [fest], {same time next year|you’ve done it again}.
{The rain|Rain} held off for the [fest]! {Mostly.|A miracle by [city] standards.}
{[fest] is on!|[fest]!!} {Go hungry.|I’ve had [n] things on sticks.|The whole city smells of {sugar|smoke and oranges}.}
{At|Heading to} the [fest] {tonight|later}. {Look for the idiot in the yellow coat.|Who’s coming?}
{Best|Best bit of the} [fest] {this year|so far}: {an old couple dancing with nobody watching.|a brass band playing a pop song very seriously.|the little ones on their dads’ shoulders.}
<grump>[fest] {again|time again}. {Nowhere to park till {Sunday|Monday}.|Went for ten minutes. Stayed four hours. Fine.}
`),
};

/** Optional second beats, keyed by post category; '*' fits anywhere. */
export const TAILS: Record<string, string[]> = {
  '*': ['Anyway.', 'That’s all.', 'Anyway, how are you all?', 'As you were.', 'Carry on.', 'Not sure why I’m telling you this.', 'Tomorrow will be better.', 'Right. Tea.', 'Mad.', 'Life, eh.'],
  complaint: ['Rant over.', 'Thank you for listening.', 'I’ll be fine by Thursday.', 'Honestly.', 'I’m going for a walk.'],
  food: ['Recipe on request.', 'I’ll be thinking about it all week.', 'Leftovers tomorrow.', 'My stomach has no complaints.'],
  family: ['Love them.', 'Wouldn’t change a thing.', 'Send wine.', 'My lot.'],
  joke: ['I’ll get my coat.', 'Sorry.', 'Not sorry.', 'I’m here all week.'],
  question: ['Thanks in advance!', 'Asking for a friend.', 'Be honest.'],
  reflection: ['Goodnight all.', 'Look after yourselves.'],
};

export const LEX: Record<string, string[]> = {
  thing: 'phone,wallet,house key,left shoe,phone charger,tape measure,screwdriver,bus pass,water bottle,bike lock,lunch box,torch'.split(','),
  appliance: 'washing machine,fridge,boiler,dishwasher,kettle,car,fan,microwave,laptop'.split(','),
  homething: 'fence,back door,leaky tap,shelf,gate,garden light,bathroom tile,doorbell,wobbly chair,letterbox'.split(','),
  oldthing: 'dial-up internet,rewinding tapes with a pencil,phone boxes,the smell of a photocopied worksheet,burning CDs,the ice cream van with the broken tune,those sweets in the paper bags,knocking on a friend’s door to see if they’re in,the big TV that took two people to lift,pencil cases with secret buttons'.split(','),
  neighbour: 'man downstairs,woman across the road,old man at number 12,neighbour with the loud motorbike,postman,shy teenager next door'.split(','),
  booktitle: 'The Weight of Small Boats,A History of Tuesday,The Cartographer’s Daughter,Eleven Ways to Leave a Village,The Lighthouse Accountant,Salt in the Clocks,Everyone Here Is Lovely,The Museum of Almost'.split(','),
  showtitle: 'The Long Kitchen,Harbour Nights,Second Cousins,The Allotment,Dead Reckoning Bay,One More Winter,The Understudy'.split(','),
  veg: 'spinach,aubergines,courgettes,tomatoes,kale,peppers,cabbage,okra,carrots,beetroot,green beans,pumpkin'.split(','),
  fruit: 'mango,watermelon,peaches,cherries,papaya,figs,strawberries,plums,melon,persimmon'.split(','),
};

/** Dishes by language/region so dinner matches the address. */
export const FOOD: Record<string, string> = {
  any: 'dumplings,lentil soup,fried rice,roast chicken,noodles,tomato soup,flatbread,grilled fish,chicken stew,potato salad,an omelette,pancakes',
  English: 'mac and cheese,chilli,shepherd’s pie,tacos,burgers,a Sunday roast,pancakes,fish and chips,pot pie,cornbread,lasagne,curry',
  Spanish: 'tamales,arroz con pollo,empanadas,ceviche,tortilla,pozole,arepas,milanesas,enchiladas,lentejas,churros,mole',
  Portuguese: 'feijoada,pão de queijo,moqueca,bacalhau,coxinhas,caldo verde,farofa,brigadeiros,picanha',
  French: 'ratatouille,quiche,boeuf bourguignon,crêpes,onion soup,cassoulet,gratin,tarte tatin,poulet yassa,thieboudienne',
  German: 'schnitzel,potato pancakes,spätzle,goulash,red cabbage and dumplings,plum cake,lentil stew',
  Italian: 'carbonara,risotto,aubergine parmigiana,focaccia,ragù,gnocchi,tiramisù,arancini',
  Dutch: 'stamppot,pea soup,pancakes,bitterballen,mussels,apple tart',
  Polish: 'pierogi,żurek,bigos,potato pancakes,gołąbki,poppy seed cake',
  Russian: 'borscht,pelmeni,blini,syrniki,solyanka,honey cake',
  Ukrainian: 'borshch,varenyky,holubtsi,deruny,honey cake',
  Greek: 'moussaka,spanakopita,gemista,souvlaki,fasolada',
  Turkish: 'mantı,lentil soup,menemen,dolma,börek,köfte,baklava',
  Arabic: 'koshari,mansaf,tagine,couscous,falafel,stuffed vine leaves,kabsa,molokhia,maqluba',
  Persian: 'ghormeh sabzi,fesenjan,tahdig,ash reshteh,zereshk polo',
  Hebrew: 'shakshuka,challah,sabich,kugel,falafel',
  Hindi: 'biryani,dal makhani,dosa,chole bhature,rajma chawal,parathas,sambar,vada pav,kheer,fish curry',
  Urdu: 'nihari,biryani,haleem,karahi,seekh kebabs,parathas,kheer',
  Bengali: 'khichuri,hilsa curry,biryani,bhorta,pitha,beef tehari',
  Sinhala: 'kottu,hoppers,kiribath,fish ambul thiyal,dhal curry',
  Nepali: 'momo,dal bhat,sel roti,thukpa',
  Indonesian: 'nasi goreng,rendang,soto ayam,gado-gado,bakso,mie ayam,satay',
  Malay: 'nasi lemak,laksa,rendang,roti canai,satay,char kway teow',
  Filipino: 'adobo,sinigang,pancit,lumpia,kare-kare,halo-halo,lechon kawali,tapsilog',
  Vietnamese: 'phở,bún chả,bánh xèo,bánh mì,bún bò Huế,spring rolls',
  Thai: 'pad kra pao,som tam,green curry,khao soi,tom yum,mango sticky rice',
  Burmese: 'mohinga,tea leaf salad,shan noodles,ohn no khao swè',
  Khmer: 'fish amok,lok lak,num banh chok,kuy teav',
  Chinese: 'mapo tofu,hotpot,dumplings,zongzi,scallion pancakes,braised pork,beef noodles,tomato and eggs,congee',
  Japanese: 'ramen,okonomiyaki,curry rice,onigiri,oden,gyoza,nabe,tamagoyaki',
  Korean: 'kimchi stew,tteokbokki,bibimbap,samgyeopsal,japchae,seaweed soup',
  Swedish: 'meatballs,cinnamon buns,pea soup,gravlax',
  Danish: 'smørrebrød,frikadeller,cinnamon buns',
  Norwegian: 'fårikål,waffles with brown cheese,fish soup',
  Finnish: 'karelian pasties,salmon soup,cinnamon buns',
  Hungarian: 'goulash,lángos,chicken paprikash,chimney cake',
  Romanian: 'sarmale,mămăligă,ciorbă,cozonac',
  Serbian: 'ćevapi,burek,sarma,ajvar on everything',
  Croatian: 'ćevapi,black risotto,peka,burek',
  Swahili: 'ugali and sukuma wiki,pilau,chapati,nyama choma,samaki',
  Amharic: 'doro wat,shiro,injera,kitfo',
  'Haitian Creole': 'griot,soup joumou,diri ak djon djon',
};
/** Country-level overrides where the language alone would mislead. */
export const FOOD_BY_COUNTRY: Record<string, string> = {
  NG: 'jollof rice,egusi soup,suya,pounded yam,moi moi,pepper soup,puff puff', GH: 'jollof rice,waakye,banku and tilapia,kelewele,red red', ZA: 'bobotie,braai,bunny chow,pap and chakalaka,malva pudding', JM: 'jerk chicken,ackee and saltfish,curry goat,patties',
  TT: 'doubles,roti,pelau,callaloo', IE: 'stew,soda bread,colcannon,a chicken fillet roll', SG: 'chicken rice,laksa,chilli crab,kaya toast', ZW: 'sadza and stew,braai,mazondo', ZM: 'nshima and fish,ifisashi,vitumbuwa', UG: 'rolex,matoke,luwombo',
  IN: 'biryani,dal makhani,dosa,chole bhature,rajma chawal,parathas,sambar,vada pav,kheer,fish curry', AO: 'muamba de galinha,calulu,funge', MZ: 'matapa,peri-peri prawns,xima', NZ: 'a hāngī,pavlova,pies,fish and chips', AU: 'a snag on bread,pavlova,meat pies,a parma',
};

/** How people write laughter, by language. */
export const LAUGH: Record<string, string[]> = {
  Spanish: ['jajaja', 'jaja'], Portuguese: ['kkkk', 'kkkkkk', 'rsrs'], French: ['mdr', 'ptdr', 'haha'], German: ['haha', 'hahaha'], Indonesian: ['wkwkwk', 'wkwk'], Thai: ['555', '5555'], Korean: ['ㅋㅋㅋ', 'ㅎㅎ'], Japanese: ['笑', 'www'], Chinese: ['哈哈', '哈哈哈'],
  Arabic: ['ههههه', 'هههه'], Russian: ['ахах', '))))'], Ukrainian: ['ахах', '))))'], Vietnamese: ['haha', 'hihi', 'kkk'], Turkish: ['ahahaha', 'jsjsjs'], Greek: ['χαχα', 'haha'], Swedish: ['haha', 'hahaha'], Persian: ['خخخ', 'هاها'], Hebrew: ['חחחח'], Filipino: ['hahaha', 'HAHAHA'], Hindi: ['haha', '😂'], Italian: ['ahah', 'ahahah'],
};

export const SOURCES = ['The Meridian Post', 'Daily Lantern', 'Harbour Times', 'Slow Science', 'The Tuesday Review', 'Kettle Weekly', 'The Long Read', 'Everyday Economist', 'Weather & People', 'The Allotment Gazette'];
export const HEADLINES = b(`
Study: people who {hum while they work|nap at 3pm|talk to their plants|keep lists|own more than nine mugs} are {happier|harder to argue with|slightly taller than they think}
{Local|[city]} {man|woman|grandmother|teacher} {knits a jumper for a statue|returns a library book after [n2]0 years|finds own lost ring inside a {carrot|fish|loaf}|walks backwards to work for charity}
Why {everyone is suddenly|half the world is} {baking at midnight|keeping bees|writing letters again|buying second-hand lamps|learning the accordion}
The {village|street|island} where {nobody locks their doors|everybody has the same birthday|the shop runs on trust|cats outnumber people five to one}
{Seven|Nine|Five} {small habits|kind things|recipes} that {cost nothing|take ten minutes|survived three generations}
“I quit my job to {restore clocks|run a lighthouse|teach swimming to grandmothers|paint ferries}”: {one year on|no regrets}
Scientists {still can’t explain|have finally worked out} {why toast lands that way|how pigeons get home|yawning|where the socks go}
{Is this|This might be} the {quietest|friendliest|windiest|oldest} {café|bench|bus route|post office} in {the world|[country]}?
The case for {doing less|slower trains|longer lunches|boring holidays|writing things down}
{Meet the last|Forty years as the only} {typewriter repairer|night baker|lighthouse keeper|travelling projectionist} in [city]
What we {lose|gain} when we {stop knocking on doors|walk everywhere|eat lunch alone|share a kitchen}
Inside the {world championship|secret world} of {competitive ploughing|stone skimming|egg decorating|bus spotting|very small gardens}
`);

/** [top text, bottom text, picture] */
export const MEME_IMAGES: [string, string, string][] = [
  ['me: early night tonight', 'also me, 2:47am:', 'cat'], ['nobody:', 'my dad at every airport:', 'goose'], ['when the food arrives', 'and it’s for the next table', 'dog'], ['“quick call?”', 'three hours later', 'cat'],
  ['day 1 of the diet', 'day 1, 4pm', 'dog'], ['my last two brain cells', 'at 3pm on a Tuesday', 'goose'], ['me explaining the plot', 'to someone who didn’t ask', 'goose'], ['saves recipe', 'eats toast', 'cat'],
  ['the group project', 'the group:', 'dog'], ['“we should do this more often”', 'see you in four years', 'cat'], ['mum: we’re leaving in 5 minutes', 'mum, 45 minutes later:', 'goose'], ['one (1) minor inconvenience', 'me:', 'cat'],
  ['when you wave back', 'and they weren’t waving at you', 'dog'], ['adulthood is just', 'looking for the good scissors', 'cat'], ['my phone at 40%', 'my phone four seconds later', 'dog'], ['told myself I’d be productive', 'reorganised one drawer', 'goose'],
  ['how I sleep', 'knowing I left it till tomorrow', 'dog'], ['“it’s not that cold”', 'narrator: it was that cold', 'goose'], ['when someone sits next to you', 'on an empty bus', 'cat'], ['plans: cancelled', 'joy: unlimited', 'dog'],
  ['me: I’m a calm person', 'the printer:', 'cat'], ['the recipe: serves 6', 'me, alone:', 'dog'], ['Sunday, 7pm', 'the feeling:', 'goose'], ['when the wifi drops', 'and you meet your family', 'cat'],
];

export const EMOJI: Record<string, string[]> = {
  everyday: ['😅', '🙃', '☕', '🫠', '😌', '🤷'], complaint: ['😤', '🙄', '😩', '🤦', '😡'], joke: ['😂', '🤣', '😏', '🥁', '😅'], question: ['🤔', '👀', '🙏', '❓'], food: ['😋', '🍲', '🔥', '🤤', '🍽️', '❤️'],
  pets: ['🐾', '❤️', '😂', '🥹', '🐶', '🐱'], family: ['❤️', '🥹', '😂', '🥰', '👨‍👩‍👧'], work: ['😮‍💨', '☕', '💪', '🫡', '😴'], exercise: ['💪', '🏃', '🥵', '😮‍💨'], travel: ['✈️', '🌍', '😍', '☀️', '🧳'], recommendation: ['👌', '⭐', '🙌'], nostalgia: ['🥲', '❤️', '😌', '📼'],
  reflection: ['🌙', '❤️', '😌', '🕯️'], random: ['🤨', '🙃', '👁️', '🐌'], article: ['👇', '👀', '📰'], meme: ['😂', '💀', '😭', '🤣'], local: ['📍', '❤️', '🚧', '👀'], project: ['💪', '🤞', '😅', '🔨'], photo: ['📷', '😍', '✨'], dusk: ['🌅', '😍', '✨', '🧡'], hobby: ['❤️', '🙌', '🤓', '😅'],
  news: ['🎉', '🥹', '❤️', '🙏', '🥳'], sad: ['💔', '🕯️', '❤️'], birthday: ['🎂', '🥳', '🎉', '❤️', '🎈'], holiday: ['❤️', '✨', '🎉', '🙏'], event: ['👀', '🔥', '😮', '😂'],
};

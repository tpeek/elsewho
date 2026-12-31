/**
 * What people write about their hobbies and their work: one template per line,
 * in the same syntax as library.ts. These carry a lot of someone's page, so
 * every topic needs several lines that anyone could have written.
 */
const b = (text: string) => ({ text })

/** By interest id, see data/interests.ts. */
export const HOBBY_MOMENTS: Record<string, { text: string }> = {
  football: b(`
We had {71|68|74}% possession and lost. That’s football. {That’s also my life.|I’m going for a walk.}
<18+>Five-a-side tonight. {Hamstring has already sent its apologies.|We’ve got four players and somebody’s brother.}
<18+>{Second half|First half} was so bad I started {cleaning the oven|sorting the recycling|ironing}.
<kids>[Kid] asked why we support this team and I had no answer for [kidhim].
Up at an unholy hour for the match. {Worth it. (It was not worth it.)|Nil–nil.}
That referee needs {glasses, and a hug, and a different job|to come and sit with us for ten minutes}.
Scored today. {Off my face.|Off my shin.|I was looking the other way.} Still counts.
{My lucky scarf|The lucky shirt} {is in the wash|went missing at half time}. {So that’s on me, then.|We conceded within a minute. I’m not saying anything.}
<18+>{Ninety-third|Ninety-fourth} minute. {I’ve no voice and one shoe.|The man next to me kissed my head. We’ve never met.}
Went in goal {for five minutes|as a favour}. {Four–nil.|Nobody has asked me again.}
<pupil,term>got picked {third|fourth} at lunch. {moving up|i’m telling you so there’s a record}
`),
  basketball: b(`
<35+>Pickup game with {guys half my age|a bunch of students}. I have knees now. {I didn’t used to have knees, I just had legs.|They’ve introduced themselves.}
Hit a three from the corner and nobody saw it. {Nobody.|A dog saw it.}
The new nets at the park actually swish. {Went back twice.|I stood there just listening.}
Lost by one. Again. I’m going to be thinking about that free throw {when I’m eighty|all week|at my own funeral}.
{Tallest|Shortest} on the team {by a head|today}. {Still got blocked.|They keep passing to me like that’s going to help.}
Rim at the {school|park} court is {bent|a bit low} and {I’ve never played better|now I can’t play anywhere else}.
{Winner stays on.|Next basket wins.} We’ve been saying that for {an hour|forty minutes}.
Jammed my finger {in warm-ups|catching a pass}. {Typing this with the other nine.|It’s the size of a courgette.}
`),
  cricket: b(`
Rain stopped play. Then {play stopped play|tea stopped play}.
Broke a neighbour’s window. I am [age].
Out for a duck in front of {my entire family|a man walking his dog}. {He said “unlucky.”|Nobody mentioned it at dinner. That was worse.}
Test match on the radio, feet up, no plans. {Perfect day.|I’ve moved once, for biscuits.}
Dropped the easiest catch of my life and {they’ve made it a group sticker|I can still see it coming down}.
{Fielded|Stood} at {long on|third man} for {two hours|the whole innings}. {Touched the ball once.|Made friends with a cow.}
{Seven|Nine|Twelve} not out. {I’ll be mentioning this.|It took an hour and a half.}
We’ve lost the ball in the hedge {again|twice today}. {Same hedge. It must be full by now.|Last one was borrowed.}
Hit one into {next door’s pond|the river}. {Watched it float off. Four runs, though.|Someone’s uncle waded in. Hero.}
{Took a wicket!|Got a wicket today.} {He was laughing at my run-up.|It bounced twice, but it’s in the book.}
`),
  running: b(`
Ran {10k|8k|12k} {this morning|today}. The last two were mostly {bargaining|swearing}.
New shoes. I am now {4|3|6}% faster and 100% more smug.
Got overtaken by a man pushing a {double buggy|wheelbarrow}. {He said “morning!”|He wasn’t even breathing hard.}
<fog>Fog so thick {this morning|today} I ran past my own house.
Longest run yet! {Can’t do stairs! Very happy!|I’ve been lying in the hall for a while!}
Rest day. {My least favourite and best day.|I’ve looked at my shoes [n] times.}
{My watch|The app} says I ran through {a lake|a supermarket|someone’s house}. {Personal best, too.|Would explain the looks.}
Went out for a gentle {5k|half hour} and a goose had other ideas. {Fastest kilometre of my life.|He followed me to the gate.}
Went out for a gentle {5k|half hour} and got lost behind the industrial estate. {Eleven, in the end.|A security guard drew me a map.}
{Same woman|Same old man} on the same bench every {morning|run}. {Today: a thumbs up.|Today: held up seven fingers. A score, I think.}
<rain>{Ran|Went running} in that. {On purpose.|A man in a bus shelter clapped.}
`),
  cycling: b(`
Headwind on the way out, headwind on the way back. {Explain that.|I’d like to speak to whoever’s in charge.}
{Third|Second|Fourth} puncture this month. {I’ve named the pump.|Same tyre. Same bit of road.}
{80|60|45} km and one very good {pastry|sandwich}. {I went for the pastry.|In that order of importance.}
A driver waved me through and smiled. I’ve been thinking about it {for hours|all day}.
<boss,weekday>Rode to work every day this week. {Even Thursday. You all remember Thursday.|The shower at work and I are very close now.}
That hill {by the {reservoir|cemetery|old mill}|on the way home} has beaten me again. {I got off and admired the view. For ages.|I hate it. I’ll be back [weekday2].}
“There’s a cycle path the whole way.” {There was a cycle path for nine metres.|There was a staircase.}
{Cleaned|I cleaned} the chain. {Now I’m the one that needs a new kitchen floor.|It’s so quiet I keep checking it’s there.}
{Fell off|I fell off} at a standstill. {At the lights. In front of a bus.|Couldn’t get my foot out. Timber.}
`),
  gym: b(`
Leg day was yesterday. {Sitting is today’s problem.|I came down the stairs backwards.}
Finally hit the number I wrote on the fridge {in January|last spring}. {I’ve written a new one.|I told the fridge.}
Someone was doing curls in the squat rack and I said nothing because {I’m a coward|he was enormous}.
{Six|Four} months in. {The jeans fit differently and so does my temper.|I opened a jar today. First go.}
Carried all the shopping in {one trip|one go}. {This is what it’s for.|My fingers are white but I made it.}
{There’s a man|There’s a woman} at my gym who {sings on the rowing machine|brings a whole roast chicken}. {I hope nobody ever stops them.|Best part of my [weekday].}
Forgot my headphones. {Heard every single grunt.|Did the whole thing to somebody else’s playlist. Panpipes.}
{Spotted for|Got spotted by} a stranger. {We’ve been through something together now.|He shouted “ALL YOU” and it was not all me.}
Got the bar stuck {on my chest|halfway}. {Waited politely.|A very small pensioner sorted it out.}
`),
  swimming: b(`
Lane two has a man who swims like he’s being chased. {I’m in lane two.|We’ve all moved to lane three.}
Cold water {this morning|today}. Said some words the ducks hadn’t heard before.
{40|30|50} lengths. {Hair smells of chlorine until roughly next year.|Lost count at eleven, so let’s say.}
<young>Taught my nan to float today. She laughed the whole time.
Forgot my towel. {Dried off with a T-shirt and some paper towels.|Drip-dried in the car park like a cormorant.}
Forgot my {goggles|locker number}. {The lifeguard has seen it all before.|Spent ten minutes wandering about, dripping.}
{Got splashed|Overtaken} by {the under-tens|a woman doing backstroke with her eyes shut}. {Fair enough.|I’ve got a lot to think about.}
Water up my nose, {water in my ears|plaster floating past}. {Still the best hour of the week.|Same time Thursday.}
Learned to {breathe on both sides|do a tumble turn}. {I came up facing the wrong way.|Swallowed about a third of the pool.}
`),
  yoga: b(`
Fell asleep {in savasana|at the end of class} and snored. {Apparently I’m the talk of the class.|They left me there.}
Touched my toes. {They were surprised to see me.|Only the left ones.}
The teacher said “listen to your body.” My body said {chips|“go home”}.
{Balanced|Stood} on one leg for a whole minute. {The person next to me fell and took two others with them.|I did it at the bus stop as well.}
Someone’s phone went off in {the quiet bit|the last five minutes}. {It was the instructor’s.|A brass band. Full volume.}
{Rolled out|Got out} the mat {at home|in the front room} and {something under the sofa looked back|found four hair ties and a grape}.
{My hips|My shoulders} {are open, apparently|made a noise like a gate}. {Nobody warned me I’d feel things.|The whole row turned round.}
`),
  martialarts: b(`
<18+>Got thrown by a {twelve|thirteen}-year-old today. {Excellent technique, no notes.|She helped me up and said “good try.”}
Passed my grading!!! {Can’t lift my arms to celebrate.|My belt’s a different colour and I keep looking down.}
Bruise is the shape of {Italy|a duck|the number 7}.
{Spent|We spent} the whole class learning to fall over. {I’ve been training for this all my life.|I’m the best at it.}
Bowed to {the lift|the cash machine|a shop assistant} without thinking. {Too many evenings at the club.|Held it for the full two seconds as well.}
{Sparring|Sparred} with my {instructor|old teacher} {tonight|today}. {She’s sixty-three. I didn’t touch her once.|It was over before I’d finished my breath.}
Tied my belt wrong for {the third week|a year}. {Someone finally said.|It came off mid-kick.}
`),
  hiking: b(`
The sign said {40 minutes|“easy”}. The sign is a liar.
Got to the top and couldn’t see a thing. {Cloud. Just cloud. 10/10.|Ate a sandwich inside a cloud.}
Somebody had left a thermos of tea at the summit with a note that said “{go on then|for whoever needs it}.”
Blisters: {two|three}. Regrets: {none|the socks}.
We took the scenic route by accident. {For three hours.|There was a bull in it.}
<18+>{Met|Passed} a man coming down in {sandals|a suit}. {“Nearly there,” he said. We were not nearly there.|And me in the most expensive boots I’ve ever owned.}
Phone says {31,000|28,000|40,000} steps. {My feet would like to add something.|Then I walked to the shop, so.}
{Dropped|I dropped} my {lunch|hat|map} off a {ridge|bridge}. {Watched it go for a long time.|A sheep has it now.}
There’s always {one more ridge|a false summit}. {Always.|I sat down and had a word with it.}
`),
  birdwatching: b(`
Sat in a hide for {four|three} hours. Saw a pigeon. {It was a good pigeon though.|Two, if you count the car park.}
A kingfisher!! {Two seconds, tops. I’ve been grinning since breakfast.|I pointed so hard I dropped my flask.}
There’s an owl somewhere behind the house and I will find him.
My life list just hit {200|150|300}. {My family clapped politely.|I celebrated alone, in a bush.}
The heron is back at the pond. Same spot, same {attitude|bad mood}.
{Spent|I spent} twenty minutes creeping up on {a rare warbler|something with a white throat}. {It was a crisp packet.|A plastic bag. Lovely markings.}
{A robin|One sparrow} has worked out {which window is the kitchen|what time I get up}. {I’m being managed.|It taps.}
<spring>First swallow of the year. {I had to tell someone and the postman was nearest.|I’m not crying, I’ve got binoculars on.}
{Everyone|Six of us} in the hide went quiet at the same time. {Bittern.|Then someone’s stomach rumbled.}
`),
  fishing: b(`
Caught nothing. {Which was more or less the point.|Lovely day for it, though.}
It was THIS big. No I don’t have a photo. {Ask anyone. Nobody was there.|}
Up before the sun, thermos, folding chair, no signal. {Don’t find me.|I’ve told them I’ll be back by one.}
Hooked a boot. {An actual boot. Like in a cartoon.|Size nine. Good condition.}
The {heron|old boy} {on the far bank|opposite} has had {four|six}. {I’ve had a sandwich.|We’re not speaking.}
{Untangled|Been untangling} the same line for {forty minutes|most of the morning}. {It’s basically knitting.|I’ve started to respect it.}
Something took the bait and the rod. {I’m telling people it was a pike.|I just watched it go across the lake like a little boat.}
Something has my hat. {Whatever it is, it lives down there now and it’s dressed for it.|Wind took it, water kept it. Good hat.}
Put him back. {He gave me a look.|We’ll meet again, same corner, next [weekday2].}
`),
  gardening: b(`
<18+,summer>The courgettes have become a problem. {Please take some. Please.|I’ve started leaving them in unlocked cars.}
Slugs {14|9|22}, me 0.
<summer>First tomato of the year. Ate it standing in the garden like an animal.
<18+>My neighbour’s roses are better than mine and {she knows it|he’s very gracious about it, which is worse}.
<autumn>Planted bulbs today for a version of me who’ll have forgotten by spring.
<18+>Everything I was told would “take over” has died. Everything I paid for has died. The mint is {fine|in the kitchen now}.
{Dug up|I dug up} {a toy soldier|half a teapot|someone’s spoon} from under the {hedge|apple tree}. {It’s on the windowsill.|Hello to whoever lived here.}
<18+>Went out to pull one weed. {That was hours ago.|Three hours. I’ve got a wheelbarrow of them and a sore back.}
The {robin|cat from number 6} is {supervising|sitting in the bed I just raked}. {Management never lifts a finger.|I’ve planted round it.}
{Labelled|I labelled} all the seedlings. {In washable ink.|“Mystery 1” is doing really well.}
<winter>Nothing to do out there but {look at it|stand about with a mug}. {I’ve moved the whole border in my head.|One snowdrop. I’ve been out to see it four times.}
<spring>Seeds on every windowsill. {We eat on our laps now.|I’ve started talking to the beans.}
<rain>The water butt is full. {I can’t explain how happy that makes me.|I went out to check. In my socks.}
`),
  camping: b(`
The tent has a hole in it. {The hole is new. There was a noise first.|We can see one star through it.}
Nothing tastes as good as bad coffee made on a camp stove.
Forgot the {poles|pegs}. Drove home. Got the {poles|pegs}. Forgot the food.
Zero bars of signal and about a million stars.
Inflated the mattress by mouth. {I’ve seen things.|Flat by two in the morning. So was I.}
Something {outside|by the bins} was {breathing|eating} {last night|at about three}. {It was a cow.|We’ve agreed it was a hedgehog. A big one.}
{The family|The couple} in the next tent {brought a fridge|have fairy lights and a rug}. {We’ve got a torch and half a loaf.|We’re making friends.}
Everything I own smells of {smoke|wet dog and smoke}. {Not washing it.|People moved seats on the way home.}
`),
  surfing: b(`
Dawn session. Three of us and a seal. {The seal was best.|Nobody said a word for an hour.}
Flat as a plate all week and now it’s firing and I’m {at the dentist|stuck in a queue|looking after my cousin’s dog}.
Swallowed half the ocean but stood up for a full {four|six} seconds.
Sand in {my ears|the bed|everything}. {I found some in a sealed jar.|Still. Best morning in weeks.}
Snapped my leash and had to {swim in|walk back past everyone}. {Long way when you’re carrying your pride.|A kid handed me my board.}
Wetsuit was still wet from yesterday. {There’s no word for that feeling.|I made a noise. Gulls left.}
Someone paddled over just to say “{nice one|good wave}.” {I’ll be living on that till autumn.|To ME.}
`),
  foraging: b(`
Found the good mushroom spot. {No, I will not be telling you where.|I walked home a different way in case.}
<autumn>Blackberries all gone. Somebody else knows about my hedge.
Made nettle soup. {It tasted like a very healthy field.|My hands will forgive me by the weekend.}
{Three|Two} books say it’s edible. One says {“with caution”|“once”}. {It’s in the bin.|I’m having eggs.}
<spring>Wild garlic everywhere. {My coat smells like a restaurant.|I can’t stop. Every jar’s full of green.}
A dog walker asked what I was doing in the ditch. {Elderflower, I said. She nodded and left quite fast.|We’ve swapped numbers. She has a ditch too.}
Came home with {a hatful of|exactly nine} {chestnuts|sorrel leaves|hazelnuts}. {Dinner for one squirrel.|I feel like I’ve got away with something.}
`),
  stargazing: b(`
Saw Saturn’s rings through a stranger’s telescope tonight and said a word in front of his kids.
<~dusk>Clear sky at last. {Of course I’ve got to be up at six.|I’m out there in a dressing gown and two hats.}
Counted {eleven|seven|fourteen} shooting stars from the roof. {Ran out of wishes at seven.|I wished for the same thing every time.}
<~dusk>Waited {two hours|for ages} for the clouds to move. {They moved. Then the neighbour put his big light on.|They’re still there. I’ve learned their shapes.}
Showed {a passer-by|the pizza man} the moon through the telescope. {He said “oh” and then nothing for a minute.|He was late for everyone after us.}
<~dusk>That bright one isn’t a star, it’s Jupiter. {I tell people this at parties. I go to very few parties.|Go and look. Go on. I’ll wait.}
{My neck|My tea} {is frozen|gave up an hour ago}. {Andromeda, though.|Worth it for one smudge.}
`),
  baking: b(`
<18+,single>The sourdough starter is older than my longest relationship.
Cake sank in the middle. {I’ve filled it with cream and called it a design choice.|It’s a bowl now.}
{Three|Four} loaves in and I finally got the crust to sing. {It actually crackles, listen to bread, people.|I held it up to my ear like a shell.}
<schoolkids>Baked for the school sale. Bought my own cake back out of pity.
Used salt instead of sugar. {We don’t need to discuss it further.|Everybody took one bite and got very polite.}
{Proved|I proved} the dough in {the airing cupboard|bed, under the duvet}. {It’s bigger than me.|We both overslept.}
The recipe said {“fold gently”|“until glossy”}. {I don’t know what that means and at this point I’m scared to ask.|It never got glossy. It got tired.}
Macarons, attempt {four|six|nine}. {They have feet!|Flat. All of them. Delicious little failures.}
Flour in the {keyboard|butter dish|dog’s water}. {Four rolls. That’s what we’ve got to show for it.|The rolls are magnificent.}
Someone asked for the recipe and I had to admit it’s {off the back of the packet|mostly butter}.
`),
  cooking: b(`
My grandmother’s recipe says “cook until it’s done.” {Thanks, Nan.|There are no amounts. There’s a drawing of a pan.}
<18+>Made too much again. {Text me if you’re hungry.|I only know how to cook for eight.}
Set off the smoke alarm so now everyone knows {dinner’s ready|what I’m up to}.
Finally got the rice right. [Age] years old. Got the rice right.
Recipe said 20 minutes. It’s been an hour and I’m still {chopping|looking for the big pan}.
{Sharpened|I sharpened} the knives. {Tomatoes are scared of me now.|I’ve got two plasters on.}
<18+>Bought {a spice|a paste|a vinegar} for one recipe {in [oldyear]|years ago}. {It’s come round again. We’re reunited.|It’s moved house with me.}
“Season to taste.” {Whose.|I tasted it so many times there’s none left.}
<18+>{Made stock.|Stock’s on.} {The whole building smells like I know what I’m doing.|Six hours for two jars. I’d fight for those jars.}
Tried to flip it {like they do on the telly|without a spatula}. {It’s behind the cooker.|The ceiling had some.}
`),
  coffee: b(`
<18+>New grinder arrived. {I can hear colours.|It sounds like a small plane. Sorry, everyone downstairs.}
<18+>I said I’d cut down to two cups. {These are large cups.|It’s ten past nine and I’ve had two cups.}
<boss>The café by work changed their beans and I’ve decided to take it personally.
<18+>My morning coffee is the only meeting I look forward to.
Barista remembered my {name|order}. {I live there now.|I walked out taller.}
“Notes of {blueberry|cedar|tangerine}.” {It’s coffee. But then I tasted it and sort of… yes.|I got “wet dog.” In a good way.}
<18+>Weighed the beans. Timed it. Water at {93|94} degrees. {Knocked it over.|Then put milk in it, don’t tell anyone.}
Had a decaf by accident and {had a nap in a chair|couldn’t work out who I was}.
Drinking {instant|petrol station coffee} at {a friend’s|the in-between bit of a long drive}. {It’s about the company.|You know what? Fine.}
<teen>had one coffee. {tidied my room and then someone else’s|my handwriting’s got faster}
`),
  bbq: b(`
<18+>{Fourteen|Twelve|Nine} hours on that brisket. Gone in {nine|eleven} minutes.
It started raining the second I lit the coals. We carried on. {Umbrella in one hand, tongs in the other.|Someone held a tray over me like I was royalty.}
Everyone’s an expert when somebody else is holding the tongs.
{Click the tongs twice.|Two clicks of the tongs.} {It’s the law.|They won’t work otherwise.}
Smoke follows me. {I moved. It moved.|Whichever side I stand. It’s personal.}
{My neighbour|The man next door} leaned over the fence and just {inhaled|said “what time?”}. {He’s got a plate now.|That’s how we met, actually.}
{Ribs|Chicken}: perfect. Corn: perfect. {My eyebrows: gone.|The salad: untouched, as is right.}
Ran out of charcoal with {one|half a} chicken to go. {It’s in the oven. We’re not proud.|I looked at the garden chairs for a bit.}
`),
  tea: b(`
Found the good teapot at the back of the cupboard and now I’m someone who uses the good teapot.
There’s no problem so big a second cup won’t at least delay it.
<boss>Someone at work microwaved their tea. HR has not responded to my email.
Made a tea. {Found the last tea. Next to it, the tea before.|Forgot the tea. Found the tea. Cold. Start again.}
{Asked for tea|Ordered tea} {in a café|on a train} and got {a cup of warm water and a bag on the side|it with the milk already in}. {I said thank you. I’m not made of stone, but I said thank you.|We need to talk as a society.}
{My aunt|A friend} brought back tea from {the mountains|a market somewhere}. {No label. It tastes like a rainy afternoon.|I’m rationing it.}
Three minutes. Not two. {I’ve lost friends over this.|I’ve got a timer. Yes, for tea.}
Dunked too long. {There’s a biscuit at the bottom of this somewhere.|We observed a moment’s silence.}
`),
  streetfood: b(`
Ate something on a stick. {No idea what. Going back tomorrow.|Then another one, to be sure.}
The best meal of my month came from a cart with no name and one lightbulb.
The queue was forty minutes. {I’d do it again right now.|I know everyone in it now.}
{Sauce|Chilli oil} on my {shirt|shoe|chin until about four o’clock}. {Nobody told me.|It’s how you know it was good.}
She only makes {forty|sixty} a day and I got {the last one|number thirty-nine}. {I didn’t share. I want to be honest about that.|The man behind me sat down on the kerb.}
Asked for “not too spicy.” {She laughed. She called her sister over and they both laughed.|I can hear my own eyes.}
<18+>{My usual|My favourite} stall {wasn’t there|had moved} today. {Walked round the block twice. I wasn’t ready.|Found it two streets on. Hugged a stranger.}
`),
  knitting: b(`
Dropped a stitch eleven rows ago. Only noticed now. {Lie down with me on the floor.|I’m going to call it a feature.}
Finished the jumper! {One sleeve is for a much larger person.|It fits. It FITS. Somebody.}
I don’t have too much yarn. I have not enough evenings.
Knitted on the train and {three separate strangers told me about their grandmothers|a man asked if I take orders}.
{Untangling|Rewinding} a ball the {cat|whole family} has been at. {Four hours. I’ve found the middle. I think it’s the middle.|This is the hobby now.}
{It’s a hat.|It was going to be a hat.} {It’s a very good tea cosy.|It’d fit a horse.}
Counting. Don’t talk to me. {…Forty-one. No. Start again.|Somebody talked to me.}
Second sock. {There’s never a second sock.|I’ve got nine first socks.}
`),
  woodworking: b(`
Made a table. It rocks a bit. {So does the floor, so really it’s perfect.|Everyone’s got their knee on it, being kind.}
You can never have enough clamps. I have {26|31|19}. Not enough.
Sawdust in my coffee, sawdust in my ears, best {Sunday|day} in weeks.
Built a birdhouse and a wasp moved in. {Fine. Congratulations to the wasp.|He’s got a lovely porch.}
Measured it in {centimetres|inches}. Cut it in the other one. {I own a very small shelf.|It’s a stool now.}
{Found|Someone was throwing out} {an oak door|a church pew|a broken piano}. {It’s in the hall. I’ve got plans. Nobody can get to the bathroom.|I drove home with it sticking out of the window.}
{Lost the pencil.|Where’s the pencil.} {Behind my ear.|I’ve got eleven pencils. Had.}
The {drawer|lid} {slides|closes} with that little {whoosh|sigh}. {I’ve done it forty times.|I made people come and listen.}
`),
  pottery: b(`
<18+>It was supposed to be a vase. {It’s an ashtray now. Nobody here smokes.|It’s a “vessel.”}
The kiln giveth and the kiln taketh away.
First mug that actually holds water! {I’m never drinking from anything else.|It holds about a third of a tea.}
Clay {in my hair|under every nail|on the ceiling}. {Went to the shop like that.|Eight minutes at the wheel, that’s all it took.}
{Everyone’s|The whole family is} getting bowls {this year|again}. {Wonky ones. They’ll act surprised.|They’ve asked, gently, if I’ve tried plates.}
The glaze was meant to come out {blue|pale green}. {It came out like a storm. I love it.|Brown. Everything comes out brown.}
Opened the kiln and {one had exploded|somebody’s handle was in my pot}. {It took its neighbours with it.|We’re all being very grown-up about it.}
`),
  sewing: b(`
Hemmed my own trousers and I’d like {a parade|it mentioned in the paper}.
Sewed the pocket shut. On the outside. With confidence.
Bought fabric for a project so I can put it with the other fabric for the other projects.
{Who|WHO} used my good scissors on {paper|a pizza box|tape}? {I can wait.|I’ve lined everyone up.}
Unpicking. {Again.|The whole zip.} {I’ve spent longer undoing this dress than making it.|The seam was perfect. It was just on the wrong side.}
{A stranger|The woman in the bakery} asked where I got my {skirt|coat|bag}. {“I MADE it” I shouted, at a volume.|I was so calm. (I was not calm.)}
<18+>The machine {jammed|ate the thread} {three times|at the last inch}. {Turned it off, went for a walk, came back. Fine. It just needed space.|I read the manual like a letter from an ex.}
Found the lost needle. {With my foot.|You can guess.}
`),
  photography: b(`
Took {400|600|250} photos. Kept three. One of them is {my thumb|slightly in focus}.
Got up at 4:30 for the light and the light didn’t come.
<35+>Found a roll of film from {2006|2003|1998} in a drawer. {Terrified. Excited. Terrified.|It’s nine photos of a car park and one of my best friend laughing.}
Best camera is the one you have with you, unless it’s mine, which was {at home|out of battery}.
Asked {a fisherman|a man selling brooms} if I could take a portrait. {He combed his hair first. That’s the photo.|“Why me?” he said. That’s why.}
Asked an old couple if I could take a portrait. {They held hands without me saying anything.|She fixed his collar. I got that one.}
{Lens cap.|Left the lens cap on.} {For the whole ferry crossing.|That’s all I’m going to say about today.}
{Everyone|Forty people} pointing at the sunset. {I turned round and shot their faces instead.|Nobody saw the fox behind us.}
Lay down in {a puddle|the road} for a shot. {It’s blurred.|A lady asked if I needed an ambulance.}
`),
  painting: b(`
Painted the same hill for the {ninth|sixth|twelfth} time. The hill is winning.
There is blue on the ceiling. I was painting at a table.
Sold one! {To someone I’m not related to!!|She asked which way up. I told her it’s her decision now.}
Drank the {paint water|brush water}. {Not for the first time.|It’s mostly ochre, I’ll live.}
{Hands.|Why are hands so hard.} {I’ve put everyone’s in their pockets.|Everyone in my paintings is holding a loaf.}
It was finished on Tuesday. {Then I kept going.|I should have stopped at Tuesday.}
{Someone|A little boy} watched me paint {at the harbour|in the park} for {twenty minutes|ages}. {“You’ve missed a bit.” He was right.|Then he gave me a leaf.}
`),
  guitar: b(`
Learned a new chord. My ring finger is seeking legal advice.
Neighbours knocked. {Not to complain. To request.|To ask if I knew a second song.}
Restrung it for the first time in {two|three} years and it sounds like a different, happier guitar.
{Pick’s|The pick’s} inside the guitar. {Shaking it over my head like a man possessed.|There are four in there. It’s a maraca now.}
{Been playing|I’ve played} the same {four bars|riff} since {Monday|lunchtime}. {The walls know it.|Someone in the next room just finished it, in tune.}
F. {It’s still F.|I can do F now. Not when anyone’s looking.}
<18+>Played {round a fire|at a friend’s leaving do} {last night|at the weekend}. {Everyone knew the words and nobody knew the key.|I know three songs, and I played them [n2] times.}
`),
  music: b(`
Ears ringing, feet dead, voice gone. {What a night.|I’d go again right now.}
The support act was better. {There, I said it.|There were nine of us watching. We know.}
<35+>Heard a song from when I was sixteen in the supermarket and just stood there by the {lentils|cheese}.
Vinyl shop closed down. I bought too much on the last day and carried it home like a body.
{Stood behind|I was behind} the tallest man in [city]. {I saw a lovely gig on his phone.|He turned round and swapped with me. Hero.}
The drummer dropped a stick {and didn’t miss a beat|and somebody threw it back}. {Best bit of the night.|We all saw. We all loved him.}
The drummer smiled at us. {I’ve decided it was at me.|Row four has not recovered.}
They played {the old one|THAT song} as {the encore|the very last thing}. {A whole room of people pretending they had something in their eye.|I’d already left to beat the queue. I’ll never forgive myself.}
Bought the T-shirt. {It’s a tent.|They only had small. I’ll grow into being smaller.}
`),
  singing: b(`
Choir tonight. {We sounded like one enormous nervous animal and then, for about eight bars, like angels.|The tenors got lost. We found them near the end.}
Sang at my cousin’s wedding and didn’t cry until the second verse.
Shower acoustics are wasted on shampoo.
{Hit|I hit} the high note {in the car|on the stairs}. {Nobody was there. It happened.|A dog three gardens away answered.}
The conductor said “{lovely, now again but in tune|altos, be brave}.” {We were not.|I’ve written it inside my folder.}
Lost my voice {the day before the concert|at the worst possible time}. {I’ll be mouthing it with real feeling.|Honey, ginger, silence. The family seem happy.}
Karaoke. {I was asked to give the microphone back.|I picked a duet and nobody came up. I did both parts.}
`),
  dancing: b(`
Salsa class. Stepped on four people. Made four friends.
<old>My knees are [age] but my hips haven’t been told.
Danced in the kitchen till the {pasta boiled over|neighbours joined in through the wall}.
Went left. Everyone else went right. {I was leading, if you think about it.|I bowed and carried on.}
Got paired {in class|for the slow one} with a retired {bus driver|judge}. {Lightest feet in the city.|He counted out loud the whole way. Bless him.}
The teacher said {“again”|“once more”} [n] times. {I’ve got the first eight counts and nothing after that.|My calves have left the chat.}
Wedding at the weekend. {First on the floor, last off it, shoes unaccounted for.|I did The Move. People made a circle.}
`),
  reading: b(`
Finished it at 2am and now I miss people who never existed.
I bought a book to go with the other books I haven’t read.
Someone on the {train|bus} was reading my favourite novel and I had to sit on my hands not to say anything.
Library fine: {14.60|9.20|22}. Worth every page.
DNF at page {212|160|90}. Life’s too short and so was the plot.
Missed my stop. {Chapter 19.|He’d just found the letter. What was I supposed to do.}
<18+>Lent {someone|a friend} my copy of “[booktitle]” in [oldyear]. {I still think about it.|I saw it on their shelf last week. I said nothing.}
{Second-hand copy|My copy} has notes in the margin{.|, in green ink.} {“No!!” on page 88. I agree completely.|I like them more than the book.}
{One more chapter.|Just to the end of the chapter.} {The chapter was eighty pages.|I’ve said that [n2] times now.}
<rain>Rain on the window, book, blanket. {Phone’s in another room. I had to get up to post this.|I’ve cancelled nothing, because I had no plans. Bliss.}
`),
  writing: b(`
{800|600|1,100} words today. Deleted {900|700|1,200}.
My main character has stopped speaking to me.
Rejected again, but {they misspelled my name, so technically it was someone else|she wrote “do send us the next one.” I’ve framed it}.
{Killed off|I’ve killed} {the uncle|the best character} {before breakfast|today}. {Had to go for a walk.|He had it coming. I’m devastated.}
Spent {an hour|the whole morning} on one sentence. {It’s “She sat down.”|Took it out again after lunch.}
Someone in the café said a perfect line and I wrote it on my hand. {It says “not with THOSE knees.”|Now I can’t read it.}
Notebook by the bed for ideas. {Last night’s says “lighthouse but it’s soup.”|This morning it just said “NO.”}
`),
  history: b(`
Fell down a rabbit hole about {medieval bread laws|Roman plumbing|a duke who was afraid of cheese}. {Ask me anything.|I’ve told everyone I’ve met today.}
The guide said “we don’t know why they built it” and I’ve never felt closer to our ancestors.
Found my great-grandfather’s signature in an old parish book today. Same terrible handwriting as me.
Read every single sign in the museum. {They turned the lights off around me.|I’d been left behind by the group by the second cabinet.}
{There’s|Somebody left} a {thumbprint|paw print|child’s scribble} in a {brick|clay pot|floor tile} from {eight hundred|two thousand} years ago. {I had to go and sit down.|I put my thumb next to it. Through the glass.}
Old map in the {library|town hall} shows {a river|a gallows|a windmill} where our street is. {Explains the damp.|I’ve started telling people we’re from the windmill.}
My uncle gave me {a box of medals|a tin of letters} he “doesn’t know anything about.” {That’s my winter sorted.|Nobody in this family writes the YEAR on anything.}
`),
  languages: b(`
Ordered in the local language. They answered in English. {We both pretended it went well.|I carried on. I’d practised.}
I can now say “the horse eats an apple” in {four|three} languages and have never once needed to.
Dreamed in my second language for the first time! {I was still lost, but in the second language.|I was arguing with a bus driver. I WON.}
<18+>Told the {baker|taxi driver} I was {pregnant|a carrot} instead of {embarrassed|hungry}. {She was very supportive.|One letter. One letter’s difference.}
The owl {is disappointed in me|has started sending messages at dinner}. {I’ve got a [n]1-day streak and I still can’t ask where the station is.|I did a lesson in the toilet at a wedding.}
Understood a whole joke on the radio. {A whole one. I laughed on time.|It wasn’t even funny. I nearly cried.}
Turns out there’s a word for {the wobble in a chair|wanting to be asked to stay|the day after a party}. {I’ve needed that my whole life.|I’ve used it four times since breakfast.}
`),
  meditation: b(`
Ten minutes of sitting quietly. Nine of them were about lunch.
<30+>Tried to clear my mind and remembered an embarrassing thing from {2011|2009|2014}.
Left my phone at home for a whole walk. {Nothing happened. It was lovely.|I kept patting my pocket like it was a dog.}
“Notice the sounds around you.” {A drill. A drill and a man shouting “Kevin.”|Someone’s frying onions. I noticed that quite hard.}
{Sat by|Went and sat by} the {river|big tree} for a while. {Didn’t fix anything. Wasn’t trying to.|A duck sat next to me. We both had a think.}
Day [n] of {breathing on purpose|getting up ten minutes early to sit still}. {I shouted at a cupboard, but later than usual.|I think it’s doing something. The kettle seems quieter.}
{My leg|One foot} went to sleep before my mind did.
`),
  chess: b(`
Lost to a kid at the park who was also eating an ice cream.
I had mate in two. {I saw it on the bus home.|He saw it before I did and he was very nice about it.}
We’ve been playing the same postal game since {spring|last winter} and I’m still in trouble.
Offered a draw. {He just laughed.|She looked at the board, then at me, then at the board.}
{Knocked|I knocked} the board over with my sleeve. {I was losing. Nobody believes me.|We put it back from memory and now I’m winning, somehow.}
Old men {at the tables|by the fountain} let me play today. {I lasted eleven moves. They clapped me on the back.|There’s one who hums when he’s about to ruin you.}
Queen. Gone. {Move nine.|I touched it. I had to move it. I touched it.}
`),
  gaming: b(`
“One more level” I said, at 11pm. {Hello from the other side.|It’s a different day now.}
Got carried by a stranger called {xX_Dave_Xx|soup_wizard|MumsLasagne92}. {Thank you. Wherever you are.|I’d follow them into a real war.}
<18+,sibling>My niece beat me at the game I bought her. Twice. In the tutorial.
Finally finished it after {140|90|210} hours and just sat there through the entire credits.
Spent {two hours|the whole evening} on {the character’s hat|the haircut}. {You can’t see it in the helmet.|Haven’t started the game.}
There’s a fishing bit. {I haven’t saved the world in three weeks.|The kingdom can wait.}
{Update: 84 GB.|It’s updating.} {I had one hour. ONE.|I’ve read a book, a real one.}
I’ve saved every potion for {the final boss|“when I really need it”}. {Finished the game with 212 potions.|I’ll be buried with them.}
Died to the same {bat|chicken|ladder} [n] times. {I’m not angry. I’m just going to stand outside for a bit.|It’s always the ladder.}
<teen>you can’t pause it, mum. {it’s ONLINE|we’ve been over this}
`),
  boardgames: b(`
Game night ended in silence. {She bought the railway. She KNEW I needed the railway.|Somebody flipped the board. There are sheep everywhere.}
The rules are {34|28|51} pages. The arguments are longer.
<18+>Won for the first time since {2019|2017|2021} and nobody would take a photo.
Missing one {wooden sheep|blue cube|tiny king}. {We’re using a chickpea.|Hoover’s being questioned.}
“It’s really simple once you get going.” {It was not. It’s been three hours. I’m a baron?|We’re on turn two.}
{My cousin|One of my friends} counts everyone’s {points|cards} out loud. {We love him. We’re going to bury him in the garden.|That’s why he isn’t told about Thursdays.}
Played the {co-operative|team} one so nobody would fight. {Everyone’s fighting.|We lost to a cardboard volcano and blamed each other.}
`),
  anime: b(`
Episode {9|11|7}. I’m not okay. If you know you know.
Told myself I’d watch one. {That was [n] episodes ago.|I’ve watched a season.}
<sibling>Rewatching from the start with [sibling], who’s asking all the right questions.
Subs or dubs? {I’m not getting into it. (Subs.)|I’ve lost a flatmate over this.}
{The opening|The new opening} is so good I {never skip it|do it in the shower}. {With the arm movements.|I don’t know a single word and I know every sound.}
They’ve {animated the soup|spent the whole budget on one bowl of noodles}. {I paused it. I looked at it. I went and made soup.|Hungry now.}
Filler arc. {Forty episodes of a beach.|I’m watching it. I’m watching all of it.}
`),
  tech: b(`
I have a drawer of cables and I’m not taking questions, {or throwing any away|except “do you have a mini-USB,” because yes}.
Updated everything overnight and now nothing knows where the printer is.
Automated the lights. {They now go off when I sit still too long. I’ve built a gym teacher.|There’s no way to turn on the bathroom without the internet.}
<parentAlive>Set up [parent]’s new {phone|tablet}. {The password’s on the fridge. In capitals. With “PASSWORD” above it.|It rang while I was still explaining how to answer it.}
{The speaker|The smart speaker} {laughed|said “okay”} in an empty room. {It’s in the garden now.|I said thank you, in case.}
<18+>Bought a robot vacuum. {It’s stuck under the sofa and it’s sent me four messages about it.|It’s mapped the house. It knows about the cupboard.}
{Fixed it|I fixed it} by {turning it off and on|blowing on it}. {Years of experience.|They think I’m a wizard. I’ve said nothing.}
`),
  coding: b(`
Side project number {14|11|23} is going great (day one).
It works on my machine and that’s where it’ll be staying.
<parentAlive,!old>Taught my dad what a loop is. He said “so, like laundry.” Yes. Exactly like laundry.
Wrote a script to save me ten minutes. {It took nine hours. I’ll break even in spring.|It runs. It emailed everyone.}
<18+>Past me left a comment: {“don’t touch this”|“fix later, sorry”|“???”}. {I touched it.|From four years ago. Hi.}
Explained the bug out loud to {a rubber duck|a houseplant}. {Solved. Didn’t even get to the end of the sentence.|It judged me.}
{Zero|No} errors. {I don’t trust it.|I’ve run it four more times to be sure.}
It was a time zone. {It’s always a time zone.|Eleven hours of my one life.}
`),
  cars: b(`
<18+>It’s not leaking, it’s marking its territory.
Washed the car. {Rain in approximately four minutes.|A single bird has been waiting for this moment.}
<18+>{Two|Three|Six} years in the garage and today she turned over first time. I may have hugged the bonnet.
<18+>Three bolts left over. {I’m sure it’s fine.|It’s lighter now. That’s an upgrade.}
<18+>There’s a rattle. {It stops when anyone else is listening.|I’ve taken out everything that rattles. It’s me. I’m the rattle.}
<18+>The mechanic {called|rang} {the others|his brother} over to look at it. {Never a good sign.|They took photos.}
{300,000|280,000|410,000} on the clock {today|this morning}. {Pulled over and everything.|I bought it a new air freshener. It’s earned it.}
Oil under my nails, {knuckles skinned|a spanner lost somewhere in there}, {wipers finally work|one indicator fixed}. {Good day.|Call it even.}
<teen>can name every car on this street. {can’t drive one|the neighbours think i’m planning something}
`),
  trains: b(`
Stood on a freezing platform to watch a diesel go past. {Worth it.|The driver waved. The DRIVER WAVED.}
The old line is reopening!! {I’ve told everyone I know and got two “oh nice”s.|I’ve got my sandwiches planned.}
Window seat, long bridge, no headphones. That’s the whole hobby.
{Eleven|Seven} minutes late and nobody minded but the man with the clipboard. {The man with the clipboard is me.|It’s going in the notebook.}
Took the slow one on purpose. {It stopped at a station with a goat on it.|Forty-one stops. I got off at none of them.}
Night train. {Woke up in a field, in fog, not moving. Best hotel I’ve ever had.|The man in the top bunk snores in time with the rails.}
Model railway’s {reached the hall|gone round the back of the sofa}. {Visitors have to step over the viaduct.|There’s a tiny me on the platform.}
`),
  fashion: b(`
Thrifted a coat today that has clearly seen things.
I own forty tops and nothing to wear. {The maths is the maths.|I’m wearing the same one as yesterday.}
Wore the bold trousers. {Two compliments and one honk.|A child pointed. I took it well.}
{Shoes|New shoes}: beautiful. {Walking: no.|I’m carrying them.}
{Matched|I matched} {the curtains at the restaurant|a sofa in a shop window}. {I sat very still and nobody could find me.|Entirely by accident. I’m not changing.}
Mirror at home: yes. {Shop window at the corner: who dressed this person.|Photo from the party: no no no.}
{Moths.|The moths got the good jumper.} {They’ve got taste, I’ll give them that.|One sleeve. Just the one sleeve.}
`),
  thrifting: b(`
<18+>Got a lamp shaped like a {goose|pineapple|foot} for almost nothing. My home is complete.
<18+>Went in for a mug, came out with a {sideboard|typewriter|rocking horse} and no way to get it home.
Found a book with a pressed flower and a love note in it, dated {1974|1961|1982}. It was signed only “R.”
Somebody else picked up {the jug|the chair} while I was “having a think.” {Never have a think.|I followed them round for a bit in case they put it down.}
The label said {“as seen”|“works, sort of”}. {It does not work, sort of.|My favourite kind of label.}
{A whole box of|Eleven} {buttons|keys|door handles} for {pennies|the price of a bun}. {I’ve no use for them and I’ve never been happier.|One of them’s going to be exactly right one day.}
A box of old postcards, all to somebody called Hilda. {Who was writing to Hilda every week?|“Weather poor, thinking of you.” Forty of them. I’ve had to sit down.}
<18+>Bought back {a jumper|a vase} I gave away {last year|in [oldyear]}. {It missed me.|I paid MORE.}
`),
  diy: b(`
It’s a five-minute job. It’s been {two|three} weekends.
Put the shelf up. Shelf came down. {Put the shelf up somewhere else.|The shelf lives on the floor. It’s a bench.}
<18+>The previous owners painted over everything, including, I’ve just learned, {a window|a light switch|a moth}.
<18+>I own a drill now. Everything looks like it needs a hole.
<18+>{Fourth|Third} trip to the hardware shop {today|this weekend}. {He just says “back again” and points at the screws now.|I’m on first-name terms with the washers.}
<18+>Took up the carpet. {There’s another carpet.|Newspaper from 1968 underneath. I’ve got nothing done since.}
<18+>{Water everywhere.|There’s a small fountain in the hall.} {Found the stopcock, though. So that’s a win.|“Hand-tight” was not tight enough.}
The spirit level says it’s straight. {My eyes say it’s not. The house is the problem.|The house and the spirit level have never met.}
`),
  dogs: b(`
I know every dog on this street and none of the owners.
<!dog>Went to the park without a dog and felt like a spy.
<dog>[Dog] heard the cheese from two rooms away.
{Met|I met} a {greyhound|dachshund|very large fluffy one} called {Susan|Trevor|Biscuit|Colin} today. {That’s it. That’s the news.|I said goodbye to the dog and forgot to say it to the man.}
A dog {leaned|sat down} on my foot at the {crossing|bus stop}. {I let two buses go.|I’ve been chosen.}
<dog>[Dog] has a favourite stick. {It’s a branch. It’s most of a tree.|It takes two of us to get it through the front door.}
<dog>[Dog] has hidden the lead. {And is now sitting by the door, looking let down.|It was in the bed. Both of us pretended to be surprised.}
<dog>{Half past five|Ten to six}. [Dog] {put one paw on my face|sighed at me until I got up}. {Fine. FINE.|It was a very nice walk, actually.}
<dog>Said the word “{walk|bath|vet}” by accident. {We spell it now. [Dog] can spell.|There’s no going back from that.}
Somebody’s dog {stole my sandwich|ran off with my hat} {in the park|on the beach}. {The owner was mortified. I was honoured.|Cleanest theft I’ve ever seen.}
`),
  cats: b(`
<cat>[Cat] brought me a leaf. {I have to act like it’s gold.|I’ve put it on the shelf with the others.}
<cat>I bought a bed. [Cat] is in the box.
<cat,night>[Cat] has remembered something urgent about the hallway.
There’s a cat {at the garage|in the bookshop|outside the chemist} that lets me {stroke it twice|sit near it}. {Not three times. I’ve learned.|We’ve got an understanding.}
{A ginger tom|A small grey cat} followed me {home|half a mile}. {Looked at the house. Left.|I’ve never felt so assessed.}
<!cat>I don’t have a cat. {A cat has been in my kitchen since four.|There’s a dish by the back door, though. Just in case. For whoever.}
<cat>[Cat] {is on the clean washing|has sat on the one page I need}. {I live round [cat] now.|Nobody’s allowed to move. House rule.}
Slow-blinked at a cat in a window. {It slow-blinked back. I’ve had a great day.|The owner was behind it. She did too, to be fair.}
`),
  plants: b(`
New leaf on the monstera!! {I’ve texted everyone.|I’ve taken its photo. It’s taken a lot out of both of us.}
I said no more plants. This one was {sad and it was on sale|just sitting there}.
The fern died while I was reading an article about how not to kill the fern.
{Repotted|I repotted} {everything|the big one} {on the good rug|in the bath}. {There’s more soil out than there ever was in.|It’s sulking. I’d be the same.}
Turns out it’s been plastic {since I bought it|for two years}. {I’ve been WATERING it.|Best plant I’ve ever had.}
The cactus {flowered|has flowered}. {Once in nine years. I nearly missed it because of the bins.|One day only. I’ve cancelled things.}
Asked {a neighbour|a friend} to water the plants while I was away. {They’re doing better than when I’m here.|There’s a pond in the hall.}
`),
  parenting: b(`
<smallkids>[Kid] has discovered the word “actually.”
<smallkids>[Kid] asked for the blue cup. I gave [kidhim] the blue cup. It was the wrong blue cup.
<smallkids>Bedtime started at seven. {It’s nearly nine.|That was a while ago.} We’re on the {fourth|fifth} glass of water.
<kids>{Nobody tells you|They don’t tell you} how much of it is {looking for one shoe|cutting things into smaller things|saying “shoes” over and over}. {Shoes. SHOES.|I’d still do it all again.}
<teens>[Kid] {answered a question with a full sentence|came down for dinner without being called}. {I’m acting normal.|I’ve got to be careful not to scare it away.}
<schoolkids>{There’s a letter|Found a letter} at the bottom of [kid]’s school bag. {Dated March.|Underneath it, a banana. Also from March, I think.}
<kids>Hid in the {bathroom|car} for {four|ten} minutes. {Found the good chocolate I’d hidden from myself.|They slid a drawing under the door.}
<!kids>Babysat for {a friend|the neighbours} {last night|today}. {I’ve been asleep since.|How do they have so many ELBOWS.|He won every argument. He’s four.}
<18+,!kids>My friend’s toddler {handed me a stone|called me “the big one”}. {It’s mine now. I’m keeping it for good.|I’ve never been so flattered.}
<18+,!kids>{Held|I held} a friend’s baby {for an hour|today}. {My arm’s gone and I’d do it again.|She looked at me like I owed her money.}
`),
  travel: b(`
<18+>Missed the connection. {Found the best noodles of my life in the wrong city.|Six hours in a station with a piano in it. I know everyone now.}
I pack for three days like I’m being evacuated.
<18+>The hotel room {was|is} exactly the size of the bed and I’ve never been happier.
<18+>Got my old passport out. {Who is that. Who cut their hair.|Sand fell out of it.}
{Looking at|Been looking at} maps again. {Nothing’s booked. Everything’s planned.|There’s a town called “Nowhere Else” and I need to go.}
<18+>A stranger {on a ferry|in a hostel} once told me {“never eat facing a wall.”|“always go up the tower second.”} {I think about it every week.|Best advice I’ve ever had, and I never got a name.}
<18+>I still have the {key|spoon} from a {guesthouse|café} in [tripcity2]. {They were very nice about it.|I mean to post it back every year.}
Learned to say {“thank you”|“delicious”|“sorry”} in {nine|six} languages. {“Sorry” gets the most use.|It’s all you need, really.}
`),
  roadtrips: b(`
Three hours in and we’ve already stopped four times. {Once for a giant fibreglass prawn.|Nobody will admit whose bladder it is.}
“I know a shortcut.” {We’re in a field.|It’s added an hour. It had a lovely church in it.}
The snacks for the whole drive were gone before the motorway.
<18+>{Whoever|The person who} drives picks the music. {That’s the law and I’m the law.|I’ve regretted this rule since the second album.}
Pulled over for {cherries|honey|melons} from {a table with a tin on it|an old man in a lay-by}. {Best thing I’ve eaten all year.|He told us which road to take. He was right.}
{The satnav|The map} says {turn left|we’ve arrived}. {Into the sea.|We’re in the middle of a roundabout.}
{Windows down|One hand out of the window}, {nobody talking|bugs on the glass}, {that long flat bit|sun going}. {I could do another eight hours.|I never want to get there.}
`),
  volunteering: b(`
Sorted {300|200|450} kilos of donated tins today. {Most of them were chickpeas.|Somebody gave us a tin with no label. It’s on the shelf. We’re all curious.}
Beach clean {this morning|today}. {Forty|Twenty|Sixty} of us, {sixty|ninety} bags, one very confused crab.
The lady at the food bank remembered it was my birthday. I only told her once, in {March|the spring}.
{Drove|I drove} {Mr Achterberg|Mr Oduya|Mr Lim} to his appointment. {We were early, so we went and looked at the boats.|He told me about 1958 the whole way.}
Taught {six|four} people to {use email|fix a puncture|read a bus timetable} today. {One of them taught me to whistle with two fingers.|Somebody cried. It was me.}
{Soup|Serving soup} till {nine|eight}. {A man told me it needed salt. It did. We fixed it together.|Ran out of bowls, used mugs. Better, honestly.}
<18+>I said I’d do {one shift|an hour}. {That was in [oldyear].|I’ve got a key now.}
`),
  environment: b(`
Planted {60|40|110} trees with the local group. Can’t feel my back. {Worth it.|They look like sticks. Give them a minute.}
<18+>The river’s clear enough to see the bottom again. {When I was a kid you couldn’t see your own hand.|There’s a shopping trolley down there, but it’s a CLEAR shopping trolley.}
The repair café is {on Saturday|back this weekend}. {Bring your toaster.|Last time a man brought a cuckoo clock and it took five of us.}
{Counted|We counted} {bees|butterflies|frogs} for {the survey|an hour}. {Nineteen. One twice, probably.|I’ve never looked at a hedge for that long. There’s so much going on.}
{Compost|The compost} is {steaming|alive}. {I bring people to see it.|This is what I’m like now.}
Picked up {a bag|two bags} of rubbish on the way {home|to the bus}. {Someone across the road started too. We never spoke.|Seven bottles, one shoe, a trophy for darts.}
They left the verge to grow {this year|like we asked}. {It’s all poppies.|It’s so loud. The insects, I mean. It’s LOUD.}
`),
  community: b(`
The street party is back on! {Somebody find the bunting.|Someone’s already fallen out about the gazebo.}
<snow>Whoever shovelled my steps this morning, I will find you, and I will bake for you.
<18+>Meeting about the crossing went on for two hours but {we’re GETTING THE CROSSING|we’ve agreed to have another meeting}.
<18+>{Borrowed|I borrowed} a ladder from {number 14|the flat upstairs} in {spring|June}. {They’ve borrowed it back. It’s got its own diary.|We’re best friends now. I’ve still got it.}
The notice board says {“LOST: dignity”|“piano, free, you carry it”|“to whoever keeps feeding Mr Biscuits: stop”}. {I love it here.|I’ve read it four times.}
{Someone|A neighbour} left {plums|marrows|eggs} on {every doorstep|the wall} with a sign saying “{take some|please, God, take some}.”
{Eleven|Nine} of us {turned up|came} to {paint the hall|clear the alley}. {One brush.|We talked for three hours and painted a door.}
The {shop on the corner|bakery} {opened late|was shut} {today|this morning}. {Six of us stood outside being worried. She’d overslept.|There were four people with soup by noon.}
`),
  astrology: b(`
I don’t believe in it, but that WAS a very {Scorpio|Gemini|Virgo} thing to do.
Mercury isn’t even in retrograde. {This is just my personality.|I checked. Twice. I’ve got no excuse.}
My horoscope said “avoid {ladders|water|old friends}.” {I’ve never been so ready for something.|I’d already done it by nine.}
Asked {the new flatmate|a man at a party} what time he was born. {He rang his mum to check. I like him.|“Lunchtime,” he said. LUNCHTIME.}
Today’s stars: “a small change brings joy.” {I had the other cereal. Honestly? Yes.|I took the other stairs. There was a cat.}
Today’s stars: “expect a message.” {It was the dentist.|I’ve been looking at my phone like it owes me money.}
{Full moon.|It’s a full moon.} {Explains the queue at the post office.|I cried at a bus timetable. Now it makes sense.}
{My sun sign|My chart} says I’m {patient|good with money}. {I read that standing up, because I couldn’t wait for the chair.|My chart hasn’t met me.}
`),
  film: b(`
<18+,weekday,afternoon>Cinema to myself on a [weekday] afternoon. {Peak living.|I sat in four different seats.}
Cried at an animated {potato|snail|kettle}. Not ready to talk about it.
Everyone said the ending was a twist. It was on the poster.
Watched it for the tenth time and only just noticed the {clock|man in the window|second dog}.
{Stayed|I always stay} for the credits. {There’s someone called “Assistant to the Horse.”|The cleaner and I nodded at each other.}
The person {behind me|two seats along} explained the plot to their friend, all the way through. {They were wrong, too.|I turned round very slowly.}
The person {behind me|two seats along} unwrapped one sweet for eleven minutes. {A whole scene. The sad one.|When it finally went in, somebody clapped.}
Black and white, subtitles, {three hours|nothing happens}. {I was gripped. I want everyone to know I was gripped.|Slept beautifully.}
“It’s like {a western but in a bakery|a love story but they’re both wrong}.” {Sold.|I’ve been trying to explain it since Friday.}
`),
  tv: b(`
<married>We agreed to watch it together. I’ve seen three ahead. This marriage hangs by a thread.
Season finale tonight. {Nobody ring me.|I’ve got snacks in the order I’ll need them.}
They cancelled it on a cliffhanger. {I’ll be writing the ending myself, for me.|She’s still in the lift. She’ll be in that lift for ever.}
{Six|Four} seasons in and I’ve just learned his name. {I thought it was “Craig.”|I’ve been calling him “the hat.”}
{Six|Four} seasons in and I’ve just worked out they’re sisters. {A lot of things make sense now.|I thought it was a very intense office.}
“It gets good in season three.” {That’s thirty hours. I could learn to weld.|Okay. It did get good.}
Fell asleep mid-episode and it carried on without me. {Someone’s dead and there’s a horse.|Everyone’s in a different country.}
The detective {always eats soup|never locks his car}. {I’ve stopped caring who did it.|This is what the show’s about, if you ask me.}
Rewatching {the old one|the first series}. {Everyone’s phones are so big and everyone’s so young.|I know every line and I still shout at the door scene.}
`),
  volleyball: b(`
Took a serve to the face and said “good serve” like a professional.
{Beach court|Outdoor court}, last game before dark, nobody keeping score. That.
We came {fourth! Out of five!|third! Out of four!} Progress!
“MINE,” said {both of us|three of us}. {It landed between us.|Heads were banged. Nobody’s.}
Dived for it. {Got it! Sand in places I’ll be finding for a week.|Didn’t get it. Skinned both knees like a six-year-old.}
{Serve|My serve} went {backwards|into the car park|onto the roof}. {Again.|We’ve stopped buying the good balls.}
Net was {too high|sagging in the middle} and {nobody could agree|we played to the sag}. {It suited me.|Shortest team, best night.}
`),
  tennis: b(`
Double-faulted on match point. {Going to live in the woods now.|I can hear it when I shut my eyes.}
My backhand has gone missing. {If found, please return.|I just run round it.}
<parentAlive,!old>Beat my dad for the first time ever. He’s demanding a stewards’ enquiry.
Lost {6–0, 6–1|6–1, 6–0}. {That one game, though.|He apologised at the net. That was the worst bit.}
{There’s a|The} {wasp|puddle} on the baseline {again|and it’s not moving}. {We’re playing round it.|It’s won more points than me.}
Hit it clean over the fence. {Into a wedding, by the sound of it.|Somebody threw it back with a note.}
My doubles partner is {seventy-four|sixty-nine}. {I do the running, she does the winning.|He’s got a drop shot that should be illegal.}
`),
}

/**
 * By industry id, see data/work.ts. In these, <at-fire/police> is for people at
 * those kinds of place, and <as-nurse/doctor> for jobs with either in the title,
 * hyphens for spaces. Anything about a ward, a bus or a haircut needs one.
 */
export const WORK_MOMENTS: Record<string, { text: string }> = {
  health: b(`
Patient told me I have “{kind elbows|a trustworthy neck}.” Adding it to my CV.
<at-hospital>Twelve hours on my feet and the vending machine ate my money.
<at-hospital>Someone brought the night shift a tray of pastries and I nearly proposed.
Every time I say “it’s been quiet today” I am punished for it.
<at-hospital>An old man on the ward asked for my number so he could “keep an eye on me.” He’s 91.
<at-hospital>{Three|Two} double shifts this week. My shoes have filed a complaint.
<at-hospital>Good news on the ward today. The kind you don’t get to talk about but carry home anyway.
{Found|I found} {four|three} pens in my hair. {None of them mine.|One of them works.}
A patient’s {granddaughter|little boy} drew me. {I’ve got wings and a very big watch.|It’s on my locker. I look tired in it. Fair.}
Ate lunch at {half past four|ten to five}. {In a cupboard. It was a nice cupboard.|Half of it.}
<at-hospital/clinic,!as-clerk/reception>Someone I looked after last {winter|year} came back just to say hello. {Walked in. WALKED.|I had to go and count bandages for a minute.}
“Is it meant to be this colour?” {Every day. Someone asks me every single day.|No. No, it isn’t.}
<at-clinic>Three generations in the waiting room and one cough between them. {It’s been handed down.|The grandmother’s winning.}
<at-clinic>The waiting room fish {gets more post than I do|has had a birthday card}. {Signed by two families.|Somebody’s told him about their hip.}
<at-clinic>A boy brought his {bear|rabbit} in to be weighed first. {Four hundred grams. In perfect health.|The toy was very brave. The boy, less so.}
<at-clinic>“While I’m here…” {There are four more things. There are always four more things.|He had a list. The list had a second page.}
<at-dentist,!as-reception>Asked him about his holiday with both hands in his mouth. {He told me. All of it.|I’ll never learn.}
<at-dentist>“I floss every day.” {Nobody has ever said that and kept eye contact.|We both knew. We moved on.}
<at-dentist>A little girl left {a note for the tooth fairy|her tooth} at the front desk. {She’d like it passed on. We’ve passed it on.|She’d put a price on it.}
<at-dentist>Somebody fell asleep in the chair today. {Mid-filling. I’ve never been so flattered.|Snored. We all whispered till he woke up.}
<at-dentist>We give out stickers. {A man of fifty asked for two.|A retired colonel took the dinosaur.}
`),
  school: b(`
A student asked if I was alive when they invented colour. Colour.
<as-teacher/lectur,!at-primary,!as-maths/music/pe/art>Marking {90|60|120} essays. {Seventy|Fifty} of them begin with “Since the dawn of time.”
<longjob,as-teach/lectur/counsel>One of my old students just served me coffee and remembered my name.
<as-teach,!at-college>Kid handed in homework with a bite taken out of it. {No dog. He just got hungry.|I’ve given it seven out of ten.}
<rain,!at-college>It rained so it was indoor break. That is all I have the strength to say.
<as-teach,!at-college,!as-maths/music/pe>Had a kid read out loud in class for the first time all year today. Pretended I had something in my eye.
<as-teach,!at-college>Parents’ evening tonight. {Pray for me.|I’ve got two pens and a flask.}
<as-teach/counsel,at-secondary>Someone called me “mum” in front of the whole class. {He’s fifteen. We’ll never speak of it.|I said “yes, love” without thinking. Now there’s two of us.}
<at-primary>Glue. {Everywhere. I’ve got glue on my GLASSES.|We had eleven glue sticks this morning. Now we have lids.}
<as-teach,!at-college>{Confiscated|I confiscated} a {frog|whoopee cushion|very realistic spider}. {It’s in my drawer. I’m weirdly attached.|The whole class is behaving, so now I’m worried.}
<as-teach,at-secondary>{Confiscated|I confiscated} a love letter. {The spelling was better than in the essay.|I gave it back. I’m not a monster.}
<as-teach/lectur,!at-primary>“Is this going to be on the test?” {It’s a fire drill, Marcus.|We were looking at a rainbow.}
<as-teach,!at-college>{Lost my voice.|My voice went by third period.} {I’ve been running the room on eyebrows.|Quietest they’ve ever been. I should’ve thought of it years ago.}
Lost property has {nine left shoes|a wedding ring|a trombone} in it. {Nobody’s come. Nobody ever comes.|There’s a story there and nobody will tell it.}
The photocopier knows when it’s {Monday|exam week}. {It can smell it.|We’ve started saying good morning to it.}
Somebody has drawn a very good horse on the {whiteboard|fire door}. {We’re not cleaning it off.|Whoever it was: see me. I’d like to buy it.}
The corridor’s gone quiet. {Too quiet.|That’s never good news.}
The bell went {four|eleven} minutes early. {Nobody corrected it.|I’ve never seen a building empty so fast.}
There was cake in the staff room at ten. {There was no cake in the staff room at ten past.|I was in a meeting. I’ll never forgive that meeting.}
<!at-college>Found a note in a {library book|coat pocket}: “don’t tell Miss.” {I haven’t told Miss.|I’ve been wondering about it all day.}
<as-secretary,!at-college>“He forgot his lunch.” {Fourth one today. I’m running a restaurant.|It was a whole melon.}
<as-secretary,!at-college>Rang home about a temperature. {Grandad came, in slippers, running.|Mum, dad and two aunts turned up.}
<as-librar>A book came back today that was due in {1998|2003}. {With an apology.|There’s a bus ticket in it from another country.}
<as-librar>“It’s got a blue cover and somebody dies.” {Found it in four minutes.|I’ve never felt so alive.}
<as-librar>Two of them were whispering so quietly the whole room was listening. {It was about crisps.|I moved closer as well.}
<as-pe>Eleven children, one ball, no rules by the end. {Final score: one nosebleed and a draw.|The whistle’s up a tree.}
<as-pe>He forgot his kit, so he ran it in his school shoes. {He won.|He’s asked if he can keep doing that.}
<as-music>Thirty recorders. {I can still hear it. I’m at home.|I’d like it noted that I asked for ukuleles.}
<as-music,at-secondary>One of the sopranos came back from the holidays a bass. {Nobody warned me.|He’s as surprised as I am.}
<as-maths>“When will I ever use this?” {She was splitting a pizza bill three ways by lunch.|I’ve got a speech for that. They know the speech.}
<as-caretaker>Got two footballs, a shoe and somebody’s homework off the roof. {The homework was good.|There’s a wasp up there. We have an understanding.}
<as-caretaker>I’ve got a hundred and four keys. {One of them opens nothing. I’ve tried.|I know them all by feel. It’s my party trick.}
<at-college>My oldest student is {seventy-nine|eighty-two}. {She’s the only one who does the reading.|He sits at the back and passes notes.}
<at-college>Last class of the day. {Six people, four coats still on, one of them brilliant.|The heating went off at eight and nobody left.}
<at-college>A student fell asleep in the second row. {He’d been up since four, baking. We let him sleep.|Everyone lowered their voice. It was very sweet.}
<at-college>Somebody’s mum came to her first class today. {Her son dropped her off. He took a photo at the gate.|She’d sharpened six pencils.}
`),
  retail: b(`
<!at-market>Customer asked if the “back” was a real place or just something we say.
<!at-market>If it doesn’t scan, it is not free. You are the {ninth|sixth|twelfth} person today.
<!at-market>Inventory day. If anyone needs me I’ll be counting {mugs|socks|light bulbs} until I die.
<at-store>Somebody returned a kettle with water still in it.
<!at-market>We closed at nine. A man knocked at nine-oh-four and pointed at his wrist like I was late.
A little girl paid for her mum’s present entirely in coins and told me to keep the change. It was two cents.
<at-store>They’ve moved the seasonal aisle again. Nobody can find anything, including us.
<at-store>A man asked me to help choose a tie for his first date. {He came back to tell us it went well. We all cheered.|He’s sixty-eight. We went with the blue.}
<at-store>A lady asked me to guess her size. {No. I’ve been doing this too long.|There’s no right answer and she knew it.}
<!at-market>Same {song|playlist} for {eleven|nine} weeks. {I hear it in the bath.|I know what the saxophone is going to do and I can’t stop it.}
“I’m just looking.” {So am I, madam. So are all of us.|Three hours, they looked.}
<!at-market>Dropped a whole {tray of eggs|shelf of jam}. {It went on for longer than you’d think.|Everyone went “wheyyy.” Including the manager.}
<!at-market>Somebody left a birthday cake at the till. {She came back running. We’d put a candle on it.|We’re guarding it like a crown.}
<at-market>Set up in the dark. {Home by two with one turnip.|The pigeons were here first.}
<at-market>I swap whatever’s left with the flower stall at closing. {My kitchen looks like a wedding.|Nobody in my street has ever been short of tulips.}
<as-fish>“Is it fresh?” {It was in the sea this morning, madam. It had plans.|It’s fresher than I am.}
<at-market>The wind took {the awning|all my price signs} at nine. {Everything was one price till lunch.|Three of us ran after it.}
<at-market>A dog had half a {cheese|sausage} off the next stall. {He looked so proud.|His owner bought the other half. Good man.}
<at-market>Same woman every morning, same three {tomatoes|lemons}. {Today she took four. I didn’t ask.|She picks them like she’s hiring them.}
<at-market>My voice has gone. {The bananas haven’t.|At home I asked for the salt and they heard me next door.}
<at-market>Somebody haggled with me for twenty minutes over one {onion|lemon}. {I gave it to him. He’d earned it.|He paid full price in the end and shook my hand.}
<at-market>Eleven months of the year I know everybody’s dog and nobody’s name. {In the twelfth they all bring cards.|The dogs don’t mind.}
`),
  food: b(`
<at-kitchen/cafe>Table of {twelve|fourteen}, separate bills, one of them paid in vouchers from another restaurant.
<morning,at-bakery>Up at 3:40 to do the dough. The street is so quiet you can hear the traffic lights change.
<at-kitchen>Someone sent back the {soup because it was “too wet.”|ice cream because it was “very cold.”}
<!at-bakery>The dishwasher broke on {a Saturday|the busiest night of the year}. {I will not be taking questions.|My hands are prunes.}
<at-kitchen,as-waiter/owner/manager>A couple came back for their anniversary. I served them on their first date. Didn’t tell them.
<at-kitchen/cafe>Dropped a full tray and the whole room clapped. Thank you, you’ve been a wonderful audience.
<at-kitchen/cafe>New menu goes live tomorrow and I’ve eaten nothing but {test risotto|trial custard} for four days.
<at-kitchen/cafe>“We’ll just have tap water and {the bread|a look at the menu}.” {For three hours.|They left me a drawing instead of a tip. It’s a good drawing.}
<at-kitchen/cafe>Regular’s usual, before he’s sat down. {He looked at me like I’d done magic.|Today he wanted something else. We’re all shaken.}
<at-kitchen>Smell of {onions|frying oil} is in my {hair|coat|pillow} for good. {The dogs on my street adore me.|I noticed someone on the bus breathing in.}
<at-kitchen>Kitchen’s {38|41} degrees. {The butter’s given up. So has Luis.|I stood in the walk-in fridge and thought about my choices.}
<at-kitchen>{He proposed|A man proposed} at table {six|nine}. {She said yes, and then the lights went out. Unrelated. Nobody believed us.|The ring was in the tiramisu. She was very nearly fast enough to eat it.}
<at-cafe>“Just a normal coffee.” {We have eleven. None of them is called that.|I gave him what I drink. He nodded.}
<at-cafe>A man’s been writing his novel at table four since {spring|last year}. {One tea a day. I’m in it now. I’ve got a limp.|He asked me for a word for “sad, but with a hat.”}
<at-cafe>Wrote “{Brain|Clove|Moth}” on somebody’s cup. {It’s loud in here, all right.|They’ve kept it.}
<at-cafe>The milk steamer has started singing. {Two customers hummed along.|It’s nearly a tune. We’ve called someone.}
<at-bakery>Sold out of {the round ones|buns} by half past seven. {There was nearly an incident.|A man asked if there were any in the back. There’s flour in the back.}
<at-bakery>Wedding cake went out in the van today. {Four tiers, eleven speed bumps.|We all stood in the road and held our breath.}
<at-bakery>There’s flour in my {ears|phone|shoes}. {It’s structural now.|I’ve stopped asking how.}
<at-bakery>A little boy pressed his whole face on the glass and said “that one.” {It was the display one. It’s cardboard.|It was the biggest. Obviously it was the biggest.}
<at-bakery>The oven’s got a cold corner. {We put the ugly ones there. The ugly ones sell first.|We don’t talk about it in front of the oven.}
<at-bakery>They spelled the name for me down the phone, for the cake. {I iced what I heard.|“Happy Birthday Bee For Bravo.”}
<at-bakery>Smelled of bread on the bus again. {A woman leaned in. We didn’t speak of it.|Somebody asked where I’d been, as if it was somewhere wonderful.}
<at-bakery>The starter’s older than the apprentice. {It’s better behaved.|It’s got its own shelf and, I’m told, opinions.}
<at-hotel>A guest asked for a room away from the lift, the stairs and the street. {I’ve put him in the garden.|I gave him the same room and said it was special.}
<at-hotel>Left behind this week: {a trumpet|one ski|a set of teeth}. {Nobody’s rung.|It’s at the desk. It’s nice to have company.}
<at-hotel>An old couple checked in today. Same room, same week, since {1979|1984}. {We don’t let anybody else have it.|They’ve got their own mugs in the cupboard.}
<as-housekeep>Forty sheets by {eleven|noon}. {I fold in my sleep.|I can do a swan. Nobody asked for a swan. They’re getting swans.}
<at-hotel>“What time is breakfast till?” {Ten. It’s nine fifty-nine and he’s on the stairs.|Ten. Same man every morning, one minute past.}
<at-hotel>Fire alarm at {three|four} in the morning. It was toast. {Thirty people in the car park getting to know each other.|I’ve now seen everybody’s pyjamas.}
<at-hotel>Somebody’s written “{the pillows understood me|smells of my aunt, five stars}” in the guest book. {I’m framing it.|I’ve read it out to the whole staff.}
<at-hotel>A guest asked what there is to do round here. {I drew her a map. It’s mostly bakeries.|“Nothing,” I said, “and it’s lovely.”}
<at-hotel>The key for room {nine|six} came back in the post. {With a card. “Sorry. Lovely beds.”|It’s better travelled than I am.}
`),
  build: b(`
Whoever wired this house in the {eighties|seventies} had a sense of humour.
<at-site>Client changed his mind about the wall. The wall is finished. {The wall was always going to be finished.|He’d like it “a bit more left.”}
<old,at-site/roof>Drove past a place I built in my twenties. Still standing. Slowed down and everything.
Measured twice, cut once, still wrong.
Found a newspaper from {1961|1954|1972} behind a panel today. {The weather was bad then too.|Someone had done the crossword.}
<rain,at-site/roof>Rain stopped work at ten so we played cards in the van till {lunch|three}.
First day on the new site. Somebody has already lost the good ladder.
Client’s gran brought us tea on the hour, every hour. {Best site I’ve ever worked on.|I’ve had eleven. I can see through walls.}
Client’s little girl wore a hard hat all day and told us where we’d gone wrong. {She had a point about the door.|She’s got a clipboard. I called her “boss.”}
“While you’re here, could you just…” {It’s been two weeks.|I’ve now fixed a gate, a bike and a cuckoo clock.}
Wrote my name on the inside of the wall before we closed it up. {I always do.|Next to somebody else’s from 1948.}
<at-site/roof>{The radio|Our radio} only gets {the farming news|one station}. {I could tell you the price of barley.|Six grown men, whole chorus, up a scaffold.}
Lost my tape measure. {It was on my belt.|It’s in the wall. It’s staying in the wall.}
`),
  transport: b(`
<at-bus/rail,as-driver/conductor>Kid on the {7:15|8:05} has been showing me a new drawing every day this week. Today I was in it.
<as-lorry>Six hours of motorway and the radio only gets one station and it is all {polka|panpipes}.
<at-haulage/courier,as-driver,!as-fork>Delivered a {wardrobe|piano stool|fridge} to the fourth floor. The lift works. They told me after.
<at-bus>Somebody left a single {crutch|roller skate|wedding shoe} on the bus. I have so many questions.
<as-lorry/bus-driver/taxi/train-driver>Sunrise from the cab this morning made up for the 4am start. Mostly.
<as-taxi>My passenger fell asleep and I drove round the block once so he could finish the dream.
<as-lorry/delivery/taxi>The sat nav sent me down a farm track again. {The farmer waved. We’re basically friends.|He’s put up a sign. It’s got my number plate on it.}
<as-delivery>“Leave it with a neighbour.” {The neighbour was a goat.|Which one? They all came out. They all wanted it.}
<as-delivery>“Leave it somewhere safe.” {I put it in the kennel. The dog signed for it, more or less.|It’s in the wheelbarrow, under a cabbage. I left a map.}
<as-bus-driver>Whole bus sang happy birthday to {an old lady|a woman in a paper crown}. {I did an extra lap of the roundabout.|I’m not supposed to use the microphone for that. I used the microphone for that.}
<as-delivery/lorry>Nineteen boxes. {Address says “the blue door.” They’re all blue.|The one at the very back is the first drop. Every time.}
<as-lorry>Night run. {Just me, the cat’s eyes and a flask.|There’s a fox at the same junction at the same time. I flash the lights for him.}
<!at-air>Delayed by {a swan|a bull|a very old tortoise}. {You should see the form for that.|He would not be hurried.}
<at-bus/rail/air>The board says on time. {The board hasn’t looked outside.|The board’s an optimist.}
My {flask|soup}’s leaked all over my bag. {My sandwiches are a stew now. I’ve eaten worse.|I found out by sitting down.}
Up at {ten to four|half past three}. {Me and one very confused blackbird.|The whole city asleep and me looking for my other sock.}
The vending machine at work gave me two. {I told nobody. I’m telling you.|Best thing that’s happened since the new seats.}
Whoever had my locker before me {ate a lot of nuts|had a very long beard}. {We’ve never met. I know everything about him.|I find new evidence every week.}
<at-bus/rail/taxi>Somebody rang to ask where we are. {We’d like to know too.|I could see him from the window. He waved.}
<at-bus/rail>New timetable’s out. {It was written by somebody who’s never met a hill.|It assumes nobody ever needs the toilet.}
<at-bus/rail/air/taxi>Lost property today: {a cello|one crutch|a birthday cake with a bite out of it}. {How has nobody rung about it.|It’s on the desk. We say good morning to it.}
<at-bus/rail>Somebody’s retiring after {thirty-one|forty} years. {We got him a clock. He’s spent his whole life looking at a clock.|His whole family came along on the last run.}
<at-rail,as-conductor/attendant>“Does this train stop at…” {It does now.|He was on the one going the other way. We waved.}
<at-rail>A little boy knows more about the engine than I do. {He corrected me, politely, in front of everyone.|He’s six. I’ve asked when he can start.}
<at-air>A {pink suitcase|cardboard box} went round {nine|eleven} times today. {How has nobody claimed it.|It looked lonelier every lap.}
<at-air>A little girl waves at the planes from the fence. {She’s there every Sunday. We look for her now.|Everybody waves back. Everybody.}
<as-pilot/flight>Woke up and had to look at the {curtains|light switch} to see which country it was. {It was mine.|Wrong twice.}
<as-pilot/flight>Somebody clapped when we landed. {One man. Very slowly.|I nearly bowed.}
<as-flight>“Can you open a window?” {We’re quite high up, sir.|Third one this month.}
<as-check/baggage>Weighed a bag for a man who’d packed {a whole cheese|two bricks|an anvil}. {He was very calm about it.|We don’t ask.}
<as-dispatch>“I’m outside the big tree.” {Found him. To be fair, it was a very big tree.|There are nine hundred trees.}
<as-dispatch>Three radios, two phones and one of me. {I answered a banana at lunch.|Somebody’s gone to the right street in the wrong town.}
<as-dispatch,longjob>I’ve talked to one of the drivers on the radio for years. Met him today. {He’s TALL.|We didn’t know what to say without the crackle.}
<at-haulage/courier>{Four|Nine} hundred boxes marked fragile. {One marked “not very.”|The one we dropped was cushions. Somebody up there likes us.}
<at-haulage/courier>We’ve got a crate of {garden gnomes|trophies|left gloves} with no address on it. {They’ve been here a month. They’re staff now.|We’ve all had a guess.}
<at-haulage,!as-lorry>Everything in here beeps. {I heard it when I reversed out of bed.|You learn which one means move.}
<at-haulage,!as-lorry>Nobody’s been up to shelf {nineteen|forty-one} since the last manager. {There’s a box that just says “MAYBE.”|We found a Christmas tree. Decorated.}
<at-courier>It’s always the smallest box that weighs the most. {I don’t know what’s in it. I know how my knees feel.|“Careful, it’s heavy,” she said, after.}
<at-courier>Somebody ordered {forty rubber ducks|one single spoon}. {Next-day delivery. It’s urgent, then.|I’d love to know. I’m not allowed to ask.}
`),
  office: b(`
We had a meeting to prepare for the meeting. {The meeting was then cancelled.|There’ll be a meeting about how it went.}
Somebody labelled their yoghurt with a legal warning. {It’s been upheld.|It’s gone. They were right to worry.}
I’ve said “just circling back on this” {four|six} times today and I no longer know who I am.
The printer is offline. The printer has always been offline. The printer is a state of mind.
Replied-all by accident. It was a photo of my {lunch|foot}. {Eleven people said it looked nice.|I’ve had three replies. Two were helpful.}
<rain>Fire drill in the rain, so now 200 people know I keep an emergency cardigan.
My camera was on the whole time.
{Someone’s|Somebody has} {turned the heating up|opened the window}. {It’s started. Same as every year. Pick a side.|There’s a note on the thermostat. Then a note on the note.}
Spreadsheet has a tab called “Greg.” {Greg left in 2016. Nobody dares.|I’ve looked. It’s empty. I still won’t delete it.}
Spreadsheet has a tab called “{DO NOT DELETE|old new version|test 2 (real)}.” {It’s holding up the whole building.|I closed it again very gently.}
“Can everyone see my screen?” {We could. We could see all of it.|It’s been nine minutes. We’ve seen a lot of his holiday.}
{Leaving card|There’s a card} going round for {someone|a woman} I’ve never met. {I wrote “won’t be the same without you.” It’ll be exactly the same.|I drew a small boat. It felt right.}
Chair’s been swapped. {I know my own chair. I’m walking the floors.|This one goes down when I talk.}
`),
  tech: b(`
Spent {six|four|nine} hours on a bug. It was a comma.
The demo worked perfectly until the exact second somebody important sat down.
Fixed something today and I have no idea how. I’m leaving it alone and backing out of the room slowly.
Read some terrible old code, got angry, checked who wrote it. {It was me.|It was me, in March.}
User ticket says only “it’s doing the thing again.” {Honestly, fair.|I knew exactly which thing.}
Stand-up lasted 50 minutes. We were not standing.
We renamed the project again. It’s the same project.
{Rolled it back.|We rolled it back.} {Then rolled back the rollback. It’s fine. Nobody go near it.|To Tuesday. Everybody liked Tuesday.}
“It’ll just take five minutes, right?” {He drew it on a napkin. The napkin has a login page.|I’ve framed the email.}
There’s one server nobody can find. {It answers. It’s polite. We don’t know where it lives.|It was behind the plant. It’s been running since 2012.}
Closed {forty|sixty} tabs. {Felt a breeze.|One of them was the thing I needed.}
Password must contain {a symbol, a number and a sense of dread|something I’ve never used before and will never remember}. {I wrote the policy.|}
`),
  factory: b(`
The new machine beeps in the exact key of a song I hate.
Night shift, week {three|two}. I have forgotten what vegetables are.
We hit the target a day early and they gave us cake. {It was good cake.|One cake. There are ninety of us.}
Line went down for two hours and we solved everybody’s love life while we waited.
<at-works>Forty years the old press ran. Switched it off for the last time today. Somebody saluted.
<!at-foods>My jacket smells of machine oil no matter what I do. {The dog next door likes it.|People give me space on the bus. I don’t mind.}
Found a {smiley face|love heart|fish} drawn in the dust on top of unit {4|7}. {Nobody goes up there. Who goes up there.|It’s been there longer than me.}
Earplugs in for eight hours and I {still had the song stuck in my head|heard my own thoughts. Mostly soup}.
{Saw|I saw} something we made in {a shop window|a film} {today|last night}. {I told the whole row. “That’s OURS.”|I’d know it anywhere. I nearly went in.}
Somebody’s painted {eyes|a moustache} on the forklift. {It’s called Brenda now. It works better.|Morale has never been higher.}
Boxes. {Then more boxes. Then a different size of box, for a treat.|Two thousand and six of them. I counted, to stay awake.}
<at-textiles>Eleven miles of {blue|curtain} today. {I dream in stripes.|My own curtains don’t fit.}
<at-textiles>Saw a stranger in one of ours at the {bus stop|market}. {I wanted to check the hem. I didn’t check the hem.|She’d put the buttons in the wrong holes. It looked better.}
<at-foods>Nine thousand {pies|dumplings} today. {I had toast for dinner.|One of them was shaped like a duck. We stopped the line.}
<at-foods>Hairnet and beard net. {My own cousin walked past me.|It’s not a look. It’s two looks.}
`),
  farm: b(`
<at-animals>One of the goats has worked out the gate. {The others are being briefed.|He came to the kitchen window to tell me.}
<rain,at-animals/crops>First decent rain in five weeks. Stood out in it like an idiot.
<at-animals/vet>Calf at {2am|half past three}, both doing well, I am not.
<at-crops>You can’t rush {tomatoes|pumpkins}. I’ve tried.
<at-crops>The bees are in a mood today and frankly so am I.
<at-animals>Prices are down again. {The cows have not been informed.|The tractor needs a part. The part’s in another country.}
<morning,as-fisherman/deckhand>Boat out at four, back by nine, asleep by nine fifteen.
<at-animals>One sheep on the wrong side of the fence. {Always the same sheep.|I put her back. She was out again before I’d shut the gate.}
<at-animals>{Lost|I lost} a boot in the mud by the {trough|bottom gate}. {Hopped home.|It’s gone. It belongs to the field now.}
<at-crops>{Scarecrow’s|The scarecrow’s} got a {crow|pigeon} on it. {Asleep.|We’ve had a talk about his performance.}
<winter,at-animals>Broke the ice on the troughs [n2] times {today|since dawn}. {They all watch me do it and none of them help.|My hands are somewhere in these gloves.}
<at-animals>Hens laid {eleven|nine}. {There are twelve hens. Nobody’s saying anything.|One of them’s green. I’ve been smiling all day.}
<summer,at-animals>{Hay’s in.|Got the hay in.} {Forty minutes before the storm. I’ll sleep for a week.|Neighbours came with forks and nobody had to ask.}
<cold,at-crops>Frost coming. {Up all night with blankets for the trees. Yes, the trees.|I’ve tucked in nine hundred of them.}
<at-crops>One {marrow|pumpkin} got away from us under the leaves. {It’s the size of a dog.|It took two of us. We’ve named it.}
<at-crops>Something’s been eating the {lettuces|strawberries}. {I sat up with a torch. It was next door’s tortoise.|It leaves me the ones it doesn’t like.}
<at-crops>A wasp and I disagreed about a {pear|plum}. {The wasp made its point.|It can have it.}
<at-crops>Picking since {five|six}. {My back’s a question mark.|One for every crate, that’s the rule. I’m very full.}
<at-crops>People came out from the city to pick their own. {They picked four. They took sixty photos.|A little boy asked where we make them.}
<at-crops>The greenhouse is nicer than my house. {I’ve moved a chair in.|I had lunch in there with the cucumbers.}
<at-fish>{Nothing|Nothing at all} today. {One boot. Size nine. Good boot.|Even the seals looked sorry for us.}
<at-fish>There’s a gull that only likes me. {He waits on the rail. I’ve stopped pretending I don’t bring extra.|Everybody’s noticed. It’s getting awkward.}
<at-fish>Mended nets all {afternoon|morning}. {My hands do it and my head goes off on its own.|There’s one knot nobody will own up to.}
<at-fish>They say I smell of fish. {I can’t smell it. That’s the problem.|I get the whole bench to myself on the bus.}
<at-fish>Something came up today that none of us could name. {We said sorry and put it back.|It looked at us like we were the strange ones.}
<at-fish>Flat calm out there. {You could hear somebody laughing two boats away.|Nobody spoke. Nobody wanted to be the one.}
<at-fish>We weighed the big one. {The scales said four kilos. We’re saying six.|There’s a photo. There’s only a photo. We ate it.}
<at-fish>The ice machine’s given up. {We’ve borrowed the café’s.|Everybody’s being very brave about the smell.}
<at-vet>A cat came in for a check-up. {Eleven scratches, and that’s just me.|She examined us.}
<at-vet>“He’s never bitten anyone.” {He has now.|Three kilos, and he held the whole room.}
<at-vet>A boy brought in a {snail|worm|moth} in a matchbox. {Full examination. Fit as a fiddle.|He’s to have one leaf, twice a day.}
<at-vet>A dog came in who’d eaten {a sock|a whole candle|somebody’s wedding ring}. {They always come out.|He’s very pleased with himself.}
<at-vet>Waiting room: {two parrots, both shouting|a goose, a cat and a man holding his breath}. {Nobody’s looking at anybody.|It’s gone quiet since the python came in.}
<at-vet>Somebody rang at {two|four} in the morning because the hamster “looked sad.” {The hamster’s fine.|He’s nocturnal. He was having a lovely time.}
<at-vet>The old dog from number nine walked out of here on his own four legs. {Everybody came out to see.|There wasn’t a dry eye at the desk.}
<at-animals>One of the cows has learned to open the feed store. {She isn’t sorry.|She let three friends in.}
<at-animals>The new {calf|kid} won’t stop following me. {I went to the post office. We went to the post office.|I’ve been headbutted with love all day.}
<at-animals>The rooster’s {an hour early|about forty minutes off}. {Nobody’s had the heart to tell him.|The whole valley’s up.}
`),
  public: b(`
<longjob,at-fire>Cat in a tree. An actual cat in an actual tree. [jobyears] years I’ve waited.
<at-council/police/post>Form 11B has been replaced by form 11C, which is the same, but {blue|sideways}.
<as-postal>A dog on my route has started bringing me its own post.
<at-council/parks>Someone wrote to the council to say thank you for the new bench. We’ve framed it.
<at-police>Someone rang to report a suspicious goose. {It was, to be fair, very suspicious.|We sent a car. We’ve got a goose.}
<as-refuse>Bin day after a bank holiday. If you know you know.
<at-council>Public consultation {tonight|this week}. {Two hundred chairs, four people, one very strong opinion about ducks.|A man spoke for forty minutes about a lamp post. He made some good points.}
<at-council>{Found|We found} the keys to {the old clock tower|a room nobody knew about}. {It’s full of chairs. Hundreds of chairs.|Someone had left a calendar up. 1987.}
<as-police/firefighter>A boy asked if I was “a real one.” {I said yes. I stood up straighter for the rest of the day.|I let him try the hat.}
<at-council/parks>Somebody’s knitted a {scarf|hat} for the {statue|bollard} outside. {There’s no form for that. We’re leaving it.|We’ve had complaints that the other one hasn’t got one.}
<at-council>Pothole reported. Pothole filled. {Same man rang to report it’s “too smooth.”|He sent a photo of it with a flower in. Before AND after.}
<!at-parks>Somebody came in just to get warm. {We’ve got a chair for that.|We had a good long talk about soup.}
A class of {six|seven}-year-olds sent us a drawing. {It’s on the door. It’s staying on the door.|We’re all in it. I’m the one with the enormous hands.}
The kettle here is older than the building. {It’s listed.|Nobody’s allowed to clean it. We think that’s what holds it together.}
Phone rang. “Is that the pizza place?” {We’re one digit out. I know their opening hours by heart.|I took the order. I don’t know what came over me.}
<as-refuse>A little girl waves at the lorry every {Tuesday|Thursday}. {We do the horn for her.|She was ill last week. We slowed down anyway.}
<as-refuse>Somebody put a {rocking horse|piano stool} out with the bins. {I knocked. She’d changed her mind.|It’s in the cab. It’s ours now.}
<at-fire>Open day. {Nineteen children in one engine.|Somebody’s gran slid down the pole. Twice.}
<at-fire>Called out to a {smoking toaster|man stuck in a swing}. {It’s fine. We’ve been asked to keep it quiet.|We stayed for tea.}
<at-fire>My turn to cook for the shift. {They run into burning buildings and not one of them will eat a courgette.|The alarm went as I put it on the plates. It always does.}
<at-fire>Checked {forty|sixty} smoke alarms in one street. {One of them was a doorbell.|One lady’s is called Gerald.}
<at-fire>Rolled hose for an hour. {It’s never the same length twice.|My arms have gone somewhere else.}
<at-police>Handed in at the desk today: {a wooden leg|a single glove|a very calm hen}. {He described where he found it for nineteen minutes.|It’s got a label and a shelf.}
<at-police>A lady rang because next door’s music was “too good.” {We went round. She had a point.|She wanted to know what it was called.}
<at-police>A lost boy had a go of the radio till his mum came. {He didn’t want to leave.|He’s reported us all for having no biscuits.}
<at-police>A man came in to confess. {He’s had a library book since 1991.|He’s been moving his neighbour’s gnome. A little, every night, for eleven years.}
<as-police>Pulled over a {tractor|mobility scooter} for speeding. {He was delighted.|He asked for it in writing, to show his friends.}
<at-post>Parcel, terribly wrapped, obviously a {bicycle|guitar}. {“It’s a surprise,” she said.|I’ve told nobody.}
<at-post>Addressed to “{the lady with the red door|Grandad, up the hill}.” {It got there.|I knew exactly who.}
<at-post>Queue out of the door and a man choosing one stamp. {He chose for a long time.|He went with the bird. Good choice.}
<at-post>A postcard turned up that was posted in {1987|1994}. {“Weather lovely.” I’m sure it was.|We took it round ourselves.}
<at-post>Somebody posted their own {keys|sandwich} in the box outside. {He was very polite about it.|It happens about once a month.}
<at-parks>The ducks have taken the small island. {We’re in talks.|It’s theirs now. We’ve moved the sign.}
<at-parks,autumn>Planted {four|six} hundred bulbs. {The squirrels watched the whole thing.|Come back in spring and act surprised.}
<at-parks>There’s a {tent|picnic table|deckchair} up a tree. {No, we don’t know either.|We’ll need the bigger ladder.}
<at-parks>The old oak by the gate’s come through another year. {I patted it. Don’t tell anyone.|There’s a man who checks on it too. We nodded.}
<at-parks>Someone asked what time the hill closes. {I said six.|I’m still thinking about it.}
<at-parks,autumn>Moved the leaves. {They’ve come back.|There’s a hedgehog in the pile. It’s his pile now.}
<at-parks>A man asked if the {statue|pond} was “always there.” {I said it was new. Let him have that.|He’s been coming for thirty years.}
<at-library>“It had a blue cover and somebody died.” {Found it in four minutes.|There are nine hundred. We’re starting at A.}
<at-library>A book came back that was due in {1983|1996}. {She brought flowers with it.|He’d been walking the long way round us for years.}
<at-library>Found in a returned book: {a rasher of bacon|a pressed flower|half a love letter}. {It’s in the drawer with the others.|We’ve all read that page to see why.}
<at-library>Story time. {Thirty children, one dragon, and I’m the dragon.|A dad at the back asked for the dragon again.}
<at-library>Had to ask the {chess club|knitting group} to keep it down. {Again.|It’s always the quiet ones.}
<at-library>An old man reads us the weather out of the paper every day. {We’ve got a window. We’d never say.|He does a different voice for wind.}
<at-library>Helped a lady send her first email. {It was to her sister. She cried, I cried, the printer jammed.|It said “HELLO IT IS ME.”}
`),
  finance: b(`
<at-insurance>Claim form today: “Cause of damage: {brother-in-law|a confident squirrel|pride}.”
Quarter end. {See you all in a week.|I’ve got crisps in the drawer and I’m not ashamed.}
<at-bank>Lady comes in every Friday to check her money is still there. It is. We have a nice chat.
I explained compound interest to a teenager and watched the light leave his eyes.
<at-bank>Someone tried to deposit a jar of {buttons|very old foreign coins}.
<at-bank>Out by {four cents|one cent}. {We found it at ten to eight. I’ve never been so happy about four cents.|Nobody’s going home. It’s the principle.}
<at-bank>A man took out his savings to buy {a boat|a llama|a very small vineyard}. {He showed us a picture. We all shook his hand.|I advised against it. I also asked if I could come and see it.}
<at-bank>Pen on a chain. {Someone’s taken the chain.|The pen’s gone. We have a chain.}
<at-bank>First home loan I’ve ever got through for someone who’d been told no {twice|four times}. {She hugged the plant.|We both did a small dance on either side of the glass.}
Column B doesn’t match column F. {Column F is lying. I can feel it.|I’ve printed it out and I’m looking at it from further away.}
<at-insurance>“It was like that when I got here.” {That’s the whole statement.|There was a diagram. The diagram didn’t help.}
<at-insurance>Went out to look at a {roof|garden wall}. {There’s a cow on it. Nobody had mentioned the cow.|“That’s not the bit that fell down,” he said, as it fell down.}
<at-insurance>Photo attached to today’s claim: {somebody’s thumb|a dog, looking sorry}. {Approved.|I’ve asked for a second angle.}
<at-insurance>A man asked if he’s covered for {geese|being wrong}. {I checked. He isn’t.|It’s on page forty. Nobody’s ever got to page forty.}
<at-insurance>Both drivers say the other one was “parked, but fast.” {I’ve read it out to everyone here.|There are two drawings. They’re of different roads.}
<at-insurance>She rang to say the lost ring had turned up. {In the flour. We all cheered.|She could’ve kept quiet. She rang.}
`),
  media: b(`
<at-studio/print>Client wants it “the same but completely different.”
File is called {final_FINAL_v9_use_this_one|final2_REAL_ok_new|untitled_7_LAST}. It was not the one.
<at-press/radio,!as-photographer>Interviewed a man who has collected {4,000 spoons|900 kettles|every bus ticket since 1971}. Best hour of my month.
<at-studio/print>Can you make the logo bigger. Can you make it smaller. Can you make it round.
Deadline moved forward two days. Coffee has been informed.
<at-press/studio>Saw a stranger reading something I {wrote|made} on the train. Sat very still.
<at-studio/print>“Can it pop more?” {It’s a funeral notice.|I moved it two pixels. They cried with joy.}
<at-press/print>We printed {“Bored of Directors”|“Happy Brithday”}. {Four of us read it. FOUR.|To be fair, letters have never been so numerous.}
<at-film>{Went out|We went out} for one shot of an empty street. {Nobody told the parade.|There’s a man waving in every single frame.}
<at-film>{Cut|We cut} it from four hours to {nine minutes|ninety seconds}. {My favourite bit went first. It always does.|It’s better. I hate that it’s better.}
<at-studio/print>Picked the green. {Then the slightly other green. It’s been a long meeting.|There were sixty-one greens.}
Somebody’s taken my good chair. {I can hear him leaning back in it.|There’s a notice up. It’s very well designed.}
“It’ll only take five minutes.” {It’s dark now.|He’s gone home. I’m on hour six.}
<at-press>Correction, page nine: the man is a baker, not “a bother.” {He’s been very good about it.|The correction had a mistake in it.}
<at-press>Letters page: nine about bins, one about love. {Guess which one went at the top.|The one about love mentions bins.}
<at-press>Slow news day. {Someone’s been sent to look at a big marrow.|The front page is a duck. It’s a good duck.}
<at-press>Paperboy asked for {my autograph|a copy with him in it}. {He’s in the background, on his bike, page four.|He’s got me to sign the crossword.}
<at-radio>Ninety seconds of silence, live on air. {Somebody had unplugged us to charge a phone.|Eleven people rang to say it was the best bit.}
<at-radio>The same man rings in every night. {He’s never been on topic. He’s never been wrong either.|Last week he didn’t, so we rang him. He was at his sister’s.}
<at-radio>A lady asked for “the one with the trumpet and the sad bit.” {We found it. She’d danced to it in 1966.|Six of us humming in a corridor. Got it on the fourth try.}
<at-radio>Somebody sneezed during the {news|weather}. {We’ve blamed the microphone.|Bless you, said four thousand people.}
<at-radio>The red light’s on when we’re live. {It’s been on since Tuesday. It’s broken. We’re all being very polite.|I’ve started whispering when I see a kettle.}
<as-presenter>I’ve got a cold and everybody says I’ve “never sounded better.” {I’m keeping it.|I’m gargling gravel tomorrow.}
<at-film>We’re on take {thirty-one|nineteen}. {The dog’s been perfect every time.|It’s a man walking through a door.}
<at-film>{Held|I held} an umbrella over a {lamp|camera} for {five|six} hours. {Nobody held one over me.|I’m in the credits.}
<at-film>The man at the back of the shot keeps eating the fruit. {It’s wax. He hasn’t noticed.|He’s the best thing in it.}
<at-film>Fake snow all day. {It’s in my ears. I’ll be finding it for a year.|The neighbours came out and started a snowball fight.}
`),
  care: b(`
<as-hair>She said “just a trim” and then cried. In a good way. I think.
<as-groom>Groomed a dog today that was {60% dog, 40% leaf|mostly knot}.
<at-salon/barber>I know more secrets than any priest in this city.
<at-gym>New client said he “doesn’t really do stairs.” The {gym|studio} is upstairs.
<!at-nursery>Fully booked till Thursday and my wrists know it.
<as-hair/barber>Boy fell asleep halfway through his first haircut. Finished it very, very quietly.
<as-hair/nail>“Do whatever you like,” she said. {I have waited years for those words.|She did not mean it.}
<at-barber>{Four|Three} generations in one chair {today|this week}. {Same ears, all of them.|Great-grandad went last and got the boldest one.}
<as-hair/barber>Someone asked for “the one from the film.” {They wouldn’t say which film.|We watched the clip nine times. We got there.}
<at-salon/barber>Regular of mine is {moving away|getting married on Saturday}. {She booked the last slot so we’d have longer to talk.|I gave her the good scissors treatment and the good biscuits.}
<as-hair/barber/groom>Hair {in my tea|in my shoes|behind the light switch}. {None of it mine.|It’s how they’ll identify me.}
<as-beautician>Told someone it’d grow back. {It’s an EYEBROW, but it will.|It did. She sent a photo. Phew.}
Somebody’s left {an umbrella|one shoe} by the door. {Day three.|We know whose. We’re waiting to see if she dares.}
Somebody brought us {mangoes|a cake} today, for no reason. {The best kind of reason.|We closed for six minutes.}
Phone went {eleven|fourteen} times before nine. {Twice it was the same lady, checking it was still us.|Everybody wants Saturday. There’s only one Saturday.}
<at-salon>Three hours under the dryer. {She’s read every magazine and proposed two marriages.|She came in for the company. The hair’s a bonus.}
<as-nail>{Tiny|Very tiny} {lemons|daisies}, all ten of them. {I had to stop breathing for the last two.|She’s waving at everyone. That’s the job done.}
<as-beautician/nail>She told me the whole divorce between the left hand and the right. {I can’t say. But the RIGHT hand.|She felt better by the thumb.}
<at-barber>He took his hat off and we both looked at it for a while. {“Can you save it?” I’m a barber, not a priest.|He’d done it himself. In the dark, he said.}
<at-barber>Dad and son, same cut, same chair. {Same face when I got the clippers out.|The little one gave me the tip. In marbles.}
<at-gym>“Is this the beginners’ class?” {It is now.|He’s eighty-one and he can touch the floor with his elbows.}
<at-gym>I said “and breathe out.” {Somebody’s stomach answered.|Somebody snored. There’s no higher compliment.}
<at-gym>The new mirrors have arrived. {Nobody can stop looking. It’s not helping.|We’re all in better shape just standing near them.}
<at-gym>I said “last one” {four|six} times. {They’ve started counting.|There’s a mug with it on now.}
<at-gym>She did her first {press-up|handstand} today. {We rang the bell. We haven’t got a bell. We hit a bottle.|She went straight out and told a stranger.}
<at-gym>The music stopped and eleven people froze mid-lunge. {Nobody wanted to be the first to move.|Longest nine seconds of my career.}
<at-nursery>Somebody’s put {porridge|a raisin} in my pocket. {“For later,” she said.|It’s not the worst thing I’ve found in there.}
<at-nursery>Nap time. {All fourteen of them, at once. I’m scared to sit down.|Thirteen asleep and one telling me about trains.}
<at-nursery>There’s been a wedding in the sandpit. {The groom left to look at a digger.|I cried. The cake was a bucket.}
<at-nursery>I’ve been a {horse|shop|bridge} since {nine|ten} o’clock. {Business is good.|My knees would like a word.}
<at-nursery>“My daddy’s got a bald bit.” {He was standing right there.|She drew it. It’s going home in her bag.}
<at-nursery>Hand painting. {Painted wall, painted door, painted me.|Somebody did the guinea pig. He looks wonderful.}
<at-nursery>He let go of his mum’s hand and walked in by himself today. {She watched through the window for ten minutes.|He came back out to tell her she could go.}
<at-dogs>Six dogs, six leads, one squirrel. {I’ve seen the whole park now.|My arm’s longer than it was this morning.}
<at-dogs>“He hates baths.” {He slept through it.|He does. I’m wearing most of it.}
<at-dogs>Every dog goes home with a bandana. {One of them took his off, folded it and sat on it.|The enormous one chose pink.}
<at-dogs>There’s a {poodle|terrier} who walks himself here. {Every Thursday. He knows the way and he knows there’s ham.|We ring his owner. She says “tell him five o’clock.”}
`),
  arts: b(`
<at-orchestra,!as-manager>Played to nine people tonight. Eight clapped. One was the barman.
<at-museum/gallery>School group today. One asked if the {dinosaur was “still mad about it.”|statue was “allowed to be like that.”}
<as-technician>Opening night. I have been sick twice and I only do the lights.
<at-museum/gallery>A man stood in front of one painting for forty minutes. Then he said “huh” and left.
<at-theatre/orchestra>Rehearsal ran {four|three} hours over and nobody noticed until the cleaner came in.
<as-actor>The {door|staircase} on stage came off in my hand. {I said “typical” and it got the biggest laugh of the night.|I carried it for the rest of the scene.}
<at-orchestra>Someone sneezed in the quietest bar of the whole piece. {In the right key.|The cellist lost it completely.}
<at-museum/gallery>A visitor asked where the toilets were and then stayed {two hours|till closing}. {That’s how it starts.|He’s bought a membership.}
<at-museum>Found {a sandwich|a shoe} inside a suit of armour. {We don’t know. We’re not asking.|It’s in the catalogue now.}
<at-orchestra>Found {a sandwich|a shoe} inside the tuba. {We don’t know. We’re not asking.|It explains the last two concerts.}
<at-theatre>Understudy went on tonight. {She was sick with nerves and then she was astonishing.|We all stood in the wings and forgot to breathe.}
<at-museum/gallery>Moved a {vase|two-tonne lion} today. {I’ve aged. It hasn’t.|Six of us, eleven steps, no talking.}
<at-orchestra>Took a harp up a spiral staircase. {I’ve aged. The harp hasn’t.|Six of us, no talking.}
The café here does better business than we do. {It’s the cake.|I can’t blame anyone. I’ve had the cake.}
The heating’s off again. {Everybody’s in coats. It’s quite atmospheric.|We’re calling it part of the experience.}
The posters are up and the date’s wrong. {We’re doing it on the wrong date now. It’s easier.|Four hundred of them. Four HUNDRED.}
The letter about the money came. {It’s a maybe. We framed the maybe.|Nobody’s opened it. It’s on the windowsill.}
A little boy asked if we all live here. {“Mostly,” I said.|I’ve been thinking about it since lunch.}
<at-gallery>Somebody left an umbrella on the floor of room two. {There’s a crowd round it.|Eleven people have taken its picture.}
<at-theatre>There was a ghost in the third row again. {It’s the caretaker, asleep.|We leave him a programme.}
<at-theatre>The costume doesn’t do up. {It did up on Tuesday. What happened on Wednesday.|Nine safety pins and a lot of hope.}
`),
  science: b(`
<!at-architects>{Eighteen|Thirty} months of data and the answer is “it depends.”
<at-lab>Our sample freezer has a name and a birthday.
<at-lab>The model works! Nobody touch anything. Nobody breathe.
<at-lab>Reviewer 2 has struck again. {“Interesting, but why?” Good question. Rude, but good.|He wants a whole new winter of data.}
<at-engineering>We tested it to destruction. It took longer than expected. We’re so proud.
<as-geolog/environ/survey>Field day. {Mud in places mud shouldn’t be.|The equipment’s fine. I fell in.}
<!at-architects>Unexpected result. {Cleaned the lens. Expected result.|Nobody’s saying it out loud yet. We’re just all standing near it.}
<at-lab>The {centrifuge|spectrometer} is making {a new noise|its noise}. {We’ve written it down. That’s what we do.|It stopped when the engineer arrived. Obviously.}
<at-lab>Someone labelled {a tube|a whole tray} “{???|mystery|DO NOT (ask Priya)}.” {It’s from 2018.|I asked Priya. Priya won’t say.}
<at-lab/engineering>Explained my job to {a taxi driver|a seven-year-old} in one sentence. {They understood it better than the committee.|“So you look at mud.” Yes. I look at mud.}
<!at-lab>A decimal point. {One. It was a bridge in one column and a teaspoon in the other.|That’s what the last nine days have been about.}
<at-engineering>“Can you make it lighter, stronger and cheaper?” {Pick two. He picked four.|I drew him a cloud.}
<at-engineering>It’s not supposed to hum. {It’s a nice hum, though.|We’ve all had our ears against it.}
<at-engineering>The drawing says clockwise. The thing says otherwise. {I’m with the thing.|We’ve turned the drawing round.}
<at-engineering>One screw left over. {Nobody’s saying anything.|It’s gone in the jar with the others. It runs fine.}
<at-architects>Client wants more light and fewer windows. {I’ve gone for a walk.|I’ve drawn a hole. He loves the hole.}
<at-architects>The little model’s finished. {Somebody’s put a tiny dog in the lobby. It’s staying.|I dropped it on the stairs. It’s open-plan now.}
<at-architects>They built it the wrong way round. {It’s better. Nobody needs to know.|The bathroom has a wonderful view of the bay.}
<at-architects>Stood across the road from one of ours today. {A man was eating his lunch against it. Best review we’ve had.|They’ve painted the door blue. I’ve decided to live with it.}
<at-architects>“Where do the stairs go?” {Excellent question. Late, but excellent.|We all looked at the drawing. It went very quiet.}
<at-architects>{Eleven|Nine} versions of one {roof|staircase}. {He’s gone back to the first.|My favourite’s number six. Nobody asked.}
<at-architects>The planning meeting lasted {four|five} hours. {It was about a hedge.|They loved the tree. The tree isn’t ours.}
<at-architects>Measured an old house today. {Not one corner of it is square. I’ve never liked a house more.|There’s a cupboard that’s bigger inside. I did it three times.}
<at-architects>The big printer’s out of everything but pink. {It’s a very cheerful car park.|He likes it. He LIKES it.}
`),
  law: b(`
Witness today, asked to describe the man: “{sort of man-shaped|taller than a chair}.”
{Four|Six} hundred pages by Monday. Kettle’s on.
<as-lawyer>Won one today for someone who really needed it. Walked home the long way.
<at-firm>Two neighbours, one hedge, eleven years. We settled at five past four. {They shook hands. I had to look at the ceiling.|They went for a drink. TOGETHER.}
“Hereinafter.” {I said it at dinner. Out loud. To a child.|I’ve typed it forty times today and it’s stopped being a word.}
Judge’s phone went off {in closing|mid-sentence}. {It was the {cha-cha|theme from a cartoon}. Nobody moved.|Nobody looked at anybody.}
The new chairs in court three squeak. {The most serious morning of the year, and every time he moved: a duck.|We’re all sitting very, very still.}
<at-firm>Contract with a typo that gives him {the sheep instead of the shop|a lease of 9,999 years}. {He’s keeping it.|Both sides laughed. Then both sides stopped laughing.}
<at-firm>Client brought {a photo album|a cake|his own chair} as evidence. {Admissible, in my view.|I’ve seen weaker cases.}
<at-firm>Read clause {14(b)|9(c)} so many times I {dreamed about it|could sing it}. {It wins, though. It’s always the boring one that wins.|It’s got a sort of tune.}
<at-court>His name was called three times. {He was asleep behind the pillar.|He was in the wrong room, giving evidence about a cow.}
<at-court>The jury’s out. {They’ve asked for biscuits and a bigger table.|They’ve asked what counts as a shed.}
<at-court>“All rise.” {There was a dog at the back. The dog rose.|One man had been standing the whole time. He sat down.}
<at-court>The lost property shelf here has {a stuffed owl|a wedding dress|one crutch} on it. {“Exhibit C,” says the label.|Nobody’s appealed.}
<at-court>He swore to tell the whole truth. {It took till lunch.|There was a LOT of it.}
`),
  home: b(`
The worst thing about working for yourself is that the boss knows all your excuses.
<at-service>Invoice paid only {74|61|90} days late. Growth.
<at-seller>Sold out by noon!! Sorry to everyone who came after, more tomorrow.
<cat,as-freelance/translat/tutor>Working from the kitchen table again. My colleague is a cat and she does nothing.
New customer found me because {her aunt’s neighbour|a man at the bus stop} talks. Best marketing there is.
Gave myself the afternoon off. {Rang myself at three to ask where that thing was.|Spent it worrying. Worst boss I’ve ever had.}
“Can you do it cheaper?” {I can do it worse.|I said no. Out loud. Then I lay down.}
{Employee of the month:|Staff meeting today:} {me again.|I brought biscuits. I ate the biscuits.}
<at-seller,!as-market/street>A customer sent {a photo|a card} of it in {her kitchen|its new home}. {I’ve looked at it more than I’ve looked at my own family today.|It’s on the wall above the invoices.}
Busy, busy, nothing for {nine|six} days, then {everyone at once|three calls in the shower}. {I’ve said yes to all of it. I’m an idiot.|That’s the whole business model.}
Shoebox of receipts. {It’s {March|April|that time} again.|One of them’s just a leaf.}
<as-market/street/craft>Pitched up next to {the honey man|a woman who sells whistles}. {We’ve swapped stock.|I’ve heard every whistle. I’ve got a favourite.}
<at-service>“It’s only a small job.” {I’ve cancelled Thursday.|It’s got a sequel.}
<at-seller>A woman picked one up, put it down, walked off and came back. {Four times. She took two.|I pretended I hadn’t been watching.}
<as-tutor>He got it. {Six weeks, one fraction, and he shouted so loud his mum came in.|I went round the corner before I did my little dance.}
`),
  household: b(`
Folded everything. Sat down. Someone walked in with a wet towel.
Three meals a day. Every day. Who came up with this.
House is silent for the first time since {six|seven} and I don’t know what to do with my hands.
Nobody in this house has ever once replaced a toilet roll. Except me. Scholars should study it.
If you sit down with a hot tea, someone will need you. It’s physics.
“Where’s my…” {It’s where it always is.|I didn’t look up. “Second drawer.” I’m always right.}
{Mopped.|I’ve just mopped.} {They can sense it. Somebody’s at the door in boots.|Footprints. One set in. None out. Investigating.}
{Somebody asked|A man at a wedding asked} what I do. {I said “logistics.” It’s not a lie.|How long have you got.}
The good biscuits are in {the box marked “tax”|the steamer}. {Four years. Nobody’s found them.|I’m telling you because none of them read this.}
{Cleaned|I cleaned} behind the {fridge|cooker}. {There’s a civilisation back there.|Found a spoon we held a funeral for.}
Did {eleven|nine} things today and {not one of them was on the list|wrote them on the list afterwards so I could cross them off}.
{Ten|Twenty} minutes to myself. {Sat in the parked car. Bliss.|I used it to look at a wall. It was wonderful.}
`),
}

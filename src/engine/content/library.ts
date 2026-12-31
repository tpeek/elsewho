/**
 * The writing library: one template per line. See grammar.ts for the syntax
 * and compose.ts for the conditions and slots. Lines should sound like one
 * particular person on one particular day, never like a slogan.
 */
const b = (text: string) => ({ text })

export const POSTS = {
  everyday: b(`
Nothing quite like getting home from work and realizing you forgot to buy groceries.
{Spent|Just spent} {ten|twenty|forty} minutes looking for my [thing]. {It was in my hand.|It was in the fridge.|It was on my head.|Still looking.|It was in the first place I looked.}
<18+>{Did|Finally did} {a load of|all the} laundry and {I’m|now I’m} choosing to believe it will fold itself.
The [appliance] is making {a|that} noise again. {We’re all pretending it isn’t.|I’ve turned the radio up.|I hit it. It stopped. I’m basically an engineer.|It knows it’s {payday|the end of the month}.}
Somebody {two floors up|across the road|next door} is learning the {trumpet|violin|drums|accordion}. {Day [n].|God give me strength.|They’re getting better, actually.|I now know one song very well.}
<18+>{Bought|Just bought} [veg]. {I’ll eat some. I’ll watch the rest wilt.|We all know how this ends.|New me.}
<morning>{Woke up|Up} before the alarm. {Lay there|Just lay there} {feeling smug|waiting for it like an enemy}.
<morning>{The|This} {light|quiet} at this hour. {Worth it every time.|Shame about the hour.|Nobody about but me and one {cat|jogger|very serious pigeon}.}
<morning,cold>{Three|Two} layers and a hat and I’m still {losing|in the kitchen}.
<morning,weekday>Missed the [transit] by {four seconds|one door|the length of my own arm}. The driver {saw me|and I made eye contact}. {We both know what happened.|I’ll remember him.}
<18+,morning,mon>{Monday.|Monday again.} {No further comment.|I’ve already lost [athing].|Coffee’s on. That’s all I can promise.|Somehow it’s only {8|9}.}
<18+,evening>{Dinner’s|Tea’s} {done|on}, {phone’s on silent|feet up}, {don’t need anything|that’ll do me}.
<evening,fri>{Friday.|FRIDAY.} {Shoes off.|I’ve got nothing planned and I’m going to do every bit of it.|Made it.}
<30+,night>{Can’t sleep.|Awake.|Wide awake.} {Thinking about something I said in {2008|2011|2014}.|Fridge is humming. I’m humming back.|Anyone else?|So I’ve reorganised the spice drawer.}
<night>{The|This} street’s so quiet {tonight|now} I can hear {the traffic lights click|next door’s clock|someone’s telly two houses down}.
<rain>{Rain|It’s been raining} {since breakfast|all day|sideways}. {Washing’s still out.|Perfect excuse to do nothing.|Shoes are on the radiator.|The gutter’s singing.}
<rain>Took an umbrella {all week|every day this week}. Left it at home {today|this morning}. {You’ll never guess.|Ask me how that went.}
<storm>{Did anyone else|Did you all} hear that? {The windows are rattling.|I’m considering getting under the bed.|Power flickered twice.}
<storm,dog>That was a big one. [Dog]’s under the bed. {I’m considering joining.|There’s room for two.}
<snow>{It’s SNOWING.|Snow!|Snow. Proper snow.} {I’m [age] and I still ran to the window.|Everything’s gone quiet.|Give it an hour and it’ll be grey.|Buses are off. What a shame. What a terrible shame.}
<hot>[temp] degrees. {I’m one with the floor tiles.|Ate an ice cream so fast I saw the future.|Even the {pigeons|cats} have given up.|Slept in front of the fan like an offering.}
<cold>[temp] degrees {this morning|out there}. {My face hurts.|Saw a man in shorts. There’s always one.|I can’t feel anything and I’ve only been to the bins.}
<fog>Can’t see the end of the street. {Could be anything out there.|Lovely, actually.|Bit dramatic for a [weekday].}
<windy>{Chased|Just chased} {a hat|my own recycling|someone’s receipt} {down the road|across a car park}. {It wasn’t even mine.|Lost.|Won, eventually.}
<18+,sunny,weekend>{Sun’s out.|Actual sunshine.} {Every chair in the city is outside.|Hung the washing out like a person in an advert.|Burnt my nose. Every year. EVERY year.}
<18+>{Swapped|Changed} {the bulb|the batteries|the sheets} {finally|today}. {Only took me {three weeks|two months}.|I’d like some recognition.}
{I went out for|Popped out for} {milk|bread|one thing} and came back with {a plant|[athing] and no milk|six things, none of them milk}.
<18+>The [neighbour] {waved|nodded} at me {today|this morning}. {Eleven years.|It’s taken [n] years but we’re there.|I think we’re friends now.}
<18+>{Cleaned|Cleaning} out the {kitchen drawer|hall cupboard|glovebox}. {Found|So far:} [n] {keys|batteries|takeaway menus|single gloves}, {a photo of someone I don’t know|a coin from a country that doesn’t exist any more|half a candle}. 
<18+>{Third|Second} coffee. {I can hear my hair.|Don’t judge me.|Hands are doing their own thing now.}
<student>{Library|Study room} {is full|was full}. {Working|Working on this essay} on {the stairs|the floor|a windowsill}. {It’s going fine.|It’s not going.}
<student>{Two|Three} deadlines on the same day. {Who hurt them.|Cool cool cool.|I’ve cleaned my room twice instead.}
<teen>{mum|my mum} just {used|said} {“slay”|“no cap”|“vibes”} in front of my friends {and i have to move countries now|goodbye forever}
<retired>{Every day is Saturday|No alarm} {since I retired|these days}. {Still wake at six.|I’ve never been so busy.|I don’t know how I found time to work.}
<old>{The knees|My knees} {are predicting rain|say there’s weather coming}. {They’re never wrong.|Better than the forecast.}
<old>{Went|Went back} {up the stairs|into the kitchen} {and forgot why|for something}. {Stood there a while. Nice view.|Came back down. Remembered.|It’ll come to me.}
<18+>Finally got around to fixing the [homething]. Only took me {six months|two years|one argument}.
<18+>{The|Our} lift’s broken {again|still}. {[n] flights.|I live on the top floor.|Met more neighbours on the stairs today than in {five|ten} years.}
{My phone|The phone} fell {down the back of the sofa|between the seats}. {Found it. Also found [n] in coins and a {raisin|crisp} from another era.|It lives there now.}
{Haircut.|New haircut.} {Nobody’s said a word.|Shorter than I asked for. Shorter than anyone would ask for.|The man asked what I wanted and I panicked.|I look like my {mother|father|passport photo}.}
The {remote|milk|spare key} was in the {freezer|bread bin|laundry basket}. {Nobody’s owning up.|I have no memory of this.|It was me. It’s always me.}
{Held|I held} the door for someone who was {much further away than I thought|still crossing the road}. {They had to jog.|We both suffered.|Longest nine seconds of the week.}
<18+>{A waiter|The waiter} said “enjoy your meal.” I said {“you too.”|“love you, bye.”} {I can’t go back there.|I left a large tip and a small part of myself.}
{Waved|I waved} at {someone|a man} who was {waving at the person behind me|cleaning a window}. {Kept walking. I live on a new street now.|Committed to it. We’re friends.}
{There’s|We’ve got} a {wasp|bee|very large moth} in the {kitchen|bathroom}. {It can have the room.|I’ve explained the window to it twice.|We’re taking turns.}
<18+>{Nine socks went in the wash and eight came out.|Eleven socks in the wash, ten out.} {Same as last week.|I’ve looked inside the machine with a torch.|The odd one’s on the radiator, waiting.}
{Pressed|I pressed} the {lift|crossing} button {again|four times}. {In case the first one didn’t count.|The man next to me had already pressed it. We both know.}
Changed the duvet cover. {I was inside it at one point.|Fifteen minutes and a small cry for help.|It’s on diagonally and it’s staying that way.}
The pen by the phone doesn’t work. {I’ve put it back where it was.|I’ve written the whole shopping list in dents.}
{Paid|I paid} for {a coffee|the parking} with {coins|exact change} and {felt like a king|the queue behind me sighed as one person}.
<18+>{Somebody’s|Someone’s} parked across {the entrance|our gate}. {With the hazards on, so that’s fine then.|There’s a note on it now. It’s a long note.}
{Took|I took} the {bins|recycling} out {in my slippers|in a dressing gown} and {met everyone I know|the door shut behind me}.
<18+>{Smoke alarm|The smoke alarm} {has started chirping|wants a battery}. {Every forty seconds. I’ve counted.|It’s not that one. It’s not that one either.|It only does it when I’m lying down.}
<18+>{New toothbrush.|New sponge day.} {I’d forgotten what they’re supposed to feel like.|It’s not much but I’ve told someone.}
<18+>My shopping list just says {“stuff.”|“the usual + that thing.”|“eggs????”} {In my own handwriting.|I bought eggs to be safe.}
Walked {all the way|halfway} to the {shop|bank|chemist} before {remembering it’s shut on a [weekday]|forgetting what I’d gone for}. {Lovely walk though.|Bought a bun so it wasn’t for nothing.}
<18+>Got {recognised|stopped} {in the chemist|at the bus stop} by someone who {knew my whole name|asked after my knee}. {No idea. None.|I said “and how’s yours?” and it worked.}
The {man|woman} in front of me {in the queue|at the till} {paid for my bread|let me go first because I only had milk}. {I’ve been useless with happiness since.|I said thank you about nine times.}
{Cut|I cut} my own fringe. {Hats, then.|It’s fine if I tilt.|There was a video. The video was wrong.}
{Found|I’ve found} a {spider|snail|frog} in {the bath|my boot|the salad}. {He’s called {Gerald|Monday|Sir} now.|One of us had to leave and he wasn’t moving.}
{Tidied|I tidied} the {desk|hall|spare room} by {moving it all to a chair|closing the door}. {Looks great.|There’s a system. The system is the chair.}
{My|The} {jacket|coat} went through the wash with {a tissue|a ticket|a whole biscuit} in the pocket. {Everything I own is confetti.|It’s in there somewhere, being nothing.}
{It took|Took} me {a week|till today} to notice {the hall clock’s an hour out|the calendar’s on the wrong month}. {I’ve been living by it.|Explains a few things.}
{It took|Took} me {a week|till today} to notice the picture in the hall’s upside down. {I quite liked it like that.|It’s a boat. You’d think I’d have seen.}
<18+>Put {tape|a plaster} on {the hoover|the good chair|the handle of the big pan}. {Good as new. Nobody touch it.|That’s the third layer.}
<18+>Went to {the shop|the post office} with {a list|a plan} and {left it on the counter|got talking}. {Two hours.|I’ve come home with stamps and somebody’s life story.}
{You ever|Do you ever} {open the fridge|walk past a mirror} and {wait, in case it’s changed|nod}? {Same.|Just me then.}
{A parcel|A letter} came for {Mrs Adeyemi|Viktor|J. Lindqvist}, who {hasn’t lived here in nine years|I’ve never met}. {I feel like I know them by now.|I’m being very good about not opening it.}
Power’s {off|gone}. {I’ve tried the light switch eleven times.|You don’t know how much you flick things until.|Found the torch by torchlight from another torch.}
<18+>I’ve had this coat for [n] years and only just found the inside pocket. {There’s a mint in it.|Where have I been keeping things.}
{Two|Three} people {told me I look tired|asked if I’m feeling alright} today. {I slept brilliantly.|This is my face.}
{Dropped|I dropped} {a jar of honey|an egg|the good bowl}. {It happened very slowly.|I just stood and looked at it for a bit.|Shoes on until further notice.}
<18+>{Learnt|I’ve learnt} the name of the {woman at the chemist|security guard at the station|cat at number 9}. It’s {Dolores|Femi|Agnes}. {I’d never have guessed.|Four years of nodding and now this.}
{A child on the bus|A tiny girl in a raincoat} {stared at me for six stops|asked why my face does that}. {I blinked first.|I’ve thought about little else.}
{Bank card|My card} declined. {It was my library card.|Then I turned it round.}
{Set|I set} [n2] alarms. {Slept through them like a series of small concerts.|Woke up before all of them, furious.}
{Sun’s|The sun’s} hitting the {wall|floor} in that {one place|exact way} it does {once a year|for ten minutes}. {I’ve stopped what I was doing.|The dust looks expensive.}
<18+>{Got|I got} the {wobbly|squeaky} trolley. {We’ve been round the whole shop like a parade.|I felt I couldn’t give up on it.}
{There’s a|Somebody’s left a} {single shoe|green armchair|wedding cake box} {on the bus shelter|outside our building}. {I’ve got a theory.|It’s been there since [weekday2]. We say hello.}
<weekend>{Slept in.|I slept in.} {Woke up annoyed with everyone who let me.|The day’s already got its shoes on.}
<weekend>{Big plans.|We had plans.} {I’ve moved a chair.|Still in pyjamas, mind.|The plan was a nap and I’ve overshot it.}
<weekday,evening>{Fell asleep|I fell asleep} on the [transit] and {woke up two stops late|went to the end of the line}. {The driver gave me a mint.|It’s nice out there, actually.}
<morning>{Toast landed butter side down. Of course it did.|Toast landed butter side UP. I’ve told everyone.}
<18+,morning>{Ironed|I ironed} a shirt. {One shirt. The front of one shirt.|It’s a jumper day now.}
<morning,weekday>The {crossing lady|man who sells papers} {high-fived me|told me to smarten up} {this morning|today}. {I’m [age].|Best start to a [weekday] I can remember.}
<evening>{Sat down|I sat down} “for five minutes.” {That was hours ago.|The tea’s cold and somehow there’s a blanket on me.}
<evening>{Lights are on|Everyone’s lights are on} across the way. {Somebody’s dancing with a mop.|Third floor’s having the same soup as us.}
<night>Someone’s car alarm has been going {for an hour|for ages}. {It does three different tunes.|I could do it in my sleep, if I had any.}
<night>{Heard a noise downstairs.|Something went “tick” in the kitchen.} {It was the ice.|I’ve been standing here with a shoe.}
<rain>{Two|Three} buckets out. {It’s the spot over the {bed|cooker}.|The ceiling has opinions.}
<rain>My shoe has a hole in it. {Found out the usual way.|Left one. One very wet sock.}
<hot>Everyone’s windows are open. {I know what four families are having for dinner.|Someone’s practising scales. Someone else is asking them to stop.}
<18+,cold>{Car|The car} wouldn’t start. {Then it did. We don’t talk about why.|Nor would I.}
<snow>{Made|We made} a snowman. {He’s got my scarf and I’m not getting it back.|He looks like the {mayor|landlord}.|He leans. So would you.}
<18+,sunny>Washing {dried outside|on the line} {today|for the first time in weeks}. {It smells of actual air.|Brought it in and put my face in it.}
<windy>The gate’s been banging {since breakfast|all day}. {Went out and had words with it.|Nobody’s going out there.}
<fog>{Walked|I walked} past {my own gate|the turning}. {Twice.|Said hello to a post box.}
<fri>{Someone in the lift hummed.|The whole [transit] was in a good mood.} {It’s Friday.|Friday does that.}
<!pupil,student>Flat {meeting|group chat} about {the washing up|the cheese}. {It’s gone legal.|We’ve each accused each other and also nobody.}
<!pupil,student>I fell asleep in a lecture and {woke up in a different lecture|answered a question}. {Interesting stuff, though.|Nobody blinked.}
<teen>phone’s on 3% {and i’m {two|three} buses from home|and nobody here has the right charger}. {remember me|tell them i was brave}
<pupil,term>{got|just got} {told off for|in trouble for} {laughing|yawning} {in assembly|in chemistry}. {it was worth it|it was HIM who started it}
<retired>{Someone asked|I was asked} what I do all day. {I don’t know, but I’m behind with it.|Told them the crossword won’t do itself.}
<retired>Got to the {post office|bakery} {before it opened|at five to nine}. There were [n] of us. {We all know each other now.|There’s a sort of order to it. I’m fourth.}
<old>The {website|machine at the bank} {asked|wants to know} if I’m {still there|a robot}. {Depends on the morning.|I’ve had to think about it.}
<home>{The|Our} {gutter|boiler|back step} {needs doing|has gone}. {The man sucked air through his teeth for a full minute.|I’ve watched one video, so I’ll manage.}
<home>{Painted|We painted} the {hall|bathroom}. {The tin said “oat.” It’s mustard.|One wall left. It’s been one wall left for months.}
<pupil,term>double {maths|physics} {first thing|after lunch}. {who does that to people|i looked at the clock and it went backwards}
<pupil,term>supply teacher today. {we all swapped names and then felt bad|we watched a film about glaciers. it was actually good}
<pupil,term>forgot my {pe kit|calculator}. {again|for the third time}. {borrowed one off someone half my size|there’s a box for people like me}
<pupil,term>sat next to a {trombone|cello} on the bus. {it got its own seat|we didn’t talk}
<teen>dad knocked and opened the door at the same time. {so what was the knock for|we’ve discussed this}
<teen>been told to tidy my room {twice|three times}. {it’s not mess it’s storage|posting this from under the duvet}
<teen>i’ve outgrown my shoes {again|since september}. {mum looked at me like i’d done it on purpose|they were the GOOD ones}
<teen>missed the last bus and had to walk. {a fox came some of the way|my phone thinks i’ve taken up sport}
Somebody’s written “hello” in the dust on {the bus window|a van}. {I wrote “hi” under it.|It’s been there all week and nobody’s rubbed it off.}
I’ve had the same {song|advert|three notes} in my head since {breakfast|[weekday2]}. {It’s not even a good one.|I’ve passed it on to two people and it hasn’t helped.}
{Sneezed|I sneezed} {eleven|nine} times in a row. {Somebody on the stairs said “still going?”|By the end people were counting with me.}
My coat zip’s stuck. {I’m in the coat.|It’s been stuck since the bus and I’m being very calm.}
Somebody near us has renamed their wifi “{we can hear you|it was your turn|we know about the bins}.” {I think it’s about us.|Somebody else has renamed theirs “make me.”}
Got all the way {to the bus stop|into town} in {odd shoes|a jumper that’s on backwards}. {Carried on. It’s a look.|Nobody said anything, which is worse.}
The front door’s started making a noise like a {duck|disappointed aunt}. {We’ve left it. It’s company.|The oil’s in a cupboard that also squeaks.}
Found a box in the cupboard marked “{important|do not throw away|misc.}” in my handwriting. {It’s cables.|There’s another box in it.}
I’ve just {apologised to a door|thanked a ticket machine|said “excuse me” to a mannequin}. {It was very gracious about it.|There were witnesses.}
The plant I forgot about {has a flower|is taller than the lamp}. {The one I look after is dead.|I’m scared to start helping.}
A button came off my {coat|shirt} and {rolled under the one thing I can’t move|went down a drain}. {I watched it go.|I’ve sewn on one that nearly matches. Nearly.}
A man asked me the way to the {station|river} and I pointed with both hands. {In different directions.|He thanked me and went a third way.}
Walked round town with a label sticking out of my {jumper|collar}. {“Medium,” it said, to everybody.|An old woman tucked it in without a word.}
Thought there was one more step. {Stamped on the landing like a horse.|There wasn’t. My whole leg’s still thinking about it.}
{Two|Three} clocks in this {house|room} and none of them agree. {We go by the one with the nicest face.|We take an average.}
I’ve worn the same jumper four days running and today somebody said {“new?”|“that’s your colour.”} {I’ll get another four out of it.|I’ve decided not to wash it.}
The cat from over the road {let itself in|is on our sofa}. {We’ve given it a cushion. It didn’t ask.|It looked at me as if I was the visitor.}
Picked up the wrong bag at the pool. {Somebody’s got my towel and I’ve got their flute.|It’s got better sandwiches in it.}
I can hear a phone ringing {in the wall|under the floor}. {It isn’t mine. It’s a nice tune, though.|It rings at the same time every day. I’ve started waiting for it.}
{I’ve learned|Learned} to whistle. {One note. It’s mine.|I’ve been asked to stop.}
<18+>Took a day off to {get things done|sort the paperwork}. {Watched a man across the road build a wall.|I’ve got a very clean kettle.}
<18+>The plumber’s coming “between now and Thursday.” {I’ve cleaned the bathroom for him.|I’ve put on a proper shirt. I don’t know why.}
<18+>The man next door borrowed my {ladder|drill} two summers ago. {I went round and borrowed it back.|We both know. It’s part of the friendship now.}
<18+>Rang the {council|bank} and got through {straight away|first time}. {I wasn’t ready. I’d forgotten what it was about.|I’d made tea and everything.}
<18+>Moved the sofa {a metre to the left|to the other wall}. {It’s a different life over here.|Found the remote, a fork and [n] years of popcorn.}
<18+>Somebody’s left a chair on the pavement with a note saying “{works|honestly fine|she said no}.” {It’s in our kitchen now.|I’ve walked past it four times.}
<18+>Finally rang about the thing. {It took two minutes. I’d been carrying it round since [season].|They said “oh, you don’t need to do that.”}
<home>Found out what that switch in the hall does. {It’s next door’s light. Sorry, next door.|It turns off the other switch.}
<pupil,term>woke up thinking it was saturday. {got as far as the stairs|had ten good seconds}
<teen>borrowed dad’s jumper. {it’s mine now, that’s the law|he’s looking for it. i’m wearing it}
<!pupil,student>The study group finally met. {We planned the next meeting.|Somebody brought crackers and now we’re a family.}
<retired>Went out for the paper and was gone three hours. {It’s four hundred yards.|Met everybody. Forgot the paper.}
<old>Somebody offered me a seat on the [transit]. {I looked behind me.|I took it. I’m not proud, I’m sitting down.}
<morning>The {kettle|toaster} and I are the only ones up. {We’re not talking yet.|One of us is making a lot of noise about it.}
<evening>The sofa’s got me. {Send somebody with snacks.|The remote’s over there. So this is the channel, then.}
<night>The stairs creaked and I said “hello?” {What was I expecting.|Somebody next door said “hello.”}
<rain>Shared an umbrella with a stranger for {two streets|the length of the bridge}. {We walked in step. Neither of us said a thing.|One went left, one went right. I miss them.}
<windy>My umbrella and I disagreed {at the corner|on the bridge}. {It’s in a bin now. I’m no wetter.|It turned inside out and tried to take me with it.}
<sunny>Sat on a wall for ten minutes {doing nothing|with my face up}. {A snail overtook me.|Somebody joined me. We didn’t discuss it.}
<cold>I can see my own breath {in the hall|in the kitchen}. {Put a hat on to watch telly.|Everyone’s in one room pretending to like it.}
<weekday>The [transit] was on time. {Nobody knew how to behave.|I missed it, because who’d have guessed.}
<pupil,term>fire drill {in the middle of a test|during pe}. {best lesson of the week|stood in a line being counted like sheep}
<pupil,term>somebody’s chair broke in {geography|maths} and nobody’s recovered. {the teacher had to leave the room|he just stayed on the floor like it was fine}
<pupil,term>the teacher called me by the wrong name all lesson. {it’s too late to say anything now|i answered a question as them. got it right, too}
<pupil,term>forgot it was school photo day. {i look like i’ve just been found|mum’s going to frame it anyway}
<teen>our group chat has three names for the plan and no plan. {we’re meeting at “the usual place.” there isn’t one|somebody said “i’m easy” and that was the end of it}
`),
  complaint: b(`
{Who|What kind of person} {puts|leaves} {an empty carton back in the fridge|one square of toilet paper on the roll|a wet towel on a bed}? {I live with them.|Show yourself.|WHO.}
<18+>{On hold|Been on hold} for [n] minutes. {The music has a second verse now.|“Your call is important to us.” Is it.|I know every note.}
{Why|Why oh why} does {every website|everything} need {an account|my date of birth|a password with a symbol in it}? I just want to {buy [athing]|pay the bill}.
{Four|Five|Three} different {apps|cards|codes} to {park|pay for parking|get on the [transit]}. {I walked.|It used to be a coin.}
<18+>Prices {in this town|at the shop|these days}. {I put the [veg] back.|For ONE {pepper|avocado|cheese}?|I’ve started saying hello to the reduced section like an old friend.}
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
{Whoever|The person who} designed {this tap|the hotel shower}: {one question.|did you ever meet a person?} {Which way is hot.|I’ve been here since Tuesday.}
{Update|New update} on my phone. {They’ve moved the one button I use.|Everything’s round now. Nobody asked for round.}
{“We’ve improved our service.”|“To serve you better.”} {They’ve shut the other two counters.|There’s now one person and a potted plant.}
{Trousers|These trousers} have {fake pockets|one pocket, for a single coin}. {It’s SEWN SHUT.|Who is this for.}
<18+>{Someone|Somebody} keeps {putting tins in the paper bin|leaving the hall light on|taking the good trolley}. {I’ve started making a chart.|I know it’s you, second floor.}
<18+>{The delivery|Delivery} window was “between {seven and seven|eight and six}.” {Went to the toilet once. ONCE.|He says he knocked. With what, a feather?}
{Paper cut.|I’ve got a paper cut.} {From a card that said “relax.”|Smallest wound, longest day.}
{They’ve|They have} changed the recipe of {my biscuits|the good crisps}. {“New and improved.” For who.|I’ve written to them. By hand.}
{Two|Three} hours in a waiting room with one magazine. {It was from 1998.|I know so much about caravans now.}
The {bench|sofa|chair} at the {station|bank} has been designed so {nobody can sit on it|you slide off}. {Well done, everyone.|I sat on it anyway. Out of spite.}
{Shrunk|It’s shrunk}. {The chocolate bar, I mean. Same price.|My favourite jumper. It’d fit a cat.}
{Phone call|A call} that {could have been a text|I had to take standing in a hedge}. {Eleven minutes.|“Can you hear me now?” I could always hear you.}
{There’s a|That} sticker on {this pan|the apple|the back of the frame} {that won’t come off|and it has beaten me}. {It’ll outlive us all.|It left most of itself behind.}
{The|Our} street’s been leaf-blown since {seven|half six}. {He’s blowing them from one side to the other.|There isn’t a leaf on it.}
{Umbrellas|People with golf umbrellas} {at eye height|on a narrow pavement}. {I’ve been speared twice.|You’re not a tent. You’re one man.}
<evening>The neighbour’s karaoke {night|machine}. {Same song. Third go. He’s not going to get there.|I know which bit he’s going to miss and I still hope.}
<evening>The neighbour’s new subwoofer. {My soup’s got ripples in it.|I can’t hear the song. I can only feel its opinions.}
<morning>{Shower went cold|Hot water ran out} halfway. {With shampoo in.|I made a sound the neighbours will ask about.}
<boss>{“Quick chat?”|“Got a sec?”} {Forty minutes.|Reader, he did not need a sec.}
<job>{Reply all.|People who reply all.} {“Thanks!” “Thanks!” “Thanks!”|Forty-one emails about a found umbrella.}
<18+,grump>{Restaurants|Cafés} where the menu is a square you scan. {My phone’s at 4%. I’ll starve.|I want a big sticky one with pictures.}
<18+,grump>{Restaurants|Cafés} where you have to clear your own table. {I came out so I wouldn’t have to do things.|I’ve got one of those at home.}
<grump>{Everybody’s|Everyone’s} got a podcast. {Good. I’ve got a sandwich.|My dentist’s got one. It’s about his boat.}
<grump>{Everybody’s|Everyone’s} on a “journey.” {Mine’s to the bus stop.|I’ve been in the same chair since four.}
<18+,cold>{Radiator’s|The radiator’s} {warm at the top and ice at the bottom|making the noise but not the heat}. {I’ve bled it. I’ve pleaded with it.|I’m wearing a blanket like a king in exile.}
<hot>{Whole bus|The whole [transit]}, windows sealed, {no air|sun side}. {A man took his shoes off. I wish him well, elsewhere.|We’ve all become one substance.}
<pupil>group project. {there’s four of us and by four i mean me|so far we’ve got a title page}
<pupil,term>{homework on a friday|a test on a monday}. {she said “have a nice weekend” as well|who hurt him}
<teen>my phone has to sleep in the kitchen. {i can hear it buzzing|it’s getting more rest than me}
<teen>too old for the children’s menu, too broke for the good one. {i had chips|i still wanted the crayons}
<teen>everyone gets to {pick the film|sit in the front} except me. {apparently it was my turn in march|i’m starting a union}
There’s a sign on the door saying “use other door.” {There’s one on the other door as well.|There is no other door.}
Somebody on the [transit] is {clipping their nails|eating an egg|watching a film with the sound on}. {We’re all looking at the ceiling together.|I’ve moved. So has everybody.}
It said “easy open.” {I’ve used a key, a spoon and some language.|It’s on the floor. All of it.}
Dropped my phone {on concrete about forty times|down two flights of stairs}: nothing. Dropped it once on a {rug|cushion}: {gone|the whole screen}.
The timetable says every ten minutes. {Ten minutes from what.|Every ten minutes somebody says “should be one soon.”}
They’ve started playing music in the {lift|waiting room|station toilets}. {Pan pipes.|It was the last quiet place.}
Signed up for one thing and now I get {[n] emails a day|a newsletter about {blinds|horses}}. {I pressed “unsubscribe.” It said “sorry to see you go” and sent another.|They call me “friend.”}
I can’t find the end of the tape. {I’ve been round it [n] times with a fingernail.|I found it. It was a hair.}
{Twelve|Nine} kinds of {milk|crisps|toothpaste} and not the one I like. {There’s just a gap with its name under it.|They said nobody asks for it. I’m asking.}
People who {walk four across|stop dead at the top of the escalator}. {I’m behind you. We’re ALL behind you.|I’ve aged back here.}
<18+>The {builders|people upstairs} start at seven. {With the drill, to be on the safe side.|One of them sings. He’s good, which makes it harder.}
<18+>The form wants {my last five addresses|a document I can only get with this form}. {In black ink. In capitals. In person.|I’m on page nine and it’s asked my name four times.}
<18+>Got a bill for 0.02. {“Final notice.”|The stamp cost more.}
<boss>A meeting about why we’re behind. {We’re behind because of the meetings.|It ran over.}
<grump>“No offence, but.” {There was offence.|I’d like to go back to before that sentence.}
<weekend>Somebody’s got a pressure washer and a free day. {He’s on his second pass of a clean wall.|I can hear it with my head under a pillow.}
<winter,weekday,evening>Dark when I got up, dark when I got home. {I’m told there was a middle.|I waved at the sun through a window for about a minute.}
<pupil,term>they’ve locked the good toilets. {so now it’s a hike|you need a pass signed by someone who’s never there}
<teen>everyone’s just replying “k”. {what did i do|k.}
<pupil,term>three hours of homework for a lesson that lasted fifty minutes. {how|i’d like to see the workings}
`),
  joke: b(`
{My|Our} [appliance] and I have {a lot in common|the same problem}: {we’re old, we’re loud, and nobody can find the manual|we both stop working at five}.
{Told|I told} {the whole table|everyone in the queue} {a joke about paper|my best joke}. {It was tearable.|Nothing. Tough crowd.}
<kids>Told [kid] {a joke about paper|my best joke}. {It was tearable.|Nothing. Tough crowd.}
I’m not {lazy|late|messy}, I’m {on energy-saving mode|building anticipation|creating a rich inner environment}.
{Diet|My diet}, day [n]: {I’ve eaten the calendar.|the biscuits have won again.|I’ve lost four days.}
{My|The} {doctor|physio} said {I need to watch my {drinking|weight}|to avoid stress}, so {I’ve put a mirror in the kitchen|I’ve stopped opening the post}.
Bought a {book about procrastination|self-help book}. {Haven’t opened it.|It’s not helping itself onto the shelf.}
{Parallel parked|I parallel parked} {first try|in one go} {and nobody saw|with no witnesses}. {Typical.|I’d like it on my headstone.}
<18+>{Spent|I’ve spent} my whole life {trying to be normal|being careful} and {it turns out the goose is viral|I pulled a muscle sneezing}.
<18+>{I|Honestly I} {don’t need a personal trainer|don’t need therapy}. I need {someone to follow me round and gently take the {biscuits|phone} away|[n] uninterrupted hours and a {sandwich|barge}}.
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
{Asked|I asked} the librarian {for a book on paranoia|where the books about ghosts are}. {“They’re right behind you.”|She whispered it. I haven’t slept.}
My {plant|sourdough|houseplant} and I have an agreement: {I forget about it, it forgives me|it dies slowly and I say “aww”}.
I’m on a seafood diet. {I see food, I — sorry. My uncle’s typing.|You know the rest. Everybody’s dad knows the rest.}
{Diet|The diet} starts tomorrow. {It has always started tomorrow.|Tomorrow’s had a very full schedule for years.}
Told my {satnav|phone} to “take me home.” {It took me to my mum’s.|It’s got a point about the bakery.}
My password is {the name of my first pet plus the crying|“incorrect,” so it just reminds me}.
{Bought|I bought} a new boomerang. {Can’t get rid of the old one.|Threw out the old one. Three times.}
{Bought|I bought} some invisible ink. {Can’t find it.|Or an empty bottle. Time will tell.}
My horoscope said {“someone is thinking of you.”|“an old friend will be in touch.”} {It was the bank.|It was the dentist.}
The fortune cookie said {“help is coming.”|“look for a sign.”} {It was a second cookie.|I’d already eaten half of it.}
{I’ve got|I have} a photographic memory {but nobody’s developed it|, no film}.
{Why did|So why did} the scarecrow get a {medal|promotion}? {Outstanding in his field.|You know why. You KNOW why.} I’ll see myself out.
{Why did|So why did} the baker ask for {a day off|a lie down}? He kneaded one. {Sorry.|I’ve been saving that.}
{Entered|I entered} a pun competition. {Sent ten in, hoping one would win. No pun in ten did.|Came second to a man called Mark. He got full ones.}
{Entered|I entered} a patience competition. {Still waiting to hear.|They said they’d ring. It’s been [n] years.}
{Trying|I’m trying} to be more spontaneous. {It’s in the calendar for the 14th.|I’ve made a list.}
{Tried|I tried} to live in the moment. {The moment was mostly laundry.|It was a [weekday]. I’d pick a different one.}
<old>{The|My} doctor told me to act my age. {I’ve never been this age before.|I had a nap in his waiting room.}
<partner>[Spouse] asked for something with diamonds. {Pack of cards.|You should see the kite.}
<partner>[Spouse] said “anything but socks.” {You’ll never guess. (Gloves. For feet.)|Slippers are not socks. I’ll be making that case tonight.}
<boss>Boss said “dress for the job you want.” {I’ve been sent home. Something about the {cape|snorkel}.|So I’m in pyjamas.}
<cat>{Put|I put} [cat] on the scales. {We don’t weigh [cat] any more.|The scales said “one at a time please.”}
<pupil>made a revision timetable. {coloured it in. tired now|that’s the revision done}
<teen>asked dad for a lift. {got a speech about legs|he told me how far he used to walk. it gets further every year}
`),
  question: b(`
Anyone know a good place to get {coffee|breakfast|a haircut|noodles|decent bread} around {here|[city]} that isn’t ridiculously expensive?
<35+>{Does|DOES} anyone {else|out there} remember [oldthing]? {Or is it just me.|Asking for me. I’m the friend.}
<18+>{Can|Can anyone} recommend a {plumber|dentist|mechanic|good vet|piano teacher} in [city]? {Ours {retired|moved away}.|Not the one with the van. Never again.}
<18+>{Serious question:|Genuine question:|Quick one:} {how often do you wash|what do people actually do with} {pillows|a “guest towel”|the good plates|leftover candles}? 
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
<18+>What did you {all |}want to be when you were {seven|six|little}? {I wanted to be a bus.|I wanted to be a {vet|pirate|weatherman}. I’m [ajob].|Not this, that’s for sure.}
{If you could|If you could only} eat one {thing|meal} for the rest of your life? {Mine’s [food]. No hesitation.|I need to know who I’m dealing with.}
{Need|I need} a name for {a cat|a boat|a sourdough starter|a goldfish}. {Go.|Nothing cute.|Current front-runner is “Kevin.”}
{Is there|Is there a} word for {when you both go the same way on the pavement|the crumbs at the bottom of a bag|laughing at a funeral}? {There should be.|Asking after an eventful day.}
How long is {too long|normal} to {keep a birthday card|leave a pan “to soak”|avoid a neighbour}? {It’s been a while.|Be gentle.}
{Who|Which of you} {irons their sheets|reads the terms and conditions|eats the end of the bread}? {I’m not judging. I just want to look at you.|Show yourselves.}
What’s the oldest thing in your kitchen? {Mine’s a wooden spoon with a bite in it.|I’ve got a jar that’s older than the building.}
What’s {the best thing you’ve found in a coat|a smell you’d recognise anywhere}? {I’ll go first when I’ve had a think.|It’s for nothing. I’m just nosy.}
{Do|Does anyone know if} pigeons {have knees|come back to the same window|remember faces}? {There’s one here that’s behaving like we’ve met.|It matters more than I can explain.}
{Has anybody|Anyone} ever actually {used the little pocket in jeans|finished a lip balm|been thanked by a cat}? {One person. That’s all I need.|I’ve asked everyone here.}
{Need|I need} a {song|film} for {cleaning the oven|a long bus ride|when you’ve been brave at the dentist}. {Loud, please.|Nothing with a flute.}
{Do we tip|Do you say thank you to} the {bus driver|cash machine|self-checkout}? {I do. I can’t stop.|My cousin says no and I think less of him.}
{How do I|How does a person} {tell the barber it’s wrong|leave a party}? {Four years I’ve been doing it badly.|Asking from the bathroom.}
{How do I|How does a person} get out of a hammock? {I’m in one now.|It’s been an hour. I can see my drink.}
{What do you|What do people} call the {end of a loaf|thing you change channels with|fluff in a pocket}? {We’ve got six words for it in this house.|I said mine out loud and the room went quiet.}
What’s the {bravest|silliest} thing you’ve ever {posted a letter about|bought at a market}? {Mine’s a harp. No, I can’t.|I’ll put mine in the comments if it goes well.}
<night>{Who else is|Anyone else} up? {What are you eating?|Quick, tell me something boring.}
<kids>{Other parents:|Parents of older ones:} do they ever {close a door|finish a glass of water|eat the crust}? {Lie to me.|Ever. In their lives.}
<snow>{Is everything|Are the schools} shut? {I’ve got my boots on either way.|The radio’s reading a very long list.}
<pupil>who’s got the {maths|history|chemistry} homework. {not to copy. to admire|asking for me. i’m the friend}
<teen>what do you say when your friend’s mum asks how school is. {i said “you too”|i’ve been nodding for a while now}
What’s the stupidest thing you’ve carried home? {Mine’s a door. Two miles. In the rain.|I’ve got a stool on my lap on the [transit], so I’ll start.}
Do you {say hello to|wave at} {magpies|dogs|boats}? {All of them?|I’m trying to find out if it’s just our family.}
Who taught you to {whistle|tie your shoes|cook an egg}? {I’ve been trying to remember all day.|Mine was a lodger with one eyebrow.}
How many {mugs|umbrellas|pairs of scissors} is a normal number? {I’ve just counted.|We’ve got [n] and can never find one.}
What did you have on your wall when you were ten? {Mine was a map of somewhere I’d made up.|I had one poster and it was about teeth.}
Does anybody else {count stairs|eat round the edge first|skip the cracks}? {I’ve never said it out loud before.|Say yes.}
<18+>What’s the {nicest|oddest} thing a stranger’s said to you? {Mine was “you walk like a captain.”|I got one today and I’m still deciding.}
<pupil>is anyone else’s school {freezing|weirdly hot|full of pigeons}? {ours has one room that’s its own country|just checking it’s not only us}
`),
  food: b(`
{Made|I made} [food] {tonight|for dinner|from scratch}. {There were no leftovers.|Too much {garlic|chilli}. No such thing.|Kitchen looks like a crime scene.|Three people asked for the recipe. There is no recipe.}
[Food]. {That’s it, that’s the post.|End of the week done right.|I have no regrets.|Second plate. Don’t @ me.}
<18+>{My|My late} {grandmother|mother|aunt} always {said|told me} {the secret to|the trick with} [food] is {patience|butter|not looking at it|a pinch of something she never told us}. {Still can’t get it right.|Tonight I got it. Tonight it tasted like her kitchen.}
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
<18+>{Market|Went to the market} {this morning|early}. {Came home with [veg], [veg2] and {a fish that’s still judging me|no plan whatsoever}.|The [veg] man gave me {an extra handful|a wink and a discount}.}
<18+>{The good [dish] place|My favourite [dish] place} {is closing down|has closed}. {[n] years.|I’m not ready.|Went for one last plate. He wouldn’t let me pay.}
Ate [food] {standing up|straight out of the pan|over the sink}. {Like a person with somewhere to be.|One less plate.|It tastes better and I can’t prove it.}
{Followed|I followed} the recipe {exactly|to the letter} {for once|this time}. {It came out worse.|Turns out they do know what they’re talking about.}
{Swapped|I swapped} the [veg] for [veg2]. {Nobody died.|It’s a different meal now and nobody will say so.}
<18+>{Had|We had} [food] at {a friend’s|the neighbours’|a wedding} and {I’ve been lying about mine for years|I asked for the recipe before I’d swallowed}.
{Somebody|Someone} left [food] {on our step|by the door} {today|with no note}. {I know whose dish it is.|Best kind of mystery.}
{Cooked|I cooked} for {one|six|ten}. {Made enough for a wedding.|It was gone before I sat down.}
{Too much salt|Forgot the salt} in the [dish]. {Everyone knew. Everyone was polite.|Lemon fixes everything. Nearly.}
<18+>{Bought|I bought} the {expensive|posh} {butter|olive oil|eggs}. {I’m ruined. I can’t go back.|Tastes the same with my eyes shut.}
There’s a {tub|jar} at the back of the fridge. {It was [food] once.|Nobody’s brave enough.|It’s been there longer than the fridge.}
Our oven runs hot {on the left|at the back}. {That’s not burnt, that’s the left.|You learn to rotate.}
{Queued|I queued} {forty minutes|half an hour} for [food]. {Sat on a kerb and ate it in silence.|Would I do it again? I’m in the queue again.}
{Peeled|I’ve peeled} [n]0 {potatoes|onions|garlic cloves}. {My hands will smell like this till {Sunday|spring}.|Somebody else can wash up.}
The timer went off and {I’ve no idea what for|nobody remembers setting it}. {Something’s in the oven. Or was.|It was the eggs. It’s always the eggs.}
[Food] for the {third|second|fourth} {night|day} running. {No complaints.|It gets better. That’s science.}
{Lid|The lid} won’t come off. {It’s been round the whole family.|Hit it, warmed it, swore at it. Having toast.}
{Ordered|I ordered} the same thing as always. {The waiter had already written it down.|Then spent the whole meal looking at everybody else’s.}
{One|There’s one} {dumpling|slice|biscuit} left on the plate. {It’s been nine minutes. Nobody will be the one.|We’re all looking out of the window.}
{Chopped|I chopped} chillies and then {rubbed my eye|scratched my nose}. {You only do it once a year, every year.|Typing with the other half of my face.}
{There’s|Got} {turmeric|beetroot|soy sauce} on {the ceiling|my only white shirt|the dog-eared page of the good cookbook}. {I live here now, says the stain.|Dinner was worth it. Just.}
<evening>{What’s everyone having?|What are we all eating?} {We’re on [food].|I’ve opened and shut the fridge [n] times.}
<evening>It was going to be [food]. {It’s toast.|Then I sat down for a second.}
<morning>Finished the good {bread|jam|coffee}. {It’s downhill from here.|Nobody knows it was me yet.}
<18+,weekend>{Big cook|Batch cooking} {today|all day}. {[n] boxes of [dish] and a freezer that won’t shut.|Every pan’s out. Every single pan.}
<rain>{Proper|This is} [dish] weather. {Windows all steamed up.|Put twice as much in as it said.}
<summer>{Ate|We ate} outside. {The wasps had the jam.|Everything tastes better on a wobbly table.}
<summer>{Picked|I picked} {strawberries|cherries|plums} for an hour. {I’ve got four. I’ve eaten the evidence.|My fingers are a crime scene.}
<winter>The kitchen’s the only warm room. {So that’s where we all are.|I’m cooking mostly for the heat.}
<kids>[Kid] {made|cooked} {dinner|pancakes}. {There’s flour on the ceiling.|I ate all of it. ALL of it.}
<kids>[Kid] tasted the [dish] and said it {“needs less”|“tastes like Tuesday”}. {Everyone’s a critic.|I’ve written it on the recipe.}
<partner>[Spouse] swears you don’t {rinse the rice|salt the water|need a lid}. {We’re not speaking until after dinner.|I did it anyway, quietly.}
<partner>{Left|I left} [spouse] in charge of {the sauce|the rice}. {We’re having bread.|It’s better than mine. I’ve said nothing.}
<18+,parentAlive>Rang [parent] for the [dish] recipe. {“You just do it till it looks right.”|An hour later I know everything about the neighbours and nothing about the recipe.}
<dog>{Dropped|I dropped} a {meatball|piece of cheese}. {It never reached the floor.|[Dog] moves like water.}
<teen>{made|i made} {noodles|eggs} and {didn’t burn anything|nobody helped}. {chef behaviour|someone tell my mum}
<grump>{Menu|The menu} said “small plates.” {So, not enough food. Just say that.|I had chips on the way home.}
<old>{We|My mother} never measured a thing. {A bit of flour. Then a bit more.|I tried to write it down once. “Until it sounds right,” it says.}
<pupil,term>lunch was {“pasta”|“curry”}. {the quotation marks are mine|i had four bread rolls}
<teen>{cereal|toast} for the {third|fourth} time today. {it’s called a routine|mum’s started counting}
I went out for the ingredients and came home without the main one. {We’re having “sauce.”|It’s just rice now.}
The pan handle came off {mid-stir|on the way to the table}. {Dinner’s on the floor. It looks happy there.|I’m still holding the handle.}
Somebody ate {the good cheese|the last yoghurt|the other half of my sandwich}. {Nobody’s moving until I find out who.|One of us is humming and it isn’t me.}
I said “just a little.” {I got the biggest slice on the plate.|She looked at me and put another spoon on.} {I finished it, obviously.|You don’t argue with that.}
{Three|Five} of us and everybody wanted the corner piece. {It went to a vote. Then a recount.|Next time I’m baking it in the shape of a star.}
Tried to flip a pancake {like they do on telly|with one hand}. {It’s on top of the cupboard. It can stay there.|It came back down. Just not here.}
Bought a {pineapple|coconut} because it looked {friendly|lonely}. {We’ve been sat opposite each other since [weekday2].|I don’t own anything that opens it.}
The soup of the day is the same as yesterday’s. {I asked which day. He said “a good one.”|I had it again. It’s better today.}
My aunt “just threw something together.” {It was four courses.|There’s still a pudding coming. I can hear it.}
Cut the cake and {it’s raw in the middle|it sighed}. {We’re eating round the edge.|Back in it goes. Nobody saw.}
Been told my {tea|rice|gravy} is {“strong”|“confident”}. {I’m choosing to be pleased.|They left half of it, confidently.}
Somebody near here is frying onions. {I’ve opened every window.|I’ve walked past twice, slowly.}
One bite of [food] and the whole table went quiet. {I think that’s good.|High praise, from this lot.}
Grew one {tomato|strawberry|chilli}. ONE. {Cut it into four so everybody could say something nice.|We had a small ceremony and then it was gone.}
Ran out of {eggs|milk|flour} halfway through. {I’ve used yoghurt and hope.|The neighbours lent me some and now they’re waiting for a slice.}
The recipe said “serves four.” {Four what.|There were two of us. Not a crumb.}
The recipe starts with “the night before.” {It’s already the day.|Nobody told me, the night before.}
Taught {a friend|my neighbour} to make [food]. {Theirs is better. I’m thrilled. I’m fine.|They put [veg] in it. I had to look out of the window.}
Somebody brought [food] to a picnic in a {washing-up bowl|hat box}. {It was the best thing there.|No lid. Two buses.}
We’ve got {one fork|three spoons} and no idea where the rest went. {Eating in shifts.|Somebody’s building something.}
<18+>Had people round for dinner. {Everything was ready at once, except the chairs.|They did the washing up and found the cupboard we don’t talk about.}
<18+,single>Table for one. {He brought two menus and then took one back very slowly.|They took the other chair, so my coat had to stand.}
<cold>Both hands round a bowl of soup. {Not even eating it yet.|I can feel three fingers now. Four.}
<hot>An ice lolly, the back step, {shoes off|feet in a bucket}. {It lasted about a minute.|Half of it’s on my knee.}
<evening>The water won’t boil. {I’ve looked away. I’ve looked back.|We’re all stood round it like a fire.}
<kids>[Kid] only eats {white|orange|square} food this week. {We’re running out of ideas and it’s [weekday].|Last week it was round things. I miss round things.}
<partner>[Spouse] said the soup needed “something.” {A different cook, apparently.|I handed over the spoon and went for a walk.}
<teen>cooked for everyone. {it was pasta. it was mostly pasta|they all said “mmm” at the same time, which is suspicious}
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
[Pet] sneezed and {frightened the neighbours|fell off the {step|sofa}|was furious about it}. {It took us all a minute.|We’ve had to have a sit down.}
{Bought|I bought} [pet] {a bed|a toy|the expensive food}. {The box it came in is a huge success.|[Pet] looked at it, then at me, then left.}
{Someone|A visitor} said they’re “not really an animal person.” [Pet] {has been on their lap for an hour|chose them. Of course}. {They’ve gone quiet. They’re smiling.|You could see the exact second.}
[Pet] is {under|behind} the {sofa|curtain} and thinks {we can’t see|it’s working}. {There’s a tail.|We’ve been calling for ten minutes. We’re all in on it.}
{Moved|I moved} the {chair|bowl} by {a hand’s width|about this much}. [Pet] {has filed a complaint|walked round it like a crime scene}.
{I’ve got|I have} {[n]00|four thousand} photos of [pet] and {two of my family|none of my passport}. {The balance is right.|Ask to see them. Please ask.}
[Pet] {heard|can hear} {the fridge|a packet} from {two floors up|a dead sleep}. {Can’t hear “no,” though.|I hadn’t even opened it.}
<dog>[Dog] made a friend at the park called {Pickle|Senator|Olive}. {The owner and I have run out of things to say.|They ran in a circle for forty minutes. I envy that.}
<dog>{Postman|The postman} brought a biscuit. [Dog] {has reconsidered everything|is embarrassed about the last five years}.
<cat>[Cat] has {two|three} dinners a day. {We’ve just found out about number 12.|The family over the road calls [cat] “Kevin.”}
<cat>[Cat] is staring at the wall again. {I’ve stopped asking.|I looked too. There’s something about it.}
<cat>[Cat] is sitting in the sink. {I washed up round it.|We’re brushing our teeth in the kitchen now.}
<rabbit>[Rabbit] {thumped|stamped} at {the hoover|my slippers}. {The hoover has apologised.|I’ve been told.}
<parrot>[Parrot] {said “hello” to the vet|answered the phone}. {Then something much worse.|They had a longer chat than I ever get.}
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
<18+,parentAlive>{Rang|Called} [parent] {today|tonight}. {Forty minutes. Thirty-eight of them about {the neighbour’s hedge|someone I’ve never met}.|“I won’t keep you.” Kept me an hour. Loved it.}
<parentAlive>[Parent] {has learned|has just discovered} {voice messages|stickers|how to video call}. {It’s been [n] messages since lunch.|I’ve seen a lot of ceiling today.}
<18+,parentAlive>{I’ve turned|Turned} into [parent]. {Said “we have food at home” out loud and heard the echo.|Switched off a light in an empty room and sighed.}
<sibling>{Lunch|Whole day} with [sibling] {today|this weekend}. {We’re {forty|adults} and we still fought over the front seat.|Laughed so much I had to leave the table.|Same jokes. Same punchlines. Same us.}
<grandkids>{The grandkids|[Grandkid]} {came over|stayed the weekend}. {House is destroyed. Heart is full. Back is gone.|Gave them back at six. Slept at seven.|I say yes to everything. It’s in the rules.}
<weekend>{Whole family|Everyone} {round the table|in one room} {today|for once}. {Loud. Perfect.|[n] people, one bathroom.|Someone cried, someone sang, someone broke a chair.}
<18+>{Found|Mum found} {an old video|a box of photos} {of us as kids|from when we were small}. {My HAIR.|We were so little. They were so young.|Nobody warned me I’d cry before breakfast.}
{Family group chat|The family group chat} {has [n] unread|is at it again}. {It’s about {a lasagne|who has the ladder|a photo from 1997}.|I was gone for ONE hour.}
<18+,single,young>{My aunt|My auntie} asked {when I’m settling down|if there’s “anyone special”}. {There is. It’s [food].|I showed her a photo of my dinner.}
<smallkids>[Kid] {wore|insisted on wearing} {wellies|a cape|two hats} {to the shops|all day}. {Nobody said a word. They knew.|I wish I walked like that.}
<smallkids>Played hide and seek. [Kid] {hid behind a lamp|shouted “I’m in the cupboard.”} {Looked for twenty minutes.|I made it last.}
<smallkids>{Found|I’ve found} {a sausage|half a pear|a library card} in {my shoe|the printer|my coat}. {[Kid] says it “lives there.”|[Kid] will be answering no questions.}
<smallkids>Number of “why”s before breakfast: [n]{2|7}. {I ended on “because physics.”|We’ve reached the edge of what’s known.}
<smallkids>[Kid] has told {the whole bus|the doctor|our neighbour} {that I cry at adverts|how old I am|that we had crisps for tea}. {I’m moving.|True. Rude, but true.}
<smallkids>[Kid] has {a stone|a snail|an invisible horse} {called {Martin|Mrs Potato|Dave}|and we all have to say goodnight to it}. {There was a scene in the car park.|It’s got its own chair.}
<smallkids>{Asked|I asked} [kid] to {get dressed|put shoes on}. {One sock, a hat, and total confidence.|That was [n] songs ago.}
<smallkids,evening>Just one more story. {That was [n] stories ago.|I fell asleep first. [Kid] put a blanket on me.}
<schoolkids>{Packed|I packed} [kid]’s lunch and {left it on the roof of the car|ate half of it}. {I’ll be hearing about this at the wedding.|It was a very good lunch. That’s on me.}
<schoolkids>[Kid] has just remembered needing {a Viking costume|a shoebox volcano|[n]0 cupcakes} {by tomorrow|for the morning}. {I’ve got a tablecloth and a dream.|“I DID tell you.” When? WHEN?}
<schoolkids>School report’s in. {“[Kid] is a pleasure and never stops talking.”|Apparently [kid] is “very helpful.” Whose child is this.}
<schoolkids>[Kid] {came home|came out of school} with {somebody else’s coat|a certificate for “trying”|one shoe}. {No explanation offered.|I’ve got questions. [Kid] hasn’t got answers.}
<teens>{Asked|I asked} [kid] {how school was|what’s new}. {“Fine.”|A shrug. A GOOD shrug, though.} {That’s up from yesterday.|I’ve read a lot into it.}
<teens>[Kid] laughed at {my joke|something I said}. {Out loud. I’ve written the date down.|Then remembered who I was.}
<teens>Every {mug|glass|spoon} we own has moved to [kid]’s room. {It’s like an archaeological dig up there.|I found one from last year.}
<teens>{Teaching|I’m teaching} [kid] to {iron a shirt|make soup|use the washing machine}. {“Is it always this boring?” Yes.|One of us is very patient. It’s [kid].}
<kids>{Sorting|Going through} [kid]’s old {clothes|drawings}. {I’ve kept nearly all of it. That’s not sorting.|There was a tiny sock. I’m done for the day.}
<kids>The whole car sang {the same song|one song} {there and back|for two hours}. {[Kid] knows a verse I’m sure isn’t real.|I’d give a lot for silence. Not everything, but a lot.}
<kids>{Measured|We measured} [kid] against the door frame. {I’ve checked it twice. That can’t be right.|The pencil’s had to move up a whole hand.}
<kids,weekend>{Muddy boots by the door|Wet coats everywhere}. {Good day.|We went for a “short” walk.}
<partner>[Spouse] came home with {another plant|a lamp|a third ladder}. {“It was on offer.” So was the last one.|We don’t have a place for it. We’re making a place.}
<partner>{Sent|I sent} [spouse] out for {milk|one lemon}. {Back with a {rug|paddling pool|cheese neither of us can pronounce}.|That was two hours ago.}
<partner>Took us {forty minutes|all evening} to choose a film. {[Spouse] fell asleep during the titles.|We watched the one we always watch.}
<partner>[Spouse] talks in [spousehis] sleep. {Last night: “put it on the boat.”|“No, the BIG one,” apparently.} {I’ve got questions.|I said “okay” and that seemed to help.}
<partner>It’s [spouse]’s turn to {do the bins|ring the plumber}. {[Spouse] says it’s mine.|There’s a chart. The chart is disputed.}
<partner>[Spouse] {loads the dishwasher|folds a towel|packs a car} like {a raccoon on a deadline|there’s a prize}. {I redo it at night.|I’ve stopped looking. It’s how we last.}
<partner>{Ran into|I ran into} [spouse] in the supermarket {by accident|today}. {We’d both come for the same milk.|Flirted a bit by the onions.}
<married>Our song came on in the {supermarket|dentist’s|garage}. {[Spouse] danced. In public. On a [weekday].|We both pretended not to notice and then both noticed.}
<parentAlive>[Parent] sent me {a newspaper cutting|[n] photos of a cloud|a weather warning for {the wrong country|yesterday}}. {With a thumbs up.|No message. Just that.}
<parentAlive>{Fixed|I fixed} [parent]’s {phone|radio|telly}. {It was off.|It was the volume. It’s always the volume.|Paid in soup.}
<18+,parentAlive>Went round to [parent]’s for {an hour|a cup of tea}. {Came home with {a casserole|three jumpers|a ladder}.|Left four hours later with a bag of plums.}
<18+,parentAlive>[Parent] {asked|keeps asking} {if I’m eating|when I’m visiting|whether I’ve got a warm coat}. {I’m [age].|I was there on {Sunday|Thursday}.}
<parentAlive>{Found out|I’ve found out} [parent] {has been winning at bingo|was in a band|can ride a unicycle}. {[Age] years I’ve known this person.|“You never asked.”}
<sibling>[Sibling] still owes me {a tenner|a jumper|my good scissors} from [oldyear]. {With interest, that’s a house.|I haven’t forgotten. I’ll bring it up at the funeral.}
<18+,sibling>[Sibling] rang to {tell me something and forgot what|ask if I remember the {blue car|awful soup}}. {We talked about nothing for an hour.|Good chat.}
<sibling>{Someone|The woman at the shop} said I look just like [sibling]. {We’re both offended.|I’ve sent [sibling] a photo of my face, for reference.}
<18+,sibling>{Went|I went} halves with [sibling] on {a tent|a very old car|a second-hand boat}. {There’s already a dispute.|I own the back half. Read the paperwork.}
<grandkids>[Grandkid] has taught me {to send voice notes|a card trick|a dance}. {I’ve shown everyone at the butcher’s.|I’ve got it nearly right. Nearly.}
<grandkids>[Grandkid] asked if I knew any dinosaurs. {One or two.|I said I’d been to school with one.}
<grandkids>[Grandkid] asked if I was born before {the moon|telephones|bread}. {I said I’d have to check.|I’m not sure what answer would have helped me.}
<grandkids>{Biscuit tin’s|The biscuit tin’s} empty and [grandkid] {knows nothing about it|says it was the wind}. {Same face I used to pull.|I’ll be filling it again before the weekend, of course.}
<weekend>All the cousins {over|here} {today|for the day}. {The sofa’s a ship.|Nobody’s seen the biscuits since noon.}
My great-aunt {Rosa|Ines|Vera|Amina} {has met someone|has bought a scooter|beat everyone at cards}. {She’s eighty-four.|We’re all a bit jealous.}
There’s one {photo|jug|jumper} that comes out every time we’re all together. {It came out today.|I’ve tried hiding it.}
My uncle told the {goat|ferry|wedding cake} story again. {It’s got longer.|There didn’t use to be a policeman in it.}
<18+>{My cousin|One of my cousins} {named the baby|named the boat} after {a cheese|the street we grew up on}. {Nobody’s said anything. We’ve all rung each other.|It suits it, annoyingly.}
<18+>{Somebody|One of us} has to {phone|visit} Auntie {Bea|Nadia|Lil}. {It’s been nine minutes of nobody typing.|We’ve drawn straws. I’ll need a lift and a strong coffee.}
<18+,single>{Someone|A cousin} asked who I’m bringing to the wedding. {My appetite.|A coat. It’s outdoors.}
<teen,sibling>[sibling] {ate my leftovers|has got my charger|is wearing my hoodie}. {apparently it’s “ours”|there’s going to be a hearing}
<teen,sibling>[sibling] got the front seat again. {because of “legs”. i’ve got legs|i’m keeping a record}
<teen>mum’s on here now. {hi mum|everyone act normal}
<teen>family film night. {dad was asleep in nine minutes|it was actually alright. don’t tell them}
<teen>nan says i’ve grown. {she says it every sunday|i think she’s shrinking and nobody will tell her}
<teen>teaching grandad to {send a photo|use the group chat}. {it’s all thumbs so far|he’s sent [n] and one is the telly}
<parentAlive>[Parent] sent me a photo of dinner. {It’s a thumb, mostly.|Then a second one, “in case.”}
<parentAlive>[Parent] hums when the crossword’s going badly. {I’ve made tea.|It’s been a whole album today.}
<parentAlive>Taught [parent] “{lol|brb|no worries}.” {It’s in every message now, including the one about the funeral.|It’s being used as a full stop.}
<18+,parentAlive>[Parent] rang because the telly’s “started describing things.” {It’s the setting for people who can’t see. We’ve both got quite into it.|Forty minutes on the phone. It can stay that way, apparently.}
<18+,parentAlive>[Parent] “doesn’t want anything” for the birthday. {I’ve been sent a link.|I’ve been told the size, the colour and the shop.}
<18+,parentAlive>Drove [parent] to the dentist. {“Slow down.” I was parked.|We were an hour early. We’re always an hour early.}
<partner>[Spouse] has a new system for the {fridge|bookshelf}. {I put something back wrong and we both heard it.|I’ve been shown it twice. There’s a diagram.}
<partner>Asked [spouse] what we’re doing at the weekend. {“Nothing.” Best news I’ve had.|Apparently I agreed to it in March.}
<partner>Building a wardrobe with [spouse]. {We’re being very polite to each other.|There’s one screw left over and neither of us will say it.}
<partner>[Spouse] and I have been saying {“we should get a new tap”|“we must have them round”} for [n2] years. {It’s practically our song.|We said it again today, with feeling.}
<married>Found our wedding list in a drawer. {We never did get the fish kettle.|[n] people I couldn’t pick out of a crowd, and one I miss.}
<kids>[Kid] asked if we’re rich. {I said “in what way?”|We had a look down the sofa and it turns out no.}
<kids>[Kid]’s new favourite word is {“literally.”|“actually.”|“technically.”} {Dinner takes longer now.|I’ve caught myself doing it.}
<kids>Found [kid]’s list of rules for the house. {Number four is “no singing before breakfast.” That’s aimed at me.|Nobody will tell me what number seven means.}
<smallkids>[Kid] “helped” with the {washing up|painting}. {We’re at the stage where everything’s wet.|It took three times as long and I’d do it again.}
<smallkids>[Kid] waved at every single {lorry|dog|person} on the way home. {Most of them waved back.|We were forty minutes late and nobody minded.}
<smallkids>[Kid] won’t go to sleep without {one particular spoon|a photo of a digger|my left shoe}. {It has to be that one. I’ve tried others.|We’ve stopped asking.}
<schoolkids>[Kid] has been made {class librarian|captain of the chess team|recycling monitor}. {There’s been a change of tone at home.|We’re getting notices on the fridge.}
<teens>[Kid] cooked tea for everyone and washed up. {I’m waiting to hear what it’s about.|Nobody say anything. Carry on as normal.}
<teens>Got a message from [kid], who’s upstairs: {“is there food”|“can you laugh quieter”}. {I replied with a thumb. Apparently that’s aggressive.|We’re closer than we’ve ever been.}
<sibling>[Sibling] and I {still have a handshake|have the same laugh}. {It came out in a library today.|We did it at a wedding and had to be moved.}
<18+,sibling>Rang [sibling] to check on something from when we were small. {We remember two different holidays.|It was a goat. I KNEW it was a goat.}
<grandkids>[Grandkid] fell asleep on my arm. {I can’t feel my hand. Nobody move.|I’ve watched a whole programme about canals.}
<grandkids>[Grandkid] put me in the game. {I’ve been a wizard for an hour and I’ve mostly walked into walls.|I’m told I’m the slow one. I’m told that’s useful.}
My uncle won’t use {the new roundabout|escalators|the front door}. {We’ve stopped asking.|He’s written to somebody about it.}
Whole family round and I’m on the children’s table. {At [age].|The talk’s better down here.}
A cousin has done our family tree. {It’s all farmers, and one man who just says “left.”|Everybody’s got the nose. There’s proof now.}
<teen>mum says every name in the family before she gets to mine. {i was my uncle today|i answer to all of them}
<teen>the little cousins are here and they’ve found my {room|phone}. {everything’s sticky|i’ve been told to “be nice”}
`),
  work: b(`
{First|Last} {shift|day} of the week {done|over}. {Feet up.|Nobody speak to me.}
<morning>{Early start|Early one} {today|again}. {The sun and I arrived together.|Coffee is doing all the work.}
<evening>{Home.|Finally home.} {Long one today.|What a day.} {Shoes off before the door shut.|Dinner standing up at the counter.|Going to stare at a wall for a bit.}
<promoted>{Being|Turns out being} {the one in charge|[ajob]} means {more meetings and the same mug|everyone tells you when the toilet’s broken}.
<longjob>[jobyears] years at [company]. {I’ve outlasted [n] {managers|kettles|office plants}.|They gave me a pen. It’s a nice pen.|Same chair. Different knees.}
<newjob>{Week {one|two|three}|Still new} at [company]. {I’ve learned [n] names and forgotten [n2].|Still can’t find the good toilet.|Everyone’s so nice it’s suspicious.}
{People ask|Someone asked} what [ajob] {actually does|does all day}. {Mostly emails, honestly.|I said “it depends” and stared into the distance.|Even I’m not sure after today.}
<boss>{A good day|Good day} at work. {They do happen.|Writing it down so I remember.}
{Lunch break:|Lunch:} {eleven minutes|a sandwich, over the sink|cut short}. {Living the dream.|Luxury.}
<mon,boss>{Back at it.|Back at work.} {[n] emails.|Someone’s moved my chair.|The plant didn’t make it.}
{Nobody|Not one person} {needed me|asked me anything} for a whole hour. {I tidied a drawer.|I got nervous.}
The thing I was dreading {took four minutes|went fine}. {I’ve been dreading it since [weekday2].|I’ll dread something else now.}
My {back|brain|smile} finished work {an hour|two hours} before I did.
{Small win:|Tiny victory:} {they said thank you|I fixed it before anyone noticed|it arrived when they said it would}. {I’ll take it.|Don’t look directly at it.}
{Someone|A person} said “{you make it look easy|I don’t know how you do it}” today. {I’ve told my reflection.|I don’t either.}
{Forgot|I forgot} my {lunch|keys|glasses}. {Did the whole day like that.|Went back for them. Came back without them.}
<boss>My {boss|manager} has discovered the phrase “{low-hanging fruit|circle of trust|at pace}.” {[n] times since this morning.|Pray for us.}
<boss>{Somebody|Someone} left {a cake|doughnuts|mangoes} by the kettle. {No note. I trust it completely.|Gone in four minutes.}
<boss>The new {starter|trainee} called me “one of the old ones.” {I went and looked in the mirror.|I’ve been here [n] months.}
<boss>{Whole team|The whole team} went quiet when the {lights flickered|big door opened}. {Then somebody said “ghost” and that was the afternoon gone.|It was the plant delivery.}
<mon>I’ve forgotten my password. {Good morning to nobody.|New one’s the old one with an exclamation mark.}
<fri,afternoon,boss>Everyone’s {pretending to be busy|looking at the clock}. {It’s contagious.|Someone’s already got their coat on.}
<evening,boss>{Left|I left} {on time|at five on the dot}. {Nobody stopped me. Is that allowed.|There are people out here. Shops. Birds.}
<weekend>Working today. {Half the city’s in the park and they all want to tell me about it.|The quiet’s not bad, actually.}
<rain,morning,boss>Got in {soaked|with wet socks}. {Squelching with authority.|Spare socks in the drawer. Past me is a genius.}
<longjob>Someone asked how things used to be done here. {I talked for an hour. Nobody stopped me.|“Worse,” I said. Then “better.” Then I had to go and think.}
<promoted>Had to {tell someone off|give a speech} today. {Apologised for most of it.|I brought biscuits.}
<newjob>Somebody at [company] remembered my name. {I could’ve hugged them.|I’ve still been calling her “hey.”}
`),
  exercise: b(`
{[n] km|Went for a [n] km run|Walked [n] km} {today|this morning|before work}. {Legs have resigned.|Slow, but it counts.|Rained the whole way. Loved it.}
{Joined|I’ve joined} a {gym|running club|swimming class}. {Again. This time it’s different. It’s not different.|Met a man called {Keith|Omar|Bruno} who’s eighty and faster than me.}
{Day [n]|Week [n]} of {actually exercising|stretching every morning}. {I can touch my shins.|Everything hurts in a new place.|I hate that it works.}
{Did|Tried} {a class|a workout video} {today|at home}. {The instructor said “last one” and lied.|The cat joined in and did better.|Cried a bit during the {planks|cooldown}. Good cry.}
{Took the stairs.|Took the stairs today.} {All of them.|I want a medal and an oxygen tank.}
<old>{Doctor said walk more,|The doctor says keep moving,} so {we walk every morning now|I do two laps of the park}. {There’s a whole gang of us. We have a bench.|I know every dog by name.}
<cold>{Ran|Went running} in {[temp] degrees|the cold}. {My eyelashes froze.|Passed one other runner. We nodded like astronauts.}
{Ran|I ran} for {the bus|the [transit]}. {That’s my cardio until {March|Thursday}.|Got it. Couldn’t speak for six stops.}
<18+>{Found|I found} my old {trainers|shorts}. {They’ve still got mud on from [oldyear].|We’ve both changed shape.}
{Walked|I walked} instead of getting the [transit] {today|this week}. {There’s a whole street I didn’t know about.|Saw a heron. On a BIN.}
{Stretched|I stretched} and {something went|heard a click}. {I live on the floor now. Post my letters here.|Better or worse, I can’t tell.}
{Signed up for|I’ve signed up for} {a 5k|a swim|a charity walk}. {It’s in [n] weeks. I felt invincible for about a minute.|Someone hide my phone from me after nine o’clock.}
{Table tennis|Badminton|Skipping} {in the park|in the hall} {today|with some strangers}. {Beaten by a man in sandals.|I’d forgotten you’re allowed to just play.}
{[n]000|1[n2],000} steps {today|by three o’clock}. {Most of them were looking for my keys.|I walked round the kitchen to round it up.}
<morning>{Out before anyone else|First one in the park}. {Just me and a man hugging a tree.|I’m going to be unbearable about this all day.}
<young>{gym|the gym} {today|again}. {did arms. can’t wash my hair|a man called me “boss” and i’ve never felt so strong}
<pupil,term>cross country. {hid behind a tree with two other people. we’re friends now|came ninth. there were nine of us}
Went swimming. {Was overtaken by a woman doing backstroke and having a chat.|Swallowed most of the shallow end.}
The instructor called it “gentle.” {I’ve lain down in the changing room.|I’d hate to see “firm.”}
Tried a yoga class. {I was a tree for about a second.|Fell asleep in the lying down bit. It’s allowed. I asked.}
My {running|walking} app said “great job.” {I’d left it on in the bus.|I’d been round the supermarket.}
Cycled up the big hill. {A child on a scooter said “keep going.”|Got off and walked the last bit. We all do.}
Did [n] press-ups. {The last one took a while.|I’ve counted the lying down.}
<30+>Football with the old lot. {I’m in goal now. I’ve been told I’m in goal.|Scored. Pulled something. Worth it.}
<rain>Went for a run anyway. {Everyone I passed laughed. So did I.|My shoes are in the bath.}
<morning>Alarm, shoes, door. {Got as far as shoes.|Don’t ask me about it till I’ve sat down.}
<weekend>Took a flask up the hill. {Took the wrong path at the top and got a better view.|The flask was the best part.}
<pupil,term>bleep test today. {i was out before it got going|i can still hear it}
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
<trip>{The room|Our room} in [tripcity] has {a view of a wall|one spoon|a balcony the size of a tray}. {It’s a very good wall.|I’ve never been so happy with a spoon.}
<trip>{Breakfast here|Breakfast in [tripcity]} is {a whole event|four kinds of cheese and a cake}. {I’ve got bread in my pockets.|I’ve started going to bed early for it.}
<trip>{Shoes: ruined.|Map: useless.} [Tripcity]: {ten out of ten|worth it}. {Asked a nun for directions and got a lift.|Walked up a hill by mistake and there it all was.}
<trip>{There’s a|Found a} {cat|dog} in [tripcity] that {comes on all our walks|sleeps on our step}. {I’ve known him five minutes and I’d sign papers.|He’s got better manners than the guide.}
<trip>{Tried to order|Ordered} {a coffee|water|the fish} in [tripcity]. {Got soup. Lovely soup.|She corrected me, twice, and then gave me extra.}
<trip>{Everybody|Everyone} in [tripcity] {eats at ten|walks up and down after dinner|sits on chairs in the street}. {We’ve been doing life wrong.|I’m taking this home with me.}
<trip>{Bought|I’ve bought} a {rug|clay pot|lamp} in [tripcity]. {It’s bigger than my suitcase. I regret nothing.|It’s got its own seat on the way home.}
<trip>{Bought|I’ve bought} a hat in [tripcity]. {I will not wear it at home. I’m wearing it now.|Everyone here’s got one. Nobody here’s got this one.}
<trip,rain>{Rain|It’s pouring} in [tripcity]. {We’ve been in the same café for four hours and the owner’s teaching us cards.|Everyone’s under one awning, being friends.}
<trip,hot>[temp] degrees in [tripcity]. {We move from shade to shade like lizards.|I’ve been inside a cathedral for the cool and accidentally heard a whole wedding.}
`),
  recommendation: b(`
{If you’re|Anyone} in [city]{,| and hungry:} {go to|try} the {little|tiny} [dish] place {behind the {station|church|market}|with no sign on it}. {Thank me later.|Tell them I sent you. They won’t know who I am.}
{Just finished|Just finished reading} “[booktitle].” {Read it. Then ring me.|I’ve been staring at the wall for twenty minutes.|Slow start, stick with it.}
<18+>{Life tip:|Small tip:} {freeze your {herbs|bananas|bread}|put {a towel|your keys} in the same place every day|keep a spare charger at your mum’s|always say yes to a window seat}. {You’re welcome.|Changed my life. Low bar.}
<18+>{Best|The best} {thing I’ve bought|money I’ve spent} {this year|in ages}: {a decent {lamp|pan|pillow}|proper socks|[athing]}. {I’m boring now and I love it.|I’ve told everyone I know.}
<18+>{Shout-out|Big shout-out} to {the {mechanic|locksmith|pharmacist} on {the corner|our street}|the {bus driver|nurse|postman} who {waited|walked back|remembered my name}}. {Go to him. He’s honest.|Good people still exist.}
{Watched|We watched} “[showtitle]” {last night|over the weekend}. {Don’t read anything about it. Just watch.|The {aunt|soundtrack|lighting} is the best thing in it.}
{Take the|Always take the} {slow train|coast road|long way} to [tripcity2]. {That’s all. That’s the advice.|Sit on the left.}
{Put|Try putting} {a pinch of salt in your coffee|toast under the soup|a peg on the crisps}. {Don’t ask me why it works.|I was a doubter. I was wrong.}
{Go and|If you can,} sit in {the back row of the library|the botanical garden|the cathedral} in [city] {when it’s raining|on a [weekday2]}. {Free, warm, and nobody asks you anything.|Take a bun.}
{Reading|I’m halfway through} “[booktitle].” {Not a lot happens and I can’t stop.|There’s a dog in it. So far he’s fine.}
{Lent|Someone lent me} “[booktitle]” {and I’m not giving it back|and I’ve read it twice}. {Page 40. You’ll know.|I’ve been quoting it at people who didn’t ask.}
{Started|We’ve started} “[showtitle].” {The first two are slow and then somebody opens the freezer.|Everybody in it is awful and I’d die for them.}
{“[Showtitle],”|If you liked anything ever: “[showtitle],”} {second series. That’s the one.|with subtitles, lights off, no phone.}
<18+>{Get|Buy} {the good bin bags|a head torch|a proper tin opener}. {You think you don’t need it. I was like you.|Best four coins you’ll ever spend.}
{The barber|The shoe repair man} {behind the station|by the {market|bridge}} in [city]. {Doesn’t say a word. Perfect work.|He’ll tell you it can’t be done. Then he does it.}
<18+>The woman with the flower stall {behind the station|by the {market|bridge}} in [city]. {Tell her it’s for someone cross.|She picks. Don’t argue. She’s right.}
{Get off|Try getting off} one stop early. {There’s a wall with cats on it.|I’ve lived here [n] years and I’d never seen that door.}
{Ask for|Always ask for} {the small menu|whatever the cook’s having}. {Changed my week.|They look at you differently after.}
{Hot water bottle|A hot water bottle} {on your lap|at your feet} {while you work|on the sofa}. {I’m not old, I’m correct.|Tell nobody. Tell everybody.}
<18+>{Keep|Always keep} {a spoon in your bag|a spare pair of socks in the car|one tin of peaches back}. {There’ll come a day.|I’ve been a hero twice.}
{There’s a|Found a} {bench|step|low wall} in [city] {by the water|behind the museum} that gets the sun till {six|seven}. {I’ve thought hard about whether to tell you.|Bring your own cushion.}
{Say|Just say} {“I’ll think about it”|“that’s a lot for me this week”}. {Nobody dies.|Learned it at [age]. Use it for free.}
{Someone|A friend} told me to {salt the pan, not the steak|whistle when I’m lost|write the date on everything}. {Passing it on.|It’s turned out to be most of what I know.}
<rain>{Museum|The little museum}, {rainy day|wet day}, {nobody in|just you and the guard}. {Ask him about the {clock|stuffed bear}. Go on.|The café does a soup.}
<winter>{Thick socks over thin socks.|Newspaper in wet boots overnight.} {My gran’s been right about everything.|You’re welcome, toes.}
<pupil>sit in the front row. {they only ever ask the back|nobody checks it}
Put your phone in {another room|the bread bin} for an hour. {I read a whole chapter.|I went to look for it eleven times. It still helped.}
You can go up on the roof of the {library|town hall} in [city]. {Nobody tells you. You just ask.|Take a jumper.}
Talk to the {oldest|quietest} person at the {party|wedding}. {Mine once drove a bear to a film set.|I’ve been thinking about that story all week.}
Learn one {knot|card trick|song all the way through}. {Just one. You’ll be asked.|It’s got me out of two bad evenings.}
“[Showtitle].” {Start with the one about the ferry.|Skip the first series. Nobody will know.} {I’ve watched it [n2] times.|Then come and talk to me.}
“[Booktitle].” {I only borrowed it for the cover.|Mine was propping up a table.} {Finished it on the stairs with my coat on.|I’ve now given away three copies.}
Clean your windows. {I thought it was autumn.|There’s a tree out there I’d never met.}
If a {café|barber’s} has {a sleeping cat|one very old chair} in the window, go in. {I’ve never been wrong.|That’s my whole system.}
Write one line down every day. {Today’s says “good soup.”|Last [weekday2]’s says “wind, then a nice man.”}
Wear the good {coat|shoes} on a boring [weekday2]. {A man on the bus said “very smart.”|Nothing happened, but it happened in style.}
Ask {your dentist|a bus driver|whoever’s on the till} what they’re having for dinner. {I’ve had [food] three times this month because of it.|They light up. Every one of them.}
Go to the market ten minutes before it shuts. {I came home with eleven lemons for nothing.|They practically throw the [veg] at you.}
<18+>Get the ugly kettle. {It’s outlived two nice ones.|Mine’s got a name and a temper and it’s never let me down.}
<summer>Put {your pillowcase|a flannel|some grapes} in the freezer. {Somebody told me this last year and I didn’t listen.|You’ve got about ten good minutes.}
<cold>Warm your {pyjamas|socks} on the radiator first. {I’m a new person.|That’s it. That’s the good life.}
<kids>Rainy day with [kid]: {a bedsheet and four chairs|one cardboard box}. {Three hours. THREE.|I’m typing this from inside.}
<pupil,term>get to the lunch queue before {the second bell|the year above}. {the good rolls go first|that’s everything i know}
`),
  nostalgia: b(`
<35+>{Remember|Does anybody remember} [oldthing]? {We had one in {green|orange|the hall}.|I can still {hear|smell} it.|Kids today will never know.}
{Walked past|Drove past} {my old school|the old house|our first flat} {today|this morning}. {It’s so much smaller.|They’ve painted the door. It was better {blue|green}.|Somebody else’s bike outside.}
<35+>{Found|I found} {a mixtape|a letter|a ticket stub} from [oldyear] {in a coat|in a book|behind the drawer}. {Who WAS I.|I remember everything about that day.|Had to sit down for a minute.}
<18+>{Smelled|Just smelled} {cut grass|chalk|that floor polish|sun cream} and {I was eight again|I was back in my {grandparents’ kitchen|old school} for a full second}.
<old>{When I was a [boy],|When I was young,} {we shared one {bicycle|coat|phone} between [n] of us|you could hear the {milkman|market} from {our window|bed}}. {Wouldn’t swap it.|Some of it was awful, mind you.}
<old>{Fifty|Forty} years ago {today|this week} I {started my first job|danced with someone at a {wedding|village hall}|got on a train with one bag}. {Seems like a Tuesday.|I can tell you what I was wearing.}
<school>{Bumped into|Saw} {someone|an old friend} from [school] {today|at the shops}. {Hadn’t changed. Neither of us had. We both lied beautifully.|Talked for an hour in the freezer aisle.}
<35+>{This song came on|Heard our song|That song came on} {in the taxi|in the supermarket}. {[oldyear]. That whole summer in three minutes.|Everyone I loved at nineteen walked in.}
{My gran|My grandad} used to {peel an orange in one go|whistle before coming into a room}. {I did it today without thinking.|I heard someone do it on the [transit] and turned right round.}
{My gran|My grandad} kept string in a tin marked “string, too short.” {I’ve got the tin.|I understand it now.}
<18+>{Found|I found} my old school report. {“Easily distracted.” Oh look, a bird.|“Tries hard, talks harder.”}
<18+>{Found|I found} my old swimming badge. {Ten metres. In pyjamas. I was a hero.|It’s still pinned to the towel.}
<35+>{Dialled|I dialled} our old phone number {from memory|just to see}. {A man called {Carl|Idris} answered. Nice chat.|My fingers knew it. My head didn’t.}
<35+>There was a {shop|café} on the corner by {our school|my first job} that sold {one kind of cake|loose sweets by the quarter|comics from a box}. {It’s a phone shop now.|I could draw you the counter.}
<35+>{Remember|Does anyone remember} waiting a week for photos? {And half of them were thumbs.|And you’d open them right there in the shop.}
<35+>{Remember|Does anyone remember} recording songs off the radio? {The DJ always talked over the end.|One finger on the button. Not breathing.}
<35+>{Remember|Does anyone remember} ringing a friend’s house and getting their dad? {“Who’s speaking please.” Terror.|I’d hang up. He always knew.}
<35+>{Tasted|I tasted} {condensed milk|a certain kind of biscuit|cough syrup} for the first time in {twenty|fifteen} years. {I could see the wallpaper.|My whole back garden came back.}
<18+>{Heard|I heard} {an ice cream van|a school bell|a skipping rhyme} {today|from the window}. {Stood up. Actually stood up.|My legs wanted to run and the rest of me had a word.}
<18+>{My first|My very first} {bike|bedroom|proper coat} was {red|yellow}. {I’ve been chasing that feeling since.|Somebody else has it now. I hope they’re kind to it.}
{Mum kept|Somebody kept} all my drawings. {There’s a horse with six legs. I remember being proud of it.|In date order. In a folder. I had to go outside.}
{Mum kept|Somebody kept} my first shoes. {They’re so small. How were they ever useful.|There’s still sand in one.}
<18+>We used to race sticks under the bridge. {Went back today. Dropped one in.|For HOURS. We had names for them.}
<18+>We used to {sit on that wall all evening|camp in the garden and come in at ten}. {Doing what? Nothing. It was brilliant.|I walked past today and nobody was there. It’s a good wall. Somebody use it.}
<18+>{An old|I found an old} voicemail {on here|on my phone}. {Eleven seconds. “It’s only me.”|I’ve saved it again. I save it every month.}
{Old neighbours|The people we used to live next to} {sent a card|came by}. {They still call me by the wrong name. I answered to it.|They remember me with a bucket on my head.}
<old>We walked four miles to a dance. {And four miles back, with our shoes in our hands.|I couldn’t tell you a single song. I could tell you the sky.}
<old>We {listened to the match through next door’s wall|had one bath between all of us on a Sunday}. {Nobody thought it was a hardship. It was just the weekend.|I’d go back for an afternoon. Not longer.}
<old>{There was a|I had a} teacher who {read to us with the lights off|threw chalk|taught us one poem}. {I can still hear the voice.|I think of it every time I sharpen a pencil.}
<20+,young>{do you remember|remember} when {we thought eighteen was old|the whole class had the same rucksack|you had to share the computer}. {we were idiots|simpler}
<movedin>{Smelt|I smelt} {rain on hot road|somebody’s frying garlic|sea air} and for a second I was in [oldcity]. {Then the lights changed.|Stood there like a post.}
<teen>found my old {lunchbox|reading log}. {i was seven and so sure of everything|still smells of banana}
<teen>remember swapping cards at the gate. {i had a whole binder. i was RICH|nobody told us which day was the last one}
`),
  reflection: b(`
{Sometimes|Some days} {the whole day is just|it’s enough to} {getting through it|do the dishes and go to bed}. {That’s fine too.|Tomorrow then.}
<30+>{Been|I’ve been} {thinking|thinking a lot} about {my grandad|a friend I lost touch with|what I’d say to myself at twenty} {today|lately}. {Don’t know why.|Ring your people.}
{Hard|Bit of a hard} {week|day}. {Not looking for anything. Just saying it out loud.|A stranger held a door for me and I nearly cried.|Going to bed. Trying again tomorrow.}
{It’s|It’s funny,} {the small things|the little things}. {Someone saved me a seat today.|Clean sheets.|The lady at the bakery said “the usual?” and I’ve been happy all day.}
{Nobody|Nobody tells you} {how much of being {[age]|an adult} is|that growing up is mostly} {missing people|paperwork|pretending you know what the noise in the car is}.
<old>{I’m [age].|[Age] years old.} {Still learning.|I thought I’d know more by now.|What I know: call your friends, wear the good shoes, don’t save the nice soap.}
<night>{Quiet|Late} night. {Counting the good ones.|Window open. Somebody somewhere is playing a piano badly and I hope they never stop.}
<18+>{Said no|I said no} to something today {and the world didn’t end|for the first time in years}. {Interesting.|Going to try it again.}
<sunnyp>{Good|Today was a good} day. {No reason.|Just wanted to put that somewhere.}
{Deleted|I deleted} {[n]|a lot of} old {numbers|messages} today. {Kept one.|Couldn’t do the last one.}
{Forgave|I think I’ve forgiven} {someone|myself|an old boss} on the {bus|walk} home. {Just like that. They’ll never know.|Took [n] years and one good song.}
{Rang|I rang} someone I’ve been meaning to ring {for months|since the spring}. {It took one second to be normal again.|Why do I always wait.}
<18+>{Somebody|A stranger} {told me I’ve got a kind face|said “take your time, love”} {today|in the queue}. {It’s been carrying me around since.|I didn’t know I needed that until I had to look at the ceiling.}
<30+>{Threw away|I threw away} a list I made {five|ten} years ago. {I’d done two of them. Different ones turned up.|Good list. Wrong person.}
<18+>{Sat|I sat} in the {car|stairwell} for a bit before going in. {Nothing’s wrong. It was just quiet.|Then I went in.}
{I|I think I} {used to be louder|used to mind more}. {I don’t miss it.|I can’t work out when it changed.}
{Didn’t|I didn’t} get {the thing I wanted|the answer I wanted} {today|this week}. {Had soup. Felt a bit better. That’s the whole story.|The bus was on time, though.}
<18+>{Said|I said} sorry to someone today, {properly|years late}. {They’d forgotten. I hadn’t.|They said “come in, it’s cold.”}
{Watched|I watched} {two old men share a newspaper|a woman wave until the train was out of sight|a dad doing up a tiny coat}. {Went home by the long way.|That’s the bit of today I’m keeping.}
{Not every|Not all} {friendship|job|flat} has to {end with a reason|be a mistake}. {Took me till [age] to work that out.|Some just finish.}
{Bit wobbly|Feeling a bit wobbly} today. {Going to cook something slow.|Someone sent me a photo of a duck and it helped more than it should.}
<morning>{Woke up|I woke up} and {for a moment nothing was the matter|the worry wasn’t there}. {Lay very still so as not to scare it off.|I’d like to report that.}
<grump>{I’m told|People tell me} I should smile more. {I smiled at a dog. It counts.|I’ve been smiling. This is it.}
<grump>{I’m told|People tell me} I should let things go. {I let one go today. It was small, but I let it go.|I’ve got a list of the ones I’m keeping.}
<teen>everyone keeps asking what i want to be. {i said “tall”|i don’t know. can i finish my chips}
<pupil,term>sat with the new kid at lunch. {he’s funny, actually|i was the new kid once. it’s a long day}
Ate {an orange|my sandwich} on a bench and nobody needed me for {ten|twenty} minutes. {I could hear the paper bag.|I might go back tomorrow.}
I used to think everybody else had been given the instructions. {Asked around today. Nobody has.|It turns out we’ve all been copying each other.}
Someone {remembered how I take my tea|saved me the window seat}. {It’s a small thing and I’ve told four people.|I’ve known people for years who wouldn’t have.}
There’s a key on my ring and I don’t know what it opens. {I can’t throw it away. What if it’s something good.|It’s come with me everywhere and never said.}
Cried at {an advert for gravy|a brass band|a dog waiting outside a shop}. {I think it was about something else.|Felt better. Bought some bread.}
Did the thing I was scared of. {It took four minutes. I’d been dreading it for months.|Nobody noticed. I’ve had cake.}
I’ve stopped looking at the news before breakfast. {It’s all still there afterwards.|I looked at a tree instead. No updates.}
<30+>The person who taught me to {make tea|fold a shirt|tie a tie} isn’t here any more. {I did it properly today.|My hands still do it their way.}
<old>I’ve outlived {three doctors|two dentists and a bridge}. {I put it down to soup.|Eat slowly. That’s all I’ve got.}
<warm>Told a friend I’m proud of them. {We both looked at our shoes.|They said “shut up.” They meant thank you.}
<teen>had a really normal day. {it was nice|nobody asked me anything}
<teen>laughed so much today my face hurts. {can’t explain it. you had to be there|it was about a spoon}
`),
  random: b(`
{Do|Do you think} {fish|snails|pigeons} {know|ever wonder} {it’s [weekday]|they’re being watched}? {Anyway.|Goodnight.}
{There are|There are only} two kinds of people: {those who stack the cups and those who don’t|people who read the instructions, and my {uncle|flatmates over the years|entire family}}.
{I’ve|I have} decided {“{moist|squelch|bungalow|spatula}” is|“Wednesday” is} {a terrible word|the best word}. {Discuss.|No further questions.}
{Somewhere|Right now, somewhere,} {there’s a person|someone is} {wearing my lost {umbrella|scarf}|buying a trampoline with total confidence}. {Good for them.|I hope they’re happy.}
{A pigeon|A crow|A seagull} just {looked at me|walked past} like {I owed it money|it had a meeting}.
{If I ever|If I} {disappear|go missing}, {check the {hammock|garden centre|bakery}|it was the {goose|neighbour|crossword}}.
{Saw|Just saw} a man {carrying a door|walking a cat|eating soup on a bicycle}. {[city], never change.|Nobody else looked up.|He seemed to be having a better day than me.}
{Every|Why does every} {spoon|sock|pen} I own {has|have} {left me|run away}? {Is it something I said.|There’s one left. We don’t talk about it.}
{Heard|Overheard} on the [transit]: {“and THAT’S why I can’t go back to {the zoo|Belgium|that Tuesday class}.”|“no, the OTHER goat.”|“she married him for the caravan.”} {Got off before the end. Devastated.|I’ll think about it forever.}
{Today I learned|TIL} {octopuses have three hearts|bananas are berries and strawberries aren’t|a group of flamingos is a flamboyance|honey never goes off}. {I’ve told [n] people.|Nobody {here|at the bus stop} cared.}
{The word “{soon|just|quick}” has done a lot of damage.|The number [n] has been following me all day.} {That’s it, that’s the thought.|}
{Somebody|Someone} {invented|had to invent} the {doily|spork|bagpipe}. {And then showed it to someone. And that person said “yes.”|On purpose. In front of family.}
{There’s a man|There’s a woman} {on our street|at the station} who {walks backwards|is always carrying a cake|nods at buses}. {I’d follow them into battle.|One day I’ll ask. Not today.}
{There was a cloud|One cloud} {today|over [city]} shaped exactly like {a boot|a whale in a hat}. {It’s a leg now.|I looked round for someone to tell.}
<18+>{There was a cloud|One cloud} {today|over [city]} that was my old headmaster. {Exactly him. Even the eyebrows.|I stood up straight.}
{Snails can sleep for three years.|Octopuses have favourite people.|Crows hold grudges.} {I respect that.|I’ve thought about it all day.}
{If|What if} {doors are just walls that trust you|soup is a drink with luggage|a stool is a chair that’s given up}? {Goodnight.|I’ve been alone too long today.}
{The number|Bus number} {47|38|112} {has never once been on time|came three times in a row}. {It’s seen something.|You can’t tell me it’s not alive.}
{Overheard|Heard} {in the lift|by the fruit}: {“he’s not dead, he’s in Leeds.”|“don’t tell her about the swan.”|“I only married him because of the parking.”} {I pressed every button to stay longer.|I need the rest of it.}
{A seagull|A magpie|One pigeon} {has taken|just stole} {my glove|a whole croissant|somebody’s receipt}. {Good luck to him.|He’ll never be able to return it.}
I accidentally joined a tour group. {Stayed an hour. Learned about the cathedral.|I’m on the photos. The guide counted me.}
I walked into the wrong {wedding|tai chi class|birthday party}. {They were very welcoming. I’m on the photos.|Left with a slice of something. No regrets.}
My shadow looked {taller|braver} than me today. {We’ll see who’s laughing when the sun goes in.|I’ve asked it for tips.}
My reflection in the [transit] window seemed to be having a better time than me. {We nodded.|Nice coat, too.}
{Best|The best} word is {“plinth.”|“marmalade.”|“whereabouts.”} {I’m open to offers.|I won’t be moved on this.}
{Best|The best} noise is {a drawer that shuts itself|a car door in an old film|someone else doing the washing up}. {I’m open to offers.|I won’t be moved on this.}
{Found|I found} a tiny key {on the pavement|in the grass}. {Somewhere there’s a very small locked door.|I’ve tried it in everything.}
{Found|I found} a {marble|single domino|chess knight} {on the pavement|in the grass}. {I’m the custodian now.|It’s been in my pocket all day and I feel better for it.}
{Every|Why does every} {hotel|waiting room} {have|has} the same painting? {There’s a boat. There’s always a boat.|Who is painting them. Is he okay.}
{Imagine being|I’d like to be} the person who names paint colours. {“Elephant’s Regret.” That’s my first one.|“Tuesday.” “Old Tooth.” I’ve got loads.}
{Imagine being|I’d like to be} the person who {tests mattresses|decides how many crisps go in the bag}. {I’d take it so seriously.|Someone goes home and says “hard day.”}
{A horse|A swan|A man in full armour} just crossed at the lights. {Waited for the green and everything.|Nobody beeped. Nobody dared.}
{A horse|A man in full armour|Somebody on stilts} just went past the window. {I was on the phone to the bank. I said nothing.|By the time I’d got my shoes on: gone.}
{Bees|Ants|Ducks} don’t know {what day it is|they’re in [city]}. {Lucky.|I told one. No reaction.}
I’ve got a scar from a {trampoline|tin of peaches|goose} and nobody has ever asked. {The offer’s open.|It’s a great story. It’s got a goose in it either way.}
I’ve got a joke about a tortoise and nobody has ever let me finish it. {One day.|It’s slow, but that’s the point.}
{Wrong number|Somebody rang the wrong number}. {She was looking for {Terry|Consuelo}. We talked for ten minutes. I hope she finds {Terry|them}.|He sang happy birthday, the whole thing, before I could say.}
{Scientists|Somebody’s} counted {how many times a chicken blinks|the spots on a ladybird}. {For money. A job. With a desk.|I’m not jealous. I’m extremely jealous.}
{There’s one|There’s always one} {balloon|kite|carrier bag} {in the tree outside|stuck on the wires}. {Been there since [oldyear], I reckon.|It’s part of the family.}
If you fold a map wrong {you own a slightly different country|it’s legally a hat}. {I don’t make the rules.|Goodnight.}
The woman who does the station announcements must get the [transit] too. {Imagine being told to mind the doors by yourself.|I hope she nods.}
There should be a {museum of lost gloves|prize for nearly}. {I’d go twice.|I’ve got some things to send in.}
{Geese|Swans|Cows} have a leader and you can tell which one. {She looked at me and I stood aside.|I’ve never had that much authority over anything.}
Counted the stairs at the station: [n]{1|2|4}. {There was one more yesterday.|Now you know.}
<teen>what if teachers all live {together|at the school}. {who does the washing up|i’ve never seen one leave}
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
{Tag|Someone tag} {someone who does this|your {boss|sister|flatmate}}.
{I’ve been laughing at this for|Laughing at this for} {ten minutes|an hour}. {Send help.|I’m in public.}
{Found this.|Stolen from my cousin.} {Enjoy.|You’re welcome.}
{My whole|The entire} {week|personality|family} in one picture.
`),
  local: b(`
<18+>{The new {bike lane|playground|bridge|library branch} in [city] is open.|They’ve finally opened the new {bike lane|playground|bridge|library branch} in [city].} {Only [n] {months|years} late.|Went to look. It’s nice! I came ready to complain and it’s nice.}
{Heads up|Heads up [city]}: {water’s off|power’s out|road’s closed} {by the {station|market|stadium}|on our side} {till {six|tomorrow}|for “an hour,” so, all day}.
{They want to|The council wants to} {knock down|close} the {old cinema|market hall|swimming pool}. {Meeting’s on [weekday2]. Come and shout politely.|Over my dead body.|I learned to swim there.}
{Lost|Found:} {a tortoise. Yes, a tortoise.|a child’s shoe by the {fountain|bus stop}.|a very calm chicken.} {[city], do your thing.|Message me if it’s yours.}
{Whoever|To whoever} {left {flowers|cakes|a note} on {every door on our street|every step in the stairwell|the bench outside}}: {thank you.|you’ve made a lot of people’s day.|we have theories.}
{[City] at {six in the morning|this hour}|This city}. {Best seat in the world.|Smells of {bread|rain|diesel and jasmine}. Wouldn’t live anywhere else.|You drive me mad and I love you.}
<movedin>[yearsin] {years|yrs} in [city] {now|this month} and {I still say “back home” and mean [oldcity]|somebody asked ME for directions today}. {I got them right!|I sent them the wrong way. Sorry.}
<18+>{Traffic|The traffic} {on the ring road|by the bridge|in [city]} {today|this morning}. {I’ve aged.|A man got out and did stretches.|I finished an audiobook. The whole book.}
{Our street|The street} {had a power cut|got together} {last night|on {Saturday|Sunday}}. {Everyone came outside. First time I’ve met half of them.|Candles, chairs, someone’s guitar. Do it again.}
{There’s a|We’ve got a} new {bakery|barber|bench|mural} {by the {station|bridge|school}|on the corner}. {Everyone’s being very cool about it and going twice a day.|It’s got a queue. We’re a queue street now.}
{The clock|The town clock} in [city] has stopped. {Nobody knows whose job it is.|It’s ten past four. It’s been ten past four since [weekday2].}
{The clock|The town clock} in [city] is four minutes fast. {I’ve been early for everything since [season].|We’ve all just agreed to live like that.}
{Someone’s|Somebody’s} {yarn-bombed the bollards|painted the {phone box|bus shelter} yellow|put a tiny door on the oak tree}. {Leave it alone, council.|My whole mood is different.}
{Found|FOUND}: one {red glove|hearing aid|set of teeth} {near the {park|bus station}|outside the chemist}, [city]. {It’s safe. It’s on my radiator.|Describe it and it’s yours.}
{Found|FOUND}: toy elephant, much loved, {near the {park|bus station}|outside the chemist}, [city]. {He’s safe. He’s on my radiator.|I’ve sat him where someone will see him.}
The [transit] drivers in [city] {deserve a parade|are something else}. {Mine waited while I found my other shoe.|He got out and walked a lady across the road.}
{Fireworks|A brass band|Shouting, the happy kind} {near the {river|square}|two streets over}. {What are we celebrating? I’ll join in.|Nobody seems to know. Everybody’s out.}
{They’ve|The council’s} {cut down the big tree|painted new lines} {by the {school|crossing}|on our road}. {Nobody asked us. Half the street’s out looking at it.|It’ll take some getting used to.}
{They’ve|The council’s} put up a sign {by the {school|crossing}|on our road}. {It says “temporary.” We’ve heard that before.|It’s a sign about the other sign.}
{Market day|It’s market day} in [city]. {I went for eggs. I’ve got eggs, a hat and an opinion about eels.|The cheese man remembered me. I felt famous.}
{Bus stop|The bus stop} regulars: we’ve started saving each other seats. {We still don’t know each other’s names.|The man with the paper does the crossword out loud for everyone.}
<18+>Someone at the bus stop brought cake for the lady with the blue bag. {It was her last day.|Four years we’ve all stood there. I had something in my eye.}
{Who’s|Does anyone know who’s} feeding the {foxes|pigeons} by the {church|car park}? {I just want to say hello.|They’ve started queueing.}
{Who’s|Does anyone know who’s} playing the trumpet by the river at dusk? {Don’t stop. I just want to say hello.|Third night running. I’ve opened the window specially.}
{Lift’s|The escalator at the station’s} been {out of order|“back soon”} since [season]. {It’s a landmark. Tourists take photos.|There’s a plant growing out of it.}
{Somebody|Someone} {returned my wallet|handed in my bag} {at the {station|market}|today}. {Everything in it, plus a note that said “nice dog.”|[city], I take back what I said about you on {Monday|Friday}.}
<18+>{New people|A new family} moved in {across the way|at number 30}. {They’ve got a piano. We’ve all come out to “help.”|I took round a cake. They took round a bigger cake.}
{River’s|The river’s} very high. {Everyone’s on the bridge, pointing, as if it’ll do something.|The ducks are on the road and they’ve got right of way.}
{River’s|The river’s} the lowest I’ve seen it. {You can see the old steps.|There are three bicycles and a till down there.}
{Planning notice|There’s a planning notice} on the {old bakery|pub|empty lot}. {“Mixed use.” What does that mean. Mixed what.|Please be a {cinema|library|swimming pool}. Please don’t be flats.}
<weekend>{Football on the common,|Somebody’s wedding at the hall,} {ice cream van|dogs everywhere}. {[city] at its best.|I could stay out here all day.}
<snow>[city] in the snow. {Two trays and a road sign have gone past my window. As sledges.|The buses have given up and everybody’s friends.}
<sunny>{Whole of [city]|All of [city]} is {in the park|on the steps by the river}. {One tree. Four hundred of us. One tree’s worth of shade.|Someone’s brought a parrot.}
Somebody’s been leaving {tomatoes|books|jars of jam} on the wall by the {school|bus stop} with a sign: “take one.” {I took one. I left a lemon.|It’s the best shop in [city].}
The baker on our street retires on [weekday2]. {The card’s gone round twice and they’ve had to add a page.|Nobody knows what to do with their mornings.}
They’re filming something by the {river|station} in [city]. {So far it’s one man walking through a door.|I’ve walked past four times. Casually.}
The statue in the square’s got a woolly hat on. {It suits him.|The council took it off. It’s back.}
The street’s group chat has gone off about {a noise|one cone|a cat in a tree}. {I went out and had a look. It’s fine.|Somebody’s “just going to say one thing.”}
New crossing by the {market|school}. {It takes so long you make friends.|We all pressed the button. It’s the most together we’ve ever been.}
Choir practice with the hall doors open. {People have stopped with their shopping.|They keep getting to the same bit. We’re all willing them on.}
<18+>The corner shop shut for a week. {We were lost. People just stood there.|There was a cheer when the shutter went up.}
<teen>there’s nothing to do in [city]. {we did it for four hours. it was great|so we walked round it twice}
`),
  project: b(`
{Still|Update: still} [projecting]. {Day [n].|It’s going. Slowly. But it’s going.|Don’t ask.|I’ve told too many people to stop now.}
<early>{Started|I’ve started} [projecting]. {Telling you all so I can’t back out.|How hard can it be.|I’ve bought the equipment, so that’s half of it.}
<early>{So|Okay so} I’m [projecting] {now|, apparently}. {Wish me luck.|[Spouse2] has asked for a timeline. There’s no timeline.}
<middle>{Halfway through|About halfway through} [projecting]. {This is the bit in the film with the sad music.|I have regrets and blisters.|Past the point where quitting is easier.}
<middle>{Bad day|Bit of a setback}. Still [projecting], technically. {Tomorrow.|Sat on the floor for a while. Got up again.}
<late>{Nearly there|So close} with [projecting]. {I can taste it.|Nobody touch anything.|Then I’m never doing this again. (I will.)}
<late>{Two weeks|A few days} {left|to go} of [projecting]. {Didn’t think I’d get this far, honestly.|Can’t sleep. Good can’t-sleep.}
{Week|Day} [n] of [projecting]. {I’ve got a spreadsheet and no evidence.|Two steps forward, one trip to the shop.}
{Someone asked|Everyone keeps asking} how it’s going with [projecting]. {I showed them a photo from a good angle.|“Yeah, good” I said, in a voice.}
{Dreamed|I dreamed} about [projecting]. {In the dream it was going well.|Even asleep I’d lost the instructions.}
{Did|I did} {twenty minutes|an hour} on it {today|before breakfast}. {[Projecting], I mean. Twenty minutes counts.|It’s small. It’s something. It’s more than yesterday.}
{Watched|I’ve watched} [n] videos about [projecting]. {They all start with “it’s really easy.”|I’m an expert. I’ve done none of it.}
{Told myself|I told myself} a day off from [projecting] {wouldn’t hurt|was allowed}. {That was nine days ago.|I missed it, which was annoying.}
{Money spent on|Cost of} [projecting] so far: {don’t.|we’ve agreed not to say it out loud.} {I’ve hidden the receipt from myself.|Could’ve paid someone. Would’ve been no fun.}
{A stranger|The man in the shop} gave me a tip about [projecting]. {It worked. I went back to tell him.|I nodded as if I knew what he meant.}
<early>{Told|I’ve told} {the neighbours|my whole family} I’m [projecting]. {There was a silence.|Now I have to.}
<early>First {week|go} of [projecting]. {I’m terrible. I’m going again tomorrow.|I had no idea there were so many kinds of {tape|shoes|glue}.}
<middle>{Hit|I’ve hit} the boring bit of [projecting]. {Nobody makes a video about the boring bit.|Same thing again tomorrow. And the day after.}
<middle>{Something clicked|It clicked} {today|this week}. Still [projecting], but {now I sort of get it|with my shoulders down}.
<late>{People have started|Everyone’s started} saying “you’re nearly done” about [projecting]. {Shh.|I’ve started doing it slower. I think I’ll miss it.}
<late>The last bit of [projecting] is {the same size as all the rest put together|always the worst bit}. {One more push.|I can see it from here. It’s just very far away.}
Found the photo from before I started [projecting]. {Look at that face. No idea.|You’d have to squint to see the difference.}
Tried to explain to a stranger why I’m [projecting]. {I don’t think either of us knows now.|She said “good for you” and moved her bag.}
I’ve given up [projecting]. {Twice. Before ten o’clock.|That was yesterday. Today I’m back at it.}
[Projecting] is mostly {sighing|starting again}. {The rest is tea.|I’m getting very good at it.}
Somebody online made [projecting] look easy in forty seconds. {I’m on week [n].|They cut out the crying.}
<early>Day two of [projecting]. {Day one went so well I told people.|I’ve already got a favourite part. It’s the end of the day.}
<middle>I can’t remember why I started [projecting]. {Can’t stop either.|I wrote the reason down. I’ve lost the bit of paper.}
<late>Caught myself giving advice about [projecting]. {Somebody ASKED me.|I pointed and everything.}
<on-marathon/tenk>Long run today. {A small boy shouted “you’re slow” and kept up, walking.|I’ve got a favourite bench now, and a least favourite hill.}
<on-marathon>{[N2] toenails left.|Ate a whole loaf and went back for the jam.} {Nobody tells you that about marathons.|The plan calls this an “easy week.”}
<on-kitchen>No kitchen this week. {Washing up in the bath.|Dinner’s whatever a kettle can do.}
<on-kitchen>Took one cupboard off the wall. {There’s a window behind it.|There’s an older kitchen behind it.}
<on-fence>The new bit of fence is straight. {It’s the only straight thing out there and it looks rude.|Next door came to look. We leaned on it. It held.}
<on-guitar>I know three chords now. {Everything’s the same song.|Changing between them takes about a week.}
<on-guitar>My fingertips have gone hard. {I’ve shown everybody. Nobody’s as pleased as I am.|Next door asked if I know how the song ends.}
<on-novel>Wrote [n]00 words. {Took most of them out.|The detective’s still in the lift. I can’t get him out.}
<on-novel>Somebody asked if they’re in my book. {They are now.|They’re the lighthouse.}
<on-garden>Something’s come up. {It’s either a carrot or a weed and I love it.|One leaf. I’ve been out to see it four times.}
<on-garden>The snails have had the {lettuce|beans}. {The lot. They left the label.|I went out with a torch and we looked at each other.}
<on-language>Ordered a coffee in my new language. {Got soup. Ate the soup.|She answered in mine. We both smiled and I went outside for a minute.}
<on-language>I can now say {“the horse is in the library”|“my uncle’s shoes are wet”}. {I’m waiting for my moment.|It’s come up less than you’d think.}
<on-licence>Found third gear. {We’re all a bit shaken.|The instructor has a pedal of his own and he’s not shy about it.}
<on-licence>Stalled at the lights {three|four} times. {The man behind got out and gave me a mint.|Somebody clapped when I got going.}
<on-bike>The old bike’s in {forty|a hundred} pieces on a sheet. {I took photos as I went. They’re all of my thumb.|There’s one bit nobody can name.}
<on-quilt>Unpicked a whole row of the quilt. {One square was upside down. Only I’d have known.|I sewed it to my own sleeve last week, so this is progress.}
<on-shed>The shed has a door. {No walls yet. I use the door anyway.|It opens the wrong way and I’m calling that a feature.}
<on-books>Book [n] of fifty. {I’ve started picking thin ones.|I read on the stairs, in queues, in the bath. My neck’s gone.}
<on-attic>Went up to the attic to clear one box. {Read old letters for three hours. Cleared nothing.|Found another box. It had boxes in it.}
<on-swim>Did a whole length without stopping. {The lifeguard did a small thumbs up. I saw it.|It wasn’t pretty and there was a noise, but I got there.}
<on-bread>The starter’s {doubled|escaped}. {It’s down the side of the fridge and still going.|I’ve named it, and that was a mistake. I can’t throw any away.}
<on-bread>Loaf number [n]. {You could prop a door with it.|There’s a hole in it the size of a fist and I’ve never been prouder.}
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
}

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
{I’m a|I’m officially a} grandparent{.|!!} {[who] arrived this week.|Welcome, little [who].} {I’ve already bought three hats.|I held [whohim] for two hours. They had to ask for [whohim] back.}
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
}

/** Posts about the milestones of close relatives. */
export const KIN_NEWS: Record<string, { text: string }> = {
  graduated: b(`
<18+>{So proud of|Look at} my [rel] [who]! {Graduated today.|All done with school.} {I’m the one crying in the back row.|Where did my little one go.|I’ve told the postman.}
<18+>[who] {graduated|finished}! {First thing I thought of was {the lunchbox with the dinosaur on it|how [whohe] used to hide under the table}.|I’m allowed to shout about it. I’m family.}
<teen>my [rel] [who] {graduated|finished}! {i clapped so hard i dropped the phone|mum’s crying. dad’s “got something in his eye”}
`),
  married: b(`
<18+>{My [rel] [who] got married!|[who] is MARRIED.} {I danced. There’s footage.|I made a speech and forgot half of it.|What a day. What a party.}
{Beautiful wedding|What a wedding} for my [rel] [who]. {Not a dry eye. Not a dry anything, it poured.|My feet are ruined.}
`),
  engaged: b(`
<18+>{My [rel] [who] is getting married!!|[who]’s engaged!!!} {I found out by phone and screamed in a supermarket.|I’ve already picked the hat.}
<teen>my [rel] [who] is getting MARRIED. {do i have to wear proper shoes|i knew before mum did}
`),
  child: b(`
<18+>{My [rel] [who] has had a baby!|[who] is a parent!} {My baby [rel]. With a baby.|I’ve been staring at one photo all day.}
<teen>my [rel] [who] had a baby!! {i held it for four minutes. nobody breathed|i’m related to someone with no teeth}
`),
  job: b(`
<18+>{Proud of my [rel] [who] today.|My [rel] [who] got the job!} {New job, new shoes, same face when nervous.|Drinks on [whohim] from now on.}
<teen>my [rel] [who] got the job! {[whohe] owes me a pizza now|we’re getting takeaway}
`),
}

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
{Happy [whoage]-ish to|Happy birthday to} [who], my [rel]. {Thanks for putting up with me.|I hid your present in the usual place.}
`),
  child: b(`
{[whoage] years ago today|[whoage] years ago} [who] arrived {in a snowstorm|two weeks early|and changed everything}. {Happy birthday, my love.|I still remember the weight of [whohim].|Best thing I ever did.}
{Happy birthday|Happy [whoage]} to my [rel] [who]. {You’ll always be small to me.|I’ll stop crying in a minute.|So proud of who you are.}
`),
}

/** Holiday posts by holiday id, with a general fallback. */
export const HOLIDAY: Record<string, { text: string }> = {
  any: b(`
Happy [holiday] {everyone|to all who celebrate|from our house to yours}! {Eat too much.|Call your family.|}
[holiday] at {ours|mum’s|the in-laws’}. {[n] people, [n2] chairs.|I’ve eaten things I can’t name.|Someone’s already asleep on the sofa.}
{Quiet|A quiet} [holiday] this year. {Kind of love it.|Missing a few faces at the table.}
{The house smells|Kitchen smells} {incredible|like when I was small}. Happy [holiday].
{Everyone’s|The whole family’s} here for [holiday]. {There’s a queue for the bathroom and a queue for the oven.|Someone’s on the airbed. Someone’s under the airbed.}
{Ate|I’ve eaten} {too much|everything}. Happy [holiday] {to my one remaining trouser button|from the sofa}.
<18+>{Rang round|I rang round} everyone for [holiday]. {Heard the same news six times, slightly different.|Forgot one. He’s already messaged.}
{The good plates are out.|The good tablecloth is out.} {It must be [holiday].|Nobody’s relaxed.}
{Street’s quiet.|The whole street’s quiet.} {Just cooking smells and other people’s laughing.|Everybody’s in at somebody’s.} Happy [holiday].
{Working|I’m working} [holiday] this year. {Someone brought us a plate. Two plates.|To everybody else who is: I see you.}
[holiday] {outfit|clothes}: {fits if I don’t sit down|a bit itchy, very worth it}.
`),
  newyear: b(`
<18+>Happy New Year! {Resolution: fewer resolutions.|Going to be the year I finally fix the [homething].|I made it to 12:04.|Be good to each other.}
{[year].|So this is [year].} {Feels the same. Bit colder.|I’ve already written the wrong date twice.|Let’s go gently.}
<18+>{First walk|First coffee|First sunrise} of the year. {Whole world’s asleep.|Good start.}
<18+>{No headache|A small headache} and {a full heart|a fridge full of leftovers}. Happy New Year.
<18+>{First post|First mistake} of the year. {Here it is.|Rang my mum’s old number. Off we go.}
{Gym’s|The park’s} {full|packed}. {See you all in {February|three weeks}.|Everybody’s in brand new shoes.}
{Slept through|I slept through} midnight. {It came anyway.|Woke up at 12:20 to a text from everyone I’ve ever met.}
{New diary.|New calendar’s up.} {It’s so clean. I’m scared to write in it.|I’ve copied over the birthdays. That’s my favourite bit.}
{Cleaning up|Sweeping up} {glitter|streamers}. {I’ll be finding this in June.|Whose shoe is this?} Happy New Year.
{Somebody on our street|A neighbour} let off one last firework at {nine this morning|noon}. {Respect, honestly.|Happy New Year to him in particular.}
`),
  nye: b(`
{Last one|Last post} of the year. {Thank you for the jokes.|What a year. What a ridiculous year.|See you on the other side.}
{Out tonight|Staying in tonight}? {I’ll be in bed by ten and I’m thrilled.|I own one sparkly thing and it’s time.}
{This year:|My year:} {[n] books, [n2] headaches, one good haircut.|I laughed more than I cried. Just about.}
{Looking back through|Scrolled through} this year’s photos. {Mostly soup and the backs of people’s heads.|I’d forgotten half of it. The good half.}
{Fireworks|Somebody’s fireworks} have started already. {It’s not even nearly time.|One of them went sideways.}
{My plan|The plan} for tonight: {soup, blanket, asleep before the noise.|a party where I know one person and she’s always late.}
{One thing|If I learned one thing} this year: {check the pockets.|always say yes to the second bowl.} {See you all next year.|}
<18+>{Making a list|I’m making a list} for next year. {It’s last year’s list.|“Fix gate.” It’s been “fix gate” since [oldyear].}
`),
  christmas: b(`
<pet>Merry Christmas! [Pet] {ate a bauble. Everyone’s fine.|is wearing the bow off somebody’s present.}
Merry Christmas! {Burnt the potatoes, nobody died.|Paper everywhere. I found Dad in it.}
<18+>{Merry Christmas|Merry Christmas from us}. {[n] people, one oven.|Same jumper since {2009|2012}.|Nan won at cards. Nan cheats.}
<smallkids>{5am.|4:50am.} {“HE’S BEEN.”|[Kid] is awake so we’re all awake.} {Merry Christmas from the floor.|Best day of the year.}
<hot>Christmas {on the beach|in the shade}. {[temp] degrees and Dad’s still wearing the hat.|Prawns, sunburn, cricket in the yard.}
{Four|Six|Nine} batteries, wrong size. {Every year.|Merry Christmas to the one shop that’s open.}
<18+>{Got|I got} {socks|a candle|a book about soup}. {I’m at the age where that’s perfect.|I gave the same person the same thing. We just looked at each other.}
{Uncle|Our uncle} {Pete|Tomas|Joe} is carving. {It’s been forty minutes. We’re all very hungry and very polite.|He’s wearing a head torch.}
{Everyone’s|The whole house is} asleep in front of a film. {Paper hats still on.|I’ve got the last of the good chocolates and total power.}
{Somebody|Someone} started a {jigsaw|board game} at {two|three}. {Nobody’s spoken since.|There’s a piece missing. There have been accusations.}
{Sprouts:|The sprouts:} {forty made, three eaten.|a bowl of them, untouched, as is tradition.} Merry Christmas.
Video call with {the cousins|my aunt}. {Fourteen people, all ears and ceilings.|Everybody waved for nine minutes.} {Merry Christmas.|}
<parentAlive>[Parent] {saved the wrapping paper|kept the ribbon}. {It’s been round four Christmases, that paper.|There’s a drawer of it. It’s a museum.}
<partner>[Spouse] {guessed|already knew} what it was. {It was a bicycle. There’s only so much paper can do.|I’d hidden it “very well,” apparently.}
<kids>[Kid] {has opened|opened} everything and is {playing with the box|asleep in a pile of it}. {Merry Christmas.|We could have just got the box.}
`),
  xmaseve: b(`
{Wrapping|Still wrapping}. {I’ve run out of tape and I’m using plasters.|I’ve wrapped my own scissors into something.}
Christmas Eve. {Everything’s peeled.|The good glasses are out.|Last bus home was all carrier bags and tired smiling faces.}
{Last|One last} trip to the shop. {There’s one {parsnip|lemon} left and three of us looking at it.|A man was buying forty candles and a hoover. I hope he’s alright.}
{Everything’s wrapped|All wrapped} {except the thing shaped like a {guitar|scooter}|and nothing’s labelled}. {It’ll be a surprise for all of us.|I’ve done what I can.}
{Carols|Someone’s singing carols} {on the square|down the road}. {I came out in my slippers for it.|They know the first verse of everything.}
<smallkids>[Kid] has left out {a mince pie, a carrot and a list of questions|milk, and a note that says “no offence”}. {I’ve got to do the handwriting.|I’m eating a carrot in the dark.}
{The tree’s|Our tree is} {leaning|only decorated up to where a small person can’t reach}. {Perfect. Nobody touch it.|So are we all.}
`),
  halloween: b(`
{[n] trick-or-treaters|Ran out of sweets by seven} {so far|tonight}. {Best costume: a boy dressed as a tax return.|A tiny ghost said thank you and then walked into a hedge.|One was at least forty.}
{Carved|I carved} a pumpkin. {It looks like my uncle.|Ten fingers still attached.}
{Our street|The whole street} went all out {this year|tonight}. {Number 9 has a skeleton in a deckchair. It’s been there since August, mind.|There’s a witch on every wall.}
{Costume:|My costume this year:} {“tired.”|a sheet. A classic. I walked into a door.} {Won second prize.|Nobody got it.}
<kids>[Kid] is going as {a washing machine|a haunted potato|the moon}. {I’ve been cutting cardboard since six.|I’ve never been so proud.}
`),
  valentine: b(`
<partner>{[Spouse]:|To [spouse]:} {still you.|thanks for the {flowers|bread|good parking spot}.|you warm the car up before I get in. That’s love.}
<18+,single>{Table for one,|Date night with} {two desserts|a pizza and a blanket}. {Best Valentine’s in years.|I’m a great listener.}
<18+>{Bought|I bought} myself flowers. {We’re very happy together.|}
<partner>[Spouse] and I agreed no presents. {One of us was lying.|There’s a present on the table. I’m going out for petrol station flowers.}
The {florist|flower stall} has a queue round the corner. {Forty nervous men and one very calm grandmother.|I’m only trying to get to the bus.}
<old>First Valentine’s card I ever got was from {somebody called “guess who.”|a boy with a bicycle.} {I never did guess.|I’ve still got it somewhere.}
<teen>got a card. {no name. mum’s handwriting|it was from my nan}
`),
  mothersday: b(`
<18+,parentAlive>{Happy Mother’s Day|Happy Mother’s Day to the woman in charge}. {Sorry about the {carpet|haircut|nineties}.|She says she doesn’t want anything. It’s a trap.}
{Thinking of|Thinking about} everyone whose mum isn’t {here|a phone call away} today.
<kids>{Breakfast in bed:|They made me breakfast:} {cereal, cold tea, a drawing of a horse.|toast with a bite missing. “Quality control.”} {Perfect.|Wouldn’t swap it.}
<18+,parentAlive>{Rang mum.|Called mum.} {She told me about her knee, the neighbours and a programme about otters.|“You didn’t have to.” I did have to.} Happy Mother’s Day.
{To every|Happy day to every} {aunt|gran|neighbour|teacher} who {did some of the mothering|fed us when it wasn’t her job}. {We noticed.|I remember the sandwiches.}
<teen>made mum breakfast. {she’s eating it very bravely|there’s a bit of shell. she said “crunchy”}
`),
  eid: b(`
Eid Mubarak {everyone|to all of you|from our family}! {New clothes, full plates, kids counting their money.|I’ve had breakfast [n] times at [n2] houses.}
{Eid Mubarak.|Eid Mubarak!} {Mum was up at four cooking. We’re not worthy.|Everyone together this year, alhamdulillah.}
{Third|Fourth} house today. {“Just a small plate.” There is no small plate.|I can’t do up my belt and there are two more to go.} Eid Mubarak.
{New shoes,|New clothes,} {blisters|already a stain}, {pockets full of sweets|everyone in the photo blinking}. Eid Mubarak!
Eid prayers {this morning|at first light}, then {the longest breakfast of the year|a nap so good I forgot what day it was}. {Eid Mubarak.|}
The little ones are {comparing envelopes|running a bank}. {There’s a loan system already.|I owe one of them money.} Eid Mubarak.
`),
  ramadan: b(`
Ramadan Mubarak. {First day. Strong start. Ask me at five.|May it be an easy and peaceful one.|Whole street’s quiet till sunset, then the smells start.}
{Ten|Twenty|Forty} minutes to go. {Everyone’s in the kitchen pretending they’re not in the kitchen.|I’ve been arranging dates on a plate.}
{Woke up|I woke up} for suhoor {and put salt in my tea|with four minutes to spare}. {Drank it. No time.|Never eaten an egg so fast.} Ramadan Mubarak.
{Neighbour|Next door} {sent round|brought} soup for iftar. {I’m sending the bowl back full. That’s how it works.|We’ve been passing the same bowl for years.}
{Evenings like this.|These evenings.} {The whole street out after, nobody in a hurry.|Windows open, plates clinking, somebody’s radio.} Ramadan Mubarak.
`),
  diwali: b(`
Happy Diwali! {Every window on our street is lit.|I’ve eaten my own weight in sweets.|We’re all up on the roof.}
<pet>Happy Diwali! [Pet] is under the bed, the rest of us are on the roof.
<18+>{Lights are up,|Rangoli’s done,} {knees are gone|fingers are pink for a week}. Happy Diwali {all|from us}.
{Forty|Sixty} little lamps on the steps. {One breath of wind. Start again.|I sat and just looked at them.} Happy Diwali!
{Box of sweets|Sweets} from {next door|the family upstairs}. {We sent one back. They sent one back. It’s a war now.|The box is empty. I don’t know anything about it.} Happy Diwali.
{Cards after dinner.|We played cards till late.} {My aunt has taken everyone’s money again.|I’m down eleven coins and a promise to wash up.} Happy Diwali!
`),
  holi: b(`
Happy Holi! {I’m green. Possibly forever.|Found colour in my ears. BOTH ears.|White shirt retired with honours.}
{Nobody|No one} on our street is the colour they started. {Happy Holi!|The postman’s purple. He took it so well.}
{Ambushed|I was ambushed} {from a balcony|by a grandmother with a water pistol}. {Didn’t stand a chance.|She’d been waiting since breakfast.} Happy Holi!
{Third|Second} shower. {Still pink behind the ears.|The bath’s a sunset.} {Worth it.|Happy Holi.}
`),
  lunar: b(`
Happy New Year! {[n] red envelopes, [n2] dumplings, zero regrets.|Three days of eating. I’m in training.|The trains were packed and nobody minded.}
<18+>{Home for the new year.|Everyone’s home.} {Same table, bigger family.|Auntie has asked about my job, my hair and my plans. Record time.}
{Folding dumplings|We’ve been folding dumplings} since {noon|breakfast}. {Mine look like they’ve been in a fight.|Gran does three to my one, and hers stand up.} Happy New Year!
{Swept|We swept} the whole house yesterday. {Nobody’s allowed to touch a broom today. Best rule there is.|Found last year’s lucky coin under the sofa.} Happy New Year!
{Firecrackers|Someone’s firecrackers} at {six in the morning|breakfast}. {I was awake anyway. Now everybody is.|My tea jumped.} {Happy New Year!|}
`),
  thanksgiving: b(`
Happy Thanksgiving! {The turkey was dry and the arguments weren’t.|Grateful for elastic waistbands.|[n] pies. We’re six people.}
Thankful for {this lot|loud tables|the people who do the dishes}. {That’s all.|}
{Somebody|One of my uncles} put {marshmallows|raisins} on it. {There’s been a split in the family.|We’re all being very brave.} Happy Thanksgiving.
{Second plate.|This is my third plate.} {The belt’s off. We’re all friends here.|I’m not hungry. That stopped mattering an hour ago.} Happy Thanksgiving!
{We went round the table|Everyone had to say} what we’re thankful for. {My cousin said “gravy” and meant it.|I was fine till my uncle spoke. My uncle never speaks.}
`),
  songkran: b(`
{Soaked.|Completely soaked.} Happy Songkran! {A grandmother got me with a bucket. She was waiting.|My phone’s in a bag of rice.}
{Took|I took} one step outside. {ONE.|A pickup full of children was waiting.} Happy Songkran!
{Poured water|We poured water} over {gran’s|my aunt’s} hands {this morning|today}. {Then she threw the rest at me.|She blessed us all and then she reached for the hose.} Happy Songkran.
{My shoes|My wallet} won’t be dry till {May|Friday}. {Totally worth it.|The money’s pegged on the line.} Happy Songkran!
`),
  nowruz: b(`
Nowruz mobarak! {House cleaned, table set, goldfish looks nervous.|New year, first flowers, same loud family.}
{Table’s set.|The haft-sin’s ready.} {One apple’s missing already. Nobody saw anything.|I grew the sprouts too early. They’re a lawn.} Nowruz mobarak!
{Visiting|We’re visiting} everybody in order of age. {I’m near the bottom, so I’ve eaten at nine houses.|It’s mostly nuts and being asked when I’ll come for longer.} Nowruz mobarak.
{Whole city’s|Everyone’s} out with a picnic. {There isn’t a blade of grass left to sit on.|We ended up sharing a blanket with strangers. Lovely people. Great rice.} Nowruz mobarak!
`),
  neighborday: b(`
Happy Neighbour Day! {I took a cake next door and came home with a ladder and a cat.|Table down the middle of the street. {Forty|Sixty} chairs, none matching.}
{Neighbour Day:|It’s Neighbour Day:} go and {knock on a door|learn one name}. {I’ll start.|Mine’s called {Ivan|Rosa|Mr Okoro} and he plays the trombone.}
<18+>{Met|I met} the man from the {top floor|end house} today. {Eleven years I’ve been calling him Steve.|He’s been watering my plants when I’m away. I thought it was the rain.} Happy Neighbour Day!
{Soup swap|Cake swap} on the stairs. {I gave lentil and got something purple. It’s delicious.|Nobody took mine. Then one lady took all of it.} {Happy Neighbour Day.|}
{Somebody|One of the neighbours} dragged a piano into the {courtyard|street}. {It’s missing four notes and nobody cares.|I don’t know who. I love them.} Happy Neighbour Day!
`),
}

/** Posts about shared fictional events, by event kind. */
export const EVENT: Record<string, { text: string }> = {
  show: b(`
{Three|Two|Four} episodes of “[title]” last night {and I regret nothing|and I regret everything}. {It’s Tuesday.|}
{My theory|Theory}: [detail] in “[title]” {is a clue|means nothing and they’re messing with us|was a mistake they kept in}.
“[title]” {has ruined|is ruining} my sleep, my diet and my {posture|ability to look at [detail] normally}.
<partner>{[Spouse] watched ahead.|[Spouse] watched “[title]” without me.} {There will be consequences.|I found out from the “continue watching.”}
{I started|Started} “[title]” to have something on while I cook. {Dinner burned.|We ate cereal.}
Whoever wrote [detail] in “[title]”: {who hurt you?|come to my house, I’ll make you soup.|thank you and how dare you.}
{Rewatching|I’m rewatching} “[title]” from the start {because of [detail]|so I can spot everything}. {It was there the WHOLE time.|You can see it coming now.}
<grandkids>[Grandkid] told me to watch “[title].” {I’ve finished it. [Grandkid] hasn’t.|We ring each other after every episode.}
<old>{Everybody|The girl at the chemist} told me to watch “[title].” {I’ve finished it. They haven’t.|I don’t know who anyone is but I like the coats.}
<!old>Work was just {four hours|a whole day} of people pretending they hadn’t seen “[title].”
{Nobody spoil|No spoilers for} “[title].” {I’m two episodes behind and trusting no one.|I MEAN IT.}
“[title]”: {I knew it was [detail].|can we talk about [detail]?|[detail]. I’m on the floor.} {I KNEW it.|No sleep tonight.|}
{Everyone’s|Is everyone} watching “[title]”{ and I don’t get it|?}. {It’s three hours of people looking out of windows.|Fine. I’ll start it tonight.}
{Stayed up till|It’s} {two|three} {finishing|because of} “[title].” {Worth it.|Work’s going to be fun.}
<grump>“[title]” was better {when it was a book|last season}. {It was never a book. I just feel it.|I said what I said.}
<pupil,term>nobody at school will talk about anything but “[title].” {i’m three behind and i’ve got my fingers in my ears|the teacher’s seen it too. you can tell}
`),
  film: b(`
{Took|I took} my mum to “[title].” {She talked through all of it. Perfect night.|She cried at [detail] and denies it.}
{Went into|I went into} “[title]” knowing nothing. {Do that.|Best way.}
{Everybody|Everyone} clapped at the end of “[title].” {For a FILM.|I clapped. I don’t know why. Who were we clapping for?}
{Still|I’m still} thinking about [detail] {in|from} “[title]” {in the shower|in the queue|on the [transit]}.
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
<old>{Someone young|The barber} played me “[title].” {It’s all right, you know.|I said it sounds like something from 1983. That did not go down well.}
<18+>{The new|This new} [name] album{!| though.} {[detail]. On repeat. All day.|I had to pull over.|I’m not crying, it’s [detail].}
“[title]” {is|might be} the best thing [name] {’s ever done|has done}. {Don’t argue with me today.|[detail]. That’s all.}
{Is it just me|Unpopular opinion} {or is|:} “[title]” {a bit boring?|is background music for a dentist.}
`),
  celebrity: b(`
{My whole|The whole} office stopped working because [name] [what]. {Productivity: zero.|}
[name] [what] and {my phone hasn’t stopped|the group chat has [n]0 new messages}.
<18+>{Woke up to|I woke up to} the news that [name] [what]. {I need a coffee before I can have an opinion.|Go on then.}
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
<grandkids>[Grandkid] showed me [meme]. {I laughed. I don’t know what at.|I had to sit down.}
<old>{I’ve been shown|Someone showed me} [meme]. {I laughed. I don’t know what at.|I had to sit down.}
{Can’t sleep.|I can’t sleep.} {Keep thinking about|It’s} [meme].
{I can’t stop thinking about|Still laughing at} [meme].
{Showed|I showed} my {cousin|uncle|neighbour} [meme]. {[n] minutes of explaining. Not a flicker.|Biggest mistake of my life. It’s in the group chat now.|“Is that a real one?”}
{Okay|Okay,} [meme] {got me|is the only good thing on here}. {Weeping.|I’m [age], this shouldn’t be this funny.|I had to leave the room.|Send help.|My stomach hurts.}
{Day [n] of|We’re on day [n] of} [meme]. {Still funny.|Make it stop.|}
<grump>{Can someone explain|I don’t understand} [meme]. {Actually don’t.|Is this what we do now.}
<pupil,term>someone shouted [meme] in assembly. {the head laughed. it’s over now|whole row had to leave}
`),
  gadget: b(`
{Queue|There’s a queue} outside the shop for the [title]. {It’s raining. They look so happy.|One of them had a tent.}
{Held|I held} the [title] in the shop today. {Put it down slowly. Walked out. Proud of me.|[detail] is real. Everybody’s right about [detail].}
{Got|I got} the [title]. {[detail]: fine. Me: poorer.|I use it to check the weather.}
<40+,grump>In my day a phone {was attached to the wall|fell down the stairs and kept working}. {Nobody asked about [detail].|}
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
{Woke everyone|Woke the whole house} up to see [title]. {They were furious and then very quiet.|It won’t be back for {900|4,000} years. School can wait.}
`),
  cup: b(`
{Extra time|Extra time.} {took|Took} ten years off my life. {[score]!!|[a]!!!}
{The baby|The dog|My mother} slept through [cup]. {Through THAT.|[score] and not a blink.}
{I promised|Promised} to shave my head if [a] won [cup]. {So.|Appointment is at ten.}
{[b] fans|If you support [b]}, come here. {Hug.|There’s soup.}
{Did anyone|Did you} see the {save|header|winner} in [cup]? {I’ve watched it [n] times.|People will be talking about that one in fifty years.}
{Work tomorrow is|Tomorrow’s} cancelled. {[a] said so.|[score]. Nobody’s going in.}
[score]. {[score]!!!!|I’ve lost my voice.|I can’t speak.|My heart.} {What a match.|What a final.|}
{[a]!!! CHAMPIONS!!!|[a]. I can’t believe it.} {My neighbour is on his roof.|Grown men crying on the [transit].|}
{Gutted for [b].|Oh, [b].} {Penalty all day long.|Next time. There’s always a next time. (There’s never a next time.)}
{I don’t even like football|I don’t watch football} and I {screamed|cried|broke a lamp} at {[cup]|that final}.
{The whole|Our whole} street {went up|roared} when that {last goal|winner} went in. {You could hear it from here to the river.|}
`),
  odd: b(`
{Update on|Any update on} [short]? {I’ve been refreshing all morning.|I need to know.}
{My uncle|My cousin|A man in the bakery} {claims he knows|swears he’s met} [short]. {He claims this about everything.|I’m going to need proof.}
<18+>{Never mind the elections|Forget the economy}, {what’s happening with|how is} [short]?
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
{Three hours|Whole night} of [storm]. {The roof held. Good roof.|I shared a blanket with everyone and everything.}
<pet>[storm] all night. [Pet] and I shared a blanket. {One of us was very brave.|We’ve agreed never to speak of it.}
`),
  festival: b(`
{Lost|I’ve lost} everyone at the [fest]. {Found a churro. Priorities.|I’m by the big drum if anyone’s looking.}
<40+>{Thirty years|Every year since I was six} at the [fest] and {it still gets me|I still cry at the lights}.
<kids>[Kid] {won|has won} a goldfish at the [fest]. {We don’t have a tank. We have a salad bowl.|His name is already Kevin.}
{My feet|Feet} are {finished|dead}. {My heart is full.|} [fest], {same time next year|you’ve done it again}.
{The rain|Rain} held off for the [fest]! {Mostly.|A miracle by [city] standards.}
{[fest] is on!|[fest]!!} {Go hungry.|I’ve had [n] things on sticks.|The whole city smells of {sugar|smoke and oranges}.}
{At|Heading to} the [fest] {tonight|later}. {Look for the idiot in the yellow coat.|Who’s coming?}
{Best|Best bit of the} [fest] {this year|so far}: {an old couple dancing with nobody watching.|a brass band playing a pop song very seriously.|the little ones on their dads’ shoulders.}
<18+,grump>[fest] {again|time again}. {Nowhere to park till {Sunday|Monday}.|Went for ten minutes. Stayed four hours. Fine.}
`),
}

/** Optional second beats, keyed by post category; '*' fits anywhere. */
export const TAILS: Record<string, { text: string }> = {
  '*': b(`
Anyway.
That’s all.
Anyway, how are you all?
As you were.
Carry on.
Not sure why I’m telling you this.
Tomorrow will be better.
Right. Tea.
Mad.
Life, eh.
Right then.
I’ve said it now.
Make of that what you will.
More on this as it develops.
I just wanted someone to know.
Back to it.
`),
  complaint: b(`
Rant over.
Thank you for listening.
I’ll be fine by Thursday.
Honestly.
I’m going for a walk.
`),
  food: b(`
Recipe on request.
I’ll be thinking about it all week.
Leftovers tomorrow.
My stomach has no complaints.
`),
  family: b(`
Love them.
Wouldn’t change a thing.
Send wine.
My lot.
`),
  joke: b(`
I’ll get my coat.
Sorry.
Not sorry.
I’m here all week.
`),
  question: b(`
Thanks in advance!
Asking for a friend.
Be honest.
`),
  reflection: b(`
Goodnight all.
Look after yourselves.
`),
}

export const LEX: Record<string, string[]> = {
  thing:
    'phone,wallet,house key,left shoe,phone charger,tape measure,screwdriver,bus pass,water bottle,bike lock,lunch box,torch,umbrella,glasses case,library card,left glove,good pen,headset,travel mug,bicycle pump'.split(
      ',',
    ),
  appliance:
    'washing machine,fridge,boiler,dishwasher,kettle,car,fan,microwave,laptop,freezer,toaster,extractor fan,radiator,oven,vacuum cleaner'.split(
      ',',
    ),
  homething:
    'fence,back door,leaky tap,shelf,gate,garden light,bathroom tile,doorbell,wobbly chair,letterbox,curtain rail,squeaky stair,kitchen drawer,shower head,window catch,loose floorboard,bathroom light,cat flap'.split(
      ',',
    ),
  oldthing:
    'dial-up internet,rewinding tapes with a pencil,phone boxes,the smell of a photocopied worksheet,burning CDs,the ice cream van with the broken tune,those sweets in the paper bags,knocking on a friend’s door to see if they’re in,the big TV that took two people to lift,pencil cases with secret buttons,the noise a modem made,maps you could never fold back,the test card,cassettes with your name on,shops being shut on Sundays,chalk dust,paper bus tickets,posters inside magazines,ringing someone from a box with one coin left,the free toy in the cereal'.split(
      ',',
    ),
  neighbour:
    'man downstairs,woman across the road,old man at number 12,neighbour with the loud motorbike,postman,shy teenager next door,woman with the three dogs,man who’s always washing his car,student upstairs,lady from the corner shop,man with the ladder,twins from number 5,old lady with the red coat'.split(
      ',',
    ),
  booktitle:
    'The Weight of Small Boats,A History of Tuesday,The Cartographer’s Daughter,Eleven Ways to Leave a Village,The Lighthouse Accountant,Salt in the Clocks,Everyone Here Is Lovely,The Museum of Almost,A Short Walk to the Sea,The Second Beekeeper,What the Ferryman Kept,Nobody’s Orchard,Instructions for Rain,The Quietest Year But One,My Brother’s Bicycle,Half a Lemon,The Understairs,Letters to a Lighthouse,Twelve Chairs and a Door,The Last Good Umbrella,Winter Arithmetic,The Woman Who Sold Fog'.split(
      ',',
    ),
  showtitle:
    'The Slow Kitchen Clock,Harbour Nights at Six,Second Cousins Twice,The Allotment Wars,Dead Reckoning Bay,One More Winter in Ostrey,The Understudy’s Understudy,Night Ferry to Bracken,A Room With a Kettle,Platform Nine and a Bit,Mrs Okafor Investigates,Low Tide on Tuesday,The Glassmakers of Ostrey,Three Doors Down and Left,Cold Kettle Road,The Substitute Vicar,Very Small Claims,A Year in Bracken,The Night Desk Bell'.split(
      ',',
    ),
  veg: 'spinach,aubergines,courgettes,tomatoes,kale,peppers,cabbage,okra,carrots,beetroot,green beans,pumpkin,leeks,cauliflower,sweet potatoes,radishes,mushrooms,broccoli,parsnips,cucumbers'.split(
    ',',
  ),
  fruit:
    'mango,watermelon,peaches,cherries,papaya,figs,strawberries,plums,melon,persimmon,apricots,grapes,blackberries,guava,lychees,pears,oranges'.split(
      ',',
    ),
}

/** Dishes by language/region so dinner matches the address. */
export const FOOD: Record<string, string> = {
  any: 'dumplings,lentil soup,fried rice,roast chicken,noodles,tomato soup,flatbread,grilled fish,chicken stew,potato salad,an omelette,pancakes',
  English:
    'mac and cheese,chilli,shepherd’s pie,tacos,burgers,a Sunday roast,pancakes,fish and chips,pot pie,cornbread,lasagne,curry',
  Spanish:
    'tamales,arroz con pollo,empanadas,ceviche,tortilla,pozole,arepas,milanesas,enchiladas,lentejas,churros,mole',
  Portuguese:
    'feijoada,pão de queijo,moqueca,bacalhau,coxinhas,caldo verde,farofa,brigadeiros,picanha',
  French:
    'ratatouille,quiche,boeuf bourguignon,crêpes,onion soup,cassoulet,gratin,tarte tatin,poulet yassa,thieboudienne',
  German:
    'schnitzel,potato pancakes,spätzle,goulash,red cabbage and dumplings,plum cake,lentil stew',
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
  Hindi:
    'biryani,dal makhani,dosa,chole bhature,rajma chawal,parathas,sambar,vada pav,kheer,fish curry',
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
  Chinese:
    'mapo tofu,hotpot,dumplings,zongzi,scallion pancakes,braised pork,beef noodles,tomato and eggs,congee',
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
}
/** Country-level overrides where the language alone would mislead. */
export const FOOD_BY_COUNTRY: Record<string, string> = {
  NG: 'jollof rice,egusi soup,suya,pounded yam,moi moi,pepper soup,puff puff',
  GH: 'jollof rice,waakye,banku and tilapia,kelewele,red red',
  ZA: 'bobotie,braai,bunny chow,pap and chakalaka,malva pudding',
  JM: 'jerk chicken,ackee and saltfish,curry goat,patties',
  TT: 'doubles,roti,pelau,callaloo',
  IE: 'stew,soda bread,colcannon,a chicken fillet roll',
  SG: 'chicken rice,laksa,chilli crab,kaya toast',
  ZW: 'sadza and stew,braai,mazondo',
  ZM: 'nshima and fish,ifisashi,vitumbuwa',
  UG: 'rolex,matoke,luwombo',
  IN: 'biryani,dal makhani,dosa,chole bhature,rajma chawal,parathas,sambar,vada pav,kheer,fish curry',
  AO: 'muamba de galinha,calulu,funge',
  MZ: 'matapa,peri-peri prawns,xima',
  NZ: 'a hāngī,pavlova,pies,fish and chips',
  AU: 'a snag on bread,pavlova,meat pies,a parma',
}

/** How people write laughter, by language. */
export const LAUGH: Record<string, string[]> = {
  Spanish: ['jajaja', 'jaja'],
  Portuguese: ['kkkk', 'kkkkkk', 'rsrs'],
  French: ['mdr', 'ptdr', 'haha'],
  German: ['haha', 'hahaha'],
  Indonesian: ['wkwkwk', 'wkwk'],
  Thai: ['555', '5555'],
  Korean: ['ㅋㅋㅋ', 'ㅎㅎ'],
  Japanese: ['笑', 'www'],
  Chinese: ['哈哈', '哈哈哈'],
  Arabic: ['ههههه', 'هههه'],
  Russian: ['ахах', '))))'],
  Ukrainian: ['ахах', '))))'],
  Vietnamese: ['haha', 'hihi', 'kkk'],
  Turkish: ['ahahaha', 'jsjsjs'],
  Greek: ['χαχα', 'haha'],
  Swedish: ['haha', 'hahaha'],
  Persian: ['خخخ', 'هاها'],
  Hebrew: ['חחחח'],
  Filipino: ['hahaha', 'HAHAHA'],
  Hindi: ['haha', '😂'],
  Italian: ['ahah', 'ahahah'],
}

export const SOURCES = [
  'The Paper Lantern Post',
  'Daily Lantern',
  'Harbour Evening Bell',
  'Slow Science',
  'The Tuesday Review',
  'Kettle Weekly',
  'The Long Sit-Down',
  'Everyday Economist',
  'Weather & People',
  'The Allotment Gazette',
]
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
`)

/** Top text, bottom text and picture. */
export const MEME_IMAGES = b(`
me: early night tonight|also me, 2:47am:|cat
nobody:|my dad at every airport:|goose
when the food arrives|and it’s for the next table|dog
“quick call?”|three hours later|cat
day 1 of the diet|day 1, 4pm|dog
my last two brain cells|at 3pm on a Tuesday|goose
me explaining the plot|to someone who didn’t ask|goose
saves recipe|eats toast|cat
the group project|the group:|dog
“we should do this more often”|see you in four years|cat
mum: we’re leaving in 5 minutes|mum, 45 minutes later:|goose
one (1) minor inconvenience|me:|cat
when you wave back|and they weren’t waving at you|dog
adulthood is just|looking for the good scissors|cat
my phone at 40%|my phone four seconds later|dog
told myself I’d be productive|reorganised one drawer|goose
how I sleep|knowing I left it till tomorrow|dog
“it’s not that cold”|narrator: it was that cold|goose
when someone sits next to you|on an empty bus|cat
plans: cancelled|joy: unlimited|dog
me: I’m a calm person|the printer:|cat
the recipe: serves 6|me, alone:|dog
Sunday, 7pm|the feeling:|goose
when the wifi drops|and you meet your family|cat
`)

export const EMOJI: Record<string, string[]> = {
  everyday: ['😅', '🙃', '☕', '🫠', '😌', '🤷'],
  complaint: ['😤', '🙄', '😩', '🤦', '😡'],
  joke: ['😂', '🤣', '😏', '🥁', '😅'],
  question: ['🤔', '👀', '🙏', '❓'],
  food: ['😋', '🍲', '🔥', '🤤', '🍽️', '❤️'],
  pets: ['🐾', '❤️', '😂', '🥹', '🐶', '🐱'],
  family: ['❤️', '🥹', '😂', '🥰', '👨‍👩‍👧'],
  work: ['😮‍💨', '☕', '💪', '🫡', '😴'],
  exercise: ['💪', '🏃', '🥵', '😮‍💨'],
  travel: ['✈️', '🌍', '😍', '☀️', '🧳'],
  recommendation: ['👌', '⭐', '🙌'],
  nostalgia: ['🥲', '❤️', '😌', '📼'],
  reflection: ['🌙', '❤️', '😌', '🕯️'],
  random: ['🤨', '🙃', '👁️', '🐌'],
  article: ['👇', '👀', '📰'],
  meme: ['😂', '💀', '😭', '🤣'],
  local: ['📍', '❤️', '🚧', '👀'],
  project: ['💪', '🤞', '😅', '🔨'],
  photo: ['📷', '😍', '✨'],
  dusk: ['🌅', '😍', '✨', '🧡'],
  hobby: ['❤️', '🙌', '🤓', '😅'],
  news: ['🎉', '🥹', '❤️', '🙏', '🥳'],
  sad: ['💔', '🕯️', '❤️'],
  birthday: ['🎂', '🥳', '🎉', '❤️', '🎈'],
  holiday: ['❤️', '✨', '🎉', '🙏'],
  event: ['👀', '🔥', '😮', '😂'],
}

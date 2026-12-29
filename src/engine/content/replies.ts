/**
 * Comment templates by what the post was about. [s] is the subject (lines that
 * use it are skipped when a post has none), [a] the author's first name.
 * <known> lines only make sense from someone the author knows.
 */
const b = (text: string) => ({ text });

export const COMMENTS: Record<string, { text: string }> = {
  any: b(`
{Haha|Ha} {same|same here|every time}.
{Love this.|This made my day.|Needed this today.}
{Ring me|Call me} {later|when you’re free}!
{You|[a], you} never change.
{Miss you!|Miss your face.|We need to catch up.}
{100%.|Exactly this.|So true.}
{I’m|I am} {crying|howling}.
{Thinking the same thing|Literally had the same thought} {this morning|yesterday}.
<kin>{Come for dinner|Come over} {Sunday|this week}.
<kin>{Your grandmother|Your uncle} says hello.
<parentof>{Are you eating properly?|Wear a coat.|Proud of you, always.|Call your mother.|Who took this photo? You look tired.}
<spouseof>{I live here too, you know.|I was there. I can confirm.|You left this on the kitchen table to post it?|Love you, you weirdo.}
<childof>{[parentword]…|[parentword] please|who taught you to post|love you [parentword]}
<siblingof>{You’ve been like this since you were four.|I’m telling mum.|This is why you were the favourite. (You weren’t.)}
<coworker>{See you tomorrow!|Don’t let the boss see this.|You didn’t hear it from me.}
{I read this in your voice.|I can hear you saying this.}
{Not you posting this|You posting this} {at this hour|from the bathroom, I know it}.
{Tell me everything.|I need the full story.} {Coffee {Thursday|tomorrow}?|I’ll bring cake.|}
{Showed this to|Just read this out to} {everyone here|the whole table}. {Big hit.|Mixed reviews.}
{Okay but how are YOU?|How’s everything else?}
`),
  everyday: b(`
{Same.|Same here.|Been there.} {Every single day.|This week alone.|}
{It’s always|Check} {the last place you look|the freezer. Trust me|under the sofa}.
{You need|Sounds like you need} {a holiday|a nap|a lie down}.
<known>{This is|That’s} the most [a] thing I’ve ever read.
{At least|Well, at least} {it’s nearly {Friday|over}|you’ve got your health}.
{Story of my life.|My whole week in one post.}
{We are|You and I are} the same person.
{I’d have|I would have} {gone back to bed|cried, honestly|left the country}.
{Update us.|We need an update.|And then what happened?}
{Small wins.|A win’s a win.|Take the win.}
{Could be worse.|Could be raining.} {It’s raining here.|}
`),
  complaint: b(`
{Don’t get me started.|Oh don’t.} {It’s worse over here.|I’ve been saying this for years.}
{Name and shame!|Who was it?|WHO.}
<known>{Breathe.|Deep breaths, [a].} {In through the nose.|}
{This would|That’d} drive me {mad|up the wall}.
{Write to them.|Send them an email.} {They won’t read it but you’ll feel better.|All capitals.}
<known>{Hugs.|Sending strength.} {And biscuits.|}
{Every time!|Every single time.} {You’d think they’d learn.|}
{They did this to|Same thing happened to} {me|my brother|us} {last month|in spring}. {Took weeks to sort out.|Never got an apology.}
{I’d be|I would be} {fuming|livid}. {You’re very patient.|How are you so calm?}
{Someone should|They should} {fix this|be ashamed|read this}.
{Not all heroes wear capes.|Somebody had to say it.}
`),
  joke: b(`
{Get out.|Leave.|I’m leaving.}
{I|I’ve} {hate that I laughed|snorted|laughed way too loud at work}.
{Terrible.|Awful.} {More please.|10/10.|}
{Stealing this.|I’m using this at dinner.}
{My dad|My uncle} would be proud of that one.
<known>{Please|[a], please} {stop|seek help}.
{Nearly spat out my {tea|coffee}.|I was drinking when I read this.}
{I don’t get|Took me a minute to get} it. {Oh. OH.|Wait. Got it.|}
{Told this to my {boss|kids|driver}.|Tried this one at work.} {Silence.|He walked off.|Worth it.}
{Zero stars.|Minus two out of ten.|Banned.}
{Why am I|I’m} still laughing {at this|five minutes later}.
`),
  question: b(`
{I know|I’ve got} a {guy|place}! {Messaging you.|I’ll send you the address.|Remind me tomorrow.}
{Following!|Following, I need this too.|Also want to know.}
{Not sure but|No idea but} {try asking|I’d ask} {at the market|next door|[friend]}.
{Definitely not.|Yes. 100%.|Never. Under any circumstances.}
{My cousin|My sister} {swears by|used} {the one near the station|vinegar|a different one}. {Honest prices.|Can’t promise anything.}
{Google exists.|Have you tried asking nicely?} {Kidding, no clue.|}
{Depends.|It depends.} {How desperate are you?|Budget?}
{The answer is always|Try} {cold water and salt|the little place on the corner|yes}.
{Had the same problem.|Been wondering this too.} {Turn it off and on again.|Ended up buying a new one.|Solved itself eventually.}
{Whatever you do,|Please} don’t {pay more than half|do it on a Monday|ask my brother}.
{Ask|Try} {the pharmacist|a taxi driver|your neighbours}. {They know everything.|Always works.}
{Commenting so I can|Here to} {find this again|read the answers}.
{Strong opinions here.|I have thoughts.} {Too many to type.|Message me.}
`),
  food: b(`
<known>{Save me|Did you save me} a {plate|bite}?
{RECIPE.|Recipe please!|Recipe or it didn’t happen.}
{Now I’m|Great, now I’m} {hungry|starving}. {It’s midnight here.|Thanks for that.}
{My mum makes the best|My gran makes the best|Nobody beats my mum’s|Nobody beats my gran’s} [s]{. Fight me.|, sorry.}
{That looks|Looks} {incredible|unreal|better than mine ever does}.
<known>{You cooked?|[a] can COOK?} {Since when.|Call the papers.}
{More|Needs more} {chilli|garlic|lemon|butter}. {Always.|}
<known>[s]!!! {I’m on my way.|What time?|}
{The plate!|That plate!} {Where’s it from?|I need it.}
{I’d eat|I would eat} that {cold|for breakfast|straight from the pan}.
{Is there|Tell me there’s} {any left|pudding too}?
{My diet|My willpower} {saw this and left|didn’t need this}.
`),
  pets: b(`
{Give [s]|Please give [s]} a {kiss|treat|scratch behind the ears} from me.
[s] {runs that house|did nothing wrong|is innocent|for president}.
{I would|I’d} {die for|do anything for} [s].
{That face!|THE FACE.|Look at those eyes.}
{Mine does|Ours does} {this too|exactly the same}. {No idea why.|Every single day.}
{How old is|How’s} [s] now?{ Still a baby to me.|}
{I’ve|I have} {only had [s] a minute|known [s] ten seconds} and {I’d do anything|I love it already}.
{Zero thoughts.|Not one thought.} {Perfect creature.|Just vibes.}
{Mine just looked up|The cat here is jealous}. {Drama incoming.|}
{Who’s a good one?|What a good face.} {You are.|}
{Tell [s] I said hi.|Say hi to [s].}
`),
  family: b(`
{So lovely.|Beautiful family.|This is so sweet.}
{They grow up|It goes} {so fast|too fast}. {Enjoy every minute.|Blink and they’re driving.}
<known>{Give them all|Give everyone} a {hug|squeeze} from us.
<known>{That’s|This is} going in the wedding speech.
{Bless.|Bless them.|My heart.}
{Mine did|Ours did} the same {last week|at that age}. {You’re not alone.|}
<kin>{I remember that!|I was there!|You were exactly the same.|Runs in the family.}
{This one got me.|Right in the heart.|Not crying. Fine, crying.}
{Keep this one.|Print this one.|Frame it.}
{Kids say it best.|You couldn’t make it up.|Families, eh.}
`),
  work: b(`
{Hang in there.|Nearly the weekend.|You’ve got this.}
{I could never|I couldn’t} do your job. {Respect.|}
{Quit.|Quit and open a {bakery|goat farm} with me.} {I’m serious.|}
{They don’t|They do not} deserve you.
<coworker>{I SAW that.|I was right there.|We don’t talk about what happened today.|Your turn to buy the coffee.}
{This is why|That’s why} I work with {plants|spreadsheets|animals}.
{Same meeting,|Same job,} different {country|building}.
{Put that|That belongs} on {your CV|a mug}.
{Is it five|Is it Friday} yet?
{They’d fall apart|That place would collapse} without you.
`),
  exercise: b(`
{Look at you!|Go [a]!|Machine.}
{Proud of you.|Keep going!|Unstoppable.}
{I got tired|I’m out of breath} just reading this.
<known>{Wait for me next time.|I’m coming next week. I mean it this time.}
{Stretch!|Don’t forget to stretch.|Drink water.}
{My knees|My back} {hurt|gave out} reading this.
{What’s your secret?|How do you stay motivated?} {Is it snacks?|Asking for my legs.}
{New personal best soon!|Next stop, the Olympics.}
`),
  hobby: b(`
<known>{This is|That’s} so [a].
{Teach me!|I want to learn.|How long have you been into [s]?}
<known>{You and your|Always the} [s]. {Never stop.|Love it.}
{I tried [s] once.|Tried [s] once.} {Never again.|We don’t talk about it.}
<known>{Same time|You going} next week?
{My dad|My sister}’s {obsessed with|mad about} [s] too. {You’d get on.|I’ll never escape it.}
{This looks like|Sounds like} {so much fun|proper hard work|a good evening}.
{Where do you|How do you} find the time?
{More of this please.|Post more of these.|This is why I’m online.}
{I started|I took it up} {last year|in March}. {No regrets.|My wallet disagrees.|Send help.}
{You make it sound easy.|It’s harder than it looks.}
`),
  travel: b(`
{Jealous!|So jealous.|Take me with you.}
{I love|I LOVE} [s]. {Eat everything.|Go to the market early.|Bring me something.}
{How’s the weather|How long are you there}?
{We went|I went} to [s] {years ago|in {2012|2015}}. {Still think about the food.|Got sunburnt in the shade.}
{Have the best time!|Enjoy every second!|Stay there.}
{Photos please!|More photos!!|We want photos.}
{Adding it|Straight} to the list.
{Try the bakery|Get the night bus|Skip the big museum}. {Trust me.|Thank me later.}
{Safe travels!|Safe journey!|Travel well!}
`),
  recommendation: b(`
{Adding it to the list.|Noted.|On it.}
{Can confirm.|Seconded.|I second this.}
{Tried it.|Went last week.} {You were right.|It was fine. Don’t shout at me.}
{You always|[a] always} {know the good stuff|has the best tips}.
`),
  nostalgia: b(`
{Oh wow.|Oh my.} {I’d forgotten all about that.|That takes me back.}
{Those were the days.|Simpler times.|Better times.} {Or we were just young.|}
{I still have|My mum still has} {mine|one in the attic}!
{Now I|Great, now I} feel old.
<school>{Remember Mr {Novak|Silva|Baker}?|We were menaces.|Whatever happened to the canteen lady?}
{Kids today|My kids} {will never know|don’t believe me when I tell them}.
{I can smell|I can hear} this post.
{We had|We used to have} one of those! {Broke it in a week.|Dad still talks about it.|}
`),
  reflection: b(`
{Sending love.|Big hug.|Hug.}
<known>{Here if you need me.|My door’s always open.|Always here, [a].}
{Beautifully said.|Well said.|I needed to read that.}
{Proud of you.|You’re doing better than you think.}
{Tomorrow’s a new one.|One day at a time.}
{Writing this down.|Saving this one.|Keeping this.}
{Same here lately.|I’ve been there.} {It does get lighter.|You’re not the only one.}
{Be kind to yourself.|Go easy on yourself.}
`),
  random: b(`
{What.|Sorry, what?|Are you okay?}
{I think about this|I’ve wondered this} {a lot|too}.
<known>{Go to bed.|Please sleep.|It’s late, [a].}
{Honestly?|Honestly} {fair point|valid}.
{Screenshotting this.|Framing this.}
{I have questions.|So many questions.|One question: why.}
{Delete this.|Take this down.} {Actually no, leave it.|Too true.}
{You may be onto something.|Science needs you.|Write a book.}
`),
  article: b(`
{Read the headline,|Only read the headline.} {formed an opinion|I have strong views}.
{Interesting!|Fascinating.|Good read.}
{Rubbish.|Not convinced.} {Who funds this.|My gran could’ve told them that.}
{Sending this to|Forwarding to} my {boss|husband|whole family}.
`),
  meme: b(`
{ME.|This is me.|Called out.}
{Dead.|I’m deceased.|Goodbye.}
{Why is this|How is this} so accurate.
{Sending to|Sent to} {everyone I know|my sister}.
{I feel seen.|I feel attacked.|Personally attacked.}
{Saving this for|Keeping this for} {Monday|the group chat|emergencies}.
`),
  local: b(`
{About time.|Finally!|I’ll believe it when I see it.}
{Which street?|Whereabouts?|Is this near the bridge?}
{Shared.|Shared with the neighbours.|Sharing.}
{Best city in the world.|Never leaving.|I miss that place.}
{They said that|Same promise} {last year|in 2019} {too|as well}.
{I grew up|My gran lived} {round there|two streets away}. {Changed so much.|Never changes.|}
{Walked past|Went past} {this morning|yesterday}. {Can confirm.|Didn’t even notice!}
`),
  project: b(`
{Keep going!|You’re so close.|Don’t stop now.}
{How’s|How is} it {going|coming along}? {Photos!|}
{Need a hand?|Want help? I’ll bring {snacks|a drill|moral support}.}
{Couldn’t be me.|I’d have quit on day two.}
`),
  photo: b(`
{Beautiful.|Stunning.|Wow.|Gorgeous.}
{Where is this?|Is this near you?}
{What a sky.|The colours!|That light.}
{Phone or camera?|You should print this.|New wallpaper.}
{I can almost|You can practically} {smell it|feel the air}.
{Straight on the wall.|This belongs on a wall.|Postcard material.}
{My photos|Mine} never look like this. {What’s the trick?|}
`),
  birthday: b(`
{Happy birthday|HAPPY BIRTHDAY|Happy birthday!!}{ [a]|}! {Have the best day.|Eat all the cake.|Don’t do anything I wouldn’t do.|Hope it’s a good one.|}
{Many happy returns!|Many more to come!|Cheers to you!}
{Another year wiser.|Don’t look a day over {twenty|ninety}.} {Allegedly.|}
<kin>{Love you.|Love you so much.} {Cake’s in the fridge.|See you tonight.|Save me a slice.}
{Hope you’re|I hope you’re} being spoiled!
`),
  holiday: b(`
{And to you!|Same to you and yours!|To all of you too!}
{Enjoy!|Have a lovely one!|Eat everything.}
{Save me|Keep me} a plate!
<kin>{See you at the table.|We’re ten minutes away.|Who’s bringing the chairs?}
`),
  event: b(`
{RIGHT?|I KNOW.|Finally someone said it.}
{I can’t|I cannot} {believe it|stop thinking about it|get away from it}.
{Unpopular opinion|Hot take}: {overrated|I don’t get it|best thing all year}.
{Who else|Anyone else} {is up|can’t stop talking about it}?
{No spoilers!|Don’t tell me anything.|I’m on my way to look now.}
`),
  cup: b(`
{WHAT A GAME.|I’VE LOST MY VOICE.|SCENES.}
{Robbed.|Absolutely robbed.} {That was never offside.|}
{We don’t|I don’t} want to talk about it.
{My heart can’t take this.|I aged ten years.}
`),
  storm: b(`
{Stay safe!|Stay inside!|Are you all okay?}
{Same here.|It’s hitting us too.} {Fence is gone.|Lights keep flickering.|}
{Come to ours|Come here} if {the power goes|you need anything}.
`),
  good: b(`
{Congratulations!!|CONGRATULATIONS|Congrats!!!|Congratulations [a]!} {So happy for you.|You deserve this.|About time!|Crying.|}
{Amazing news!|The best news!|THIS is the news I needed.}
{So proud of you.|Never doubted you.|Knew you would.}
{Drinks soon?|When do we celebrate?|Party at yours?}
<parentof>{My baby.|I’ve told the whole street.|So proud I could burst.}
<siblingof>{Who’d have thought it.|Fine. I’m impressed.|I taught you everything you know.}
`),
  baby: b(`
{Welcome,|Welcome to the world,} {little [s]!|[s]!} {We can’t wait to meet you.|So tiny!|}
{Congratulations!!|Oh congratulations!} {Sleep when you can.|Get ready. (You can’t.)|Hope you’re all doing well.}
{The cheeks!|Those tiny hands!|Perfect.}
<kin>{On our way with food.|We’re getting in the car.|Nobody else hold [s] till I get there.}
`),
  sad: b(`
{So sorry,|I’m so sorry,} [a]. {Thinking of you.|Here if you need anything.|}
{Sending love.|Sending you so much love.|Big hug.} {Always here.|}
{Oh no.|Oh, [a].} {I don’t have words.|Call me whenever.}
<kin>{Coming over.|I’m on my way.|We’re with you.}
{Take care of yourself.|One day at a time.}
`),
  crowd: b(`
{How did I end up here.|I don’t know you but thank you.|Hello from {the other side of the world|a bus}.}
{This is the best thing on here today.|Best post this week.|Someone give this person a show.}
{I’ve read this|Read this} {four|six|eleven} times.
{Who else is here from trending?|Came from trending, staying forever.}
{Everyone in my office|My entire family} has seen this now.
{Not funny.|I don’t get it.} {Actually, a bit funny.|Explain?}
{First.|Late but hello.|Why is this so popular?}
{Following you now.|Instant follow.}
{My mum|My boss|My landlord} just sent me this. {We never talk.|Is it a message?|Third time today.}
{Hello from|Greetings from} {a very boring meeting|the night shift|a broken-down train|a hospital waiting room}.
{Translated this for|Read this out to} {my grandmother|my students|the whole bus}. {She approves.|Huge laugh.|Silence, then applause.}
{I came back|Back again} {to read this again|for the comments}.
{The comments are|This comment section is} {the best part|a nicer place than my house}.
{Say what you like about|People moan about} the internet, {but this is what it’s for|and then a post like this turns up}.
{Somebody|Someone please} {print this|put this on a billboard|read this at my funeral}.
{I needed|Didn’t know I needed} this {today|at 3 a.m.|before work}.
{My whole feed|Everyone I know} is this post {today|right now}. {Not complaining.|I give in.|}
{Two million|A million} strangers and {we all agree|nobody’s fighting}. {Miracle.|Screenshot it.}
{Overrated.|I’ve seen better.|Bit much.} {Fine, I liked it.|Wake me when it’s over.|}
{Checked your page.|Went through your whole page.} {It’s all like this.|No regrets.|You’re a treasure.}
{Hope you’re having|Have} a lovely day, stranger.
{This is going|Off this goes} {straight to the family group|on our fridge}.
{How is this|Why is this} the {thing|post} that {made me cry|finally got my dad online}?
{Who are you|Where have you been} and {how do I get more of this|why is this so good}?
{Tell your family|Tell them} they’re famous now.
{I laughed, I cried,|Laughed, cried,} {I missed my stop|I burned dinner}.
This had better be {everywhere by tonight|on the news tomorrow}.
{Nobody|Not one person} at {work|dinner} {understood why I was laughing|gets why this is perfect}.
`),
};

export const AUTHOR_REPLIES: Record<string, { text: string }> = {
  any: b(`
{Haha|Ha!} {thank you|thanks}!
{Right?!|I know!|Honestly!}
{Miss you too.|See you soon.|Soon, I promise.}
❤️
{Don’t.|Stop it.|Behave.}
`),
  question: b(`
{Thank you!!|Lifesaver, thank you.|You’re a star.}
{Tried that.|Been there.} {They were closed.|No luck.|}
{Really?|Wait, really?} {Sending you a message.|Tell me more.}
`),
  good: b(`
{Thank you so much!|Thank you!!|Thanks, means a lot.} {Come and celebrate!|}
{Couldn’t have done it without you.|You were right all along.}
`),
  sad: b(`
{Thank you.|Thank you, really.} {It helps.|}
{Means a lot.|I’ll ring you.}
`),
  food: b(`
{Come over!|There’s plenty left.|I’ll send you the recipe.}
{Secret family recipe.|My mum would never forgive me.}
`),
};

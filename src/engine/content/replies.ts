/**
 * What people say under a post, by what the post was about.
 *
 * A line at the margin is a comment. The lines below it that start with > are
 * what someone may answer, and a conversation walks down one path: each > goes
 * one step deeper and answers the line above it with one > fewer.
 *
 *   {Save me|Did you save me} a plate?
 *   > a: It’s in the fridge with your name on it.
 *   >> c: {I’m getting my shoes.|On my way.}
 *
 * Who says it:  a  the post’s author      c  whoever wrote the comment
 *               x  someone else           cx the commenter, or among strangers someone else
 *
 * Under a post that went viral everybody is a stranger. They answer each other as
 * x and cx, each time somebody new. In the first threads whoever was answered may
 * come back, as c or cx, and the author answers a few. So an a line, or a c line
 * below one, needs <known> if only a friend would say it. Half of the threads get
 * an answer and an eighth get three, so give a new comment an x line, and some of
 * them two or three deep. A reply must suit every version of the line it answers;
 * if it doesn’t, make two lines.
 *
 * Conditions are about the speaker (pet, boss, rain: the same words as in posts),
 * about the speaker and the author (known, kin, near, coworker; on the author’s
 * own lines, the commenter and the author), or about the post (image, cooked).
 * content/talk.ts lists them all. [a], [c] and [x] are what the speaker calls
 * the others, [s] is the subject, and [city] is where the speaker lives.
 */
const b = (text: string) => ({ text })

export const COMMENTS: Record<string, { text: string }> = {
  /* Fits under anything that isn’t sad. */
  any: b(`
{Haha|Ha} {same|same here|every time}.
> a: {Glad it’s not just me.|I feel less alone now.}
>> c: {Never just you.|There are dozens of us.}
> x: <known>{You two should start a club.|Of course you two agree.}
>> c: {We have. Meetings are Tuesdays.|We did. You missed the first meeting.}
>>> x: {Nobody told me.|Nobody tells me anything.}
>>>> a: {You’re on the list now.|It was in the newsletter, [x].}
{Love this.|This made my day.|Needed this today.}
> a: {Then it was worth typing.|Glad it helped somebody.}
>> c: {Same time tomorrow?|Keep them coming.}
<known,!spouseof>{Ring me|Call me} {later|when you’re free}!
> a: {After nine?|Give me an hour.}
>> c: {Perfect. I have news.|Fine. Bring a chair, it’s a long one.}
>>> a: {Good news or your kind of news?|You can’t just say that and leave.}
>>>> c: {You’ll see.|Patience.}
> a: {You never pick up.|I rang you twice on Sunday.}
>> c: My phone was in the fridge. Don’t ask.
>>> a: {I’m asking.|I’m going to ask.}
>>>> c: {It was next to the milk. I’ve stopped wondering.|It was hot, I was carrying things.}
<known>{You|[a], you} never change.
> a: {Is that a compliment?|I’ll take that as a compliment.}
>> c: {Mostly.|It’s an observation.}
>> x: {It isn’t.|It wasn’t one.}
>>> a: {Thank you both.|Noted, [x].}
<known,!spouseof>{Miss you!|Miss your face.}
> a: {Miss you too. When are you free?|Then come and look at it.}
>> c: {Next week. Any day but Tuesday.|Next week?}
>>> a: {Next week it is.|I’m writing it on my hand.}
<known,!spouseof>{We need to catch up.|It’s been too long.}
> a: {Soon. Properly this time.|We say this every year.}
>> c: {Pick a day. Any day.|Then pick a date. I’m serious.}
>>> a: {The 14th?|First Saturday of next month?}
>>>> c: {It’s in the diary. In pen.|Done. You’re bringing cake.}
>>>> c: {I’ve got a thing. The week after?|Can’t that day. The one after?}
>>>>> a: {And that’s how it got to be a year.|See, this is how it takes a year.}
> x: <both>{Without me? Again?|Don’t do it without me.}
>> c: {You’re driving.|You still owe me from last time.}
{100%.|Exactly this.|So true.}
> a: {Finally, someone sensible.|I knew one person would get it.}
> x: {I came here to disagree and I can’t.|I had a whole argument ready.}
>> cx: {It happens to the best of us.|Save it for the next one.}
<kin,near,!spouseof,!childof>{Come for dinner|Come over} {Sunday|this week}.
> a: {What are you making?|Only if there’s soup.}
>> c: {Soup. And the good bread.|There’s soup.}
>>> a: {I’m already in my coat.|Say no more.}
> a: Can I bring my washing?
>> c: {So that’s why you visit.|You always bring your washing.}
>>> a: {It’s one of the reasons.|And for the soup.}
> x: <kin>{Am I invited?|What about me?}
>> c: {Since when do you wait to be asked?|There’s a chair for you. There’s always a chair.}
<parentof,!near>{When are you coming home?|Your bed’s made up, just so you know.}
> a: {Soon. I promise.|As soon as they let me go.}
>> c: {That’s what you said last time.|I’ll believe it when I see your shoes in the hall.}
>>> a: {Leave the hall light on.|Put the big pot on.}
<kin,!near>Everyone here says hello.
> a: {Hello! How many of you are there?|Hello everyone. Who’s “everyone”?}
>> c: {Me and the radio.|Just me. It sounded friendlier.}
<parentof>{Are you eating properly?|What did you have for dinner?}
> a: Toast is a meal, [c].
>> c: {Toast is not a meal.|I’m sending food.}
>>> a: {Please send food.|I had two slices.}
>> x: <siblingof>I cook every day, for the record.
>>> a: {Nobody asked, [x].|Well done, [x].}
<parentof>{Wear a coat.|Take a jacket.}
> a: <hot>It’s over thirty degrees, [c].
>> c: {Then carry it.|For later.}
> a: <!hot>{I’m wearing the coat.|I’ve got a coat on right now.}
>> c: {The good one?|Zipped?}
>>> a: {Yes, [c].|You bought me the coat.}
<parentof>{Proud of you, always.|Always proud of you.}
> a: {[c], people can see this.|Not in front of everyone.}
>> c: {Good.|Let them look.}
<spouseof,near>I’m in the next room.
> a: {I know. I can hear you typing.|So come in here and say it.}
>> c: {I’ve got a blanket on.|The sofa’s warm now.}
>>> a: {Is there room?|Move over.}
> x: {You two are unbearable.|Talk to each other, please.}
<spouseof>{I’ve heard this one at home already.|I got the long version of this at breakfast.}
> a: {You laughed.|You said it was good.}
>> c: {I was chewing.|I said it was long.}
<spouseof>{Love you, you weirdo.|You’re lucky you’re cute.}
> a: {Love you too. It’s your turn to cook.|Love you. The bins need to go out.}
>> c: {And there it is.|Romance lives.}
<childof>{[a]…|[a], please.|Who taught you to post?}
> a: {You showed me how to do this.|You set the account up for me.}
>> c: {My biggest mistake.|I think about it daily.}
<siblingof>{You’ve been like this since you were four.|You were exactly like this as a child.}
> a: {You were worse.|And you told on me every time.}
>> c: {I had a system.|I was quieter about it.}
>> x: <parentof>{You were both like this.|I have photographs of the pair of you.}
>>> c: {Please don’t.|We believe you.}
<siblingof,parentAlive>I’m telling mum.
> a: {She’s on my side.|Who do you think I got it from?}
>> x: <parentof>{I’ve seen it. Be nice to each other.|We’ve all seen it.}
<coworker,boss>{Don’t let the boss see this.|The boss is on here, you know.}
> a: {Let them look.|Then hello, boss.}
>> c: {Brave.|It was nice working with you.}
>>> a: {You can have my chair.|Look after my plant.}
<known>{I read this in your voice.|I can hear you saying this.}
> a: {Did I do the hands?|With the hands?}
>> c: {Obviously with the hands.|There were so many hands.}
<known>{You’re posting this from the bathroom, aren’t you.|Not you posting this from the bathroom.}
> a: {It’s the only quiet room.|No comment.}
>> c: {I knew it.|I can hear the echo.}
<known>{Tell me everything.|I need the full story.}
> a: {Not on here.|It’s too long to type.}
>> c: <near>Coffee {Thursday|tomorrow}?
>>> a: {Yes. You’re paying.|Yes. The place with the bad chairs.}
>> c: <!near>{I’ve got time. Ring me.|Voice note, then. A long one.}
Read this out to the whole table. Mixed reviews.
> a: {Who was against?|Names, please.}
>> c: {The quiet one at the end. We’re looking into it.|My uncle. He’s against most things.}
> x: {Can I come to your table?|Your table sounds better than mine.}
Showed this to everyone here. Big hit.
> a: {Do I get a fee?|Tell them I’m available for weddings.}
>> c: {We can offer soup.|There’s half a cake in it.}
<known,!spouseof>{Okay but how are YOU?|How’s everything else?}
> a: {Tired. Good. You?|Fine! Busy. And you?}
>> c: {The same, but with a cough.|Can’t complain. I will, but not here.}
`),

  everyday: b(`
{Same.|Same here.|Been there.} {Every single day.|This week alone.|}
> a: {How do you cope?|What do you do about it?}
>> c: Lie on the kitchen floor for a bit.
>>> x: {The kitchen floor is underrated.|Best room in the house, the kitchen floor.}
>> c: Biscuits, mostly.
>>> a: {Which ones?|What kind?}
>>>> c: {The ones I hide from everybody.|All of them.}
{You need|Sounds like you need} {a holiday|a nap|a lie down}.
> a: I had one in March.
>> c: {That’s too long ago.|You’re due.}
> a: <boss>{Please write that down for my boss.|Tell my boss.}
>> c: {What’s the number?|I’ll put a stamp on it.}
> x: {Don’t we all.|Same, and I’ve just got up.}
>> cx: {Right, everybody lie down.|Move over, then.}
<known>{This is|That’s} the most [a] thing I’ve ever read.
> a: What does that even mean?
>> c: {You know exactly what it means.|Ask anyone.}
>>> x: {We all know, [a].|It means this.}
> a: {I’m putting that on a mug.|Put that on my gravestone.}
>> c: {I want royalties.|Spell my name right underneath.}
<weekday>{At least it’s nearly the weekend.|Nearly the weekend, at least.}
> a: {Is it though?|You’re an optimist.}
>> c: {It’s nearer than it was.|I’ve checked. It’s still coming.}
Well, at least you’ve got your health.
> a: <18+>{My knee says otherwise.|I sneezed when I read that.}
>> c: {I take it back.|Most of it, then.}
{Story of my life.|My whole week in one post.}
> a: {I’m sorry to hear it.|We should talk.}
>> c: {It’s fine. I’ve made soup.|I’ve accepted it.}
> x: {Is everything all right?|Are you all right?}
>> cx: {Define all right.|Ask me on Friday.}
<known>{We are|You and I are} the same person.
> a: {Great, you can go to the dentist for me.|Then it’s your turn to ring the bank.}
>> c: {I said the same, not better.|Suddenly we’ve never met.}
{I’d have|I would have} {gone back to bed|cried, honestly|left the country}.
> a: {I considered it.|It’s not too late.}
>> c: {Save me a space.|Tell me when.}
{Update us.|We need an update.|And then what happened?}
> a: {Nothing yet. It’s tense.|Still nothing.}
>> x: {I’ve cancelled my evening for this.|Nobody move.}
>>> a: {I had a sandwich. That’s the update.|Go to bed, [x].}
>> c: {We’ll wait.|Take your time. (Don’t.)}
> x: {I’ve refreshed four times.|Here for the update too.}
>> c: {Shall we wait together?|I’ve told them at home I’m busy.}
>> x: {We should make a rota.|Someone stay awake.}
>>> x: {I’ll do nights.|I’ve brought a flask.}
{A win’s a win.|I’d count that as a win.}
> a: {I’ll have it framed.|It’s going on the shelf with the other one.}
>> c: {As you should.|Get the good frame.}
Could be raining.
> a: <rain>{It is raining.|It’s been raining since six.}
>> c: {Oh.|Could be snowing.}
> a: <!rain>{Don’t give it ideas.|It heard you.}
>> c: {Too late. I’ve seen a cloud.|I’m looking at the sky now.}
Could be worse.
> a: {How?|Go on, how?}
>> c: {Give me a minute.|I’m thinking.}
>>> a: {Take your time.|I’ll wait.}
> x: {It’s early.|Don’t say that out loud.}
>> cx: {I take it back.|Quietly, then. Could be worse.}
<known>{Is this about me?|This is about me, isn’t it.}
> a: {Not everything is about you.|It is now.}
>> c: {So that’s a yes.|I’d like to see a lawyer.}
There should be a word for this.
> a: {There is, but not one I can post.|I said a few.}
> x: {There is. It’s “Tuesday.”|My gran had one. We weren’t allowed to say it.}
>> cx: {It must be a long word.|I’ll use that from now on.}
This is the kind of news I want.
> a: {I’m here all week.|Nothing else is planned, but I’ll keep you posted.}
> x: {Put it on after the weather.|Same. No more of the other kind.}
>> cx: {Every channel.|With the serious music.}
>>> x: {And somebody standing outside in the rain.|I’d stay up for that.}
I’d have done the same and told nobody.
> a: {That would have been wiser.|I nearly didn’t say anything.}
>> c: {I’m glad you told us.|It’s braver this way.}
What were you wearing? It matters to me.
> a: {One sock and a good coat.|The jumper with the hole. You can picture it.}
>> c: {I knew it.|That changes everything.}
`),

  complaint: b(`
{Don’t get me started.|Oh don’t.} {It’s worse over here.|I’ve been saying this for years.}
> a: {Go on, get started.|No, do. I’ve got the kettle on.}
>> c: {Right. So. It began with a letter.|Have you got an hour?}
>>> x: {I’ll get the chairs.|Here we go.}
>>>> c: {Paragraph one.|You’ll want a cushion.}
{Name and shame!|Who was it?|WHO.}
> a: {I’ll tell you in private.|I’m better than that. (Ask me privately.)}
>> c: {My messages are open.|Messaging you now.}
> x: I’ve got a list.
>> cx: Is my dentist on it?
>>> x: {Twice.|Everybody’s dentist is on it.}
<known>{Breathe.|Deep breaths, [a].} {In through the nose.|}
> a: {I AM breathing.|I’ve been breathing all day.}
>> c: {Slower.|I can hear it from here.}
>>> a: {It’s helping. Don’t tell anyone.|Fine. It helped.}
{This would|That’d} drive me {mad|up the wall}.
> a: {It has.|Too late for me.}
>> c: {I’ll visit.|We’ll keep your seat.}
{Write to them.|Send them an email.} {They won’t read it but you’ll feel better.|All capitals.}
> a: I wrote it. I signed it “Regards.”
>> c: {Not even “kind”?|That’ll show them.}
>>> x: {Brutal.|They’ll be shaking.}
> a: Third draft and it’s still rude.
>> c: {Leave the rude bits in.|Send the second one.}
<known>Sending strength. And biscuits.
> a: {What kind?|Have the biscuits left yet?}
>> c: {Plain ones. I ate the others.|They got as far as my kitchen.}
>>> a: {I respect the honesty.|So just the strength, then.}
{Every time!|Every single time.} {You’d think they’d learn.|}
> a: {You’d think I’d learn.|And I keep going back.}
>> c: {There’s always next time.|See you there.}
{They did this to|Same thing happened to} {me|us} {last month|in spring}.
> a: {How did it end?|And what did you do?}
>> c: {I gave up and moved on. Well. I gave up.|I rang every day until they knew my voice.}
>>> a: {I’m writing that down.|I’m not there yet. Close, though.}
> x: {And us. Is it all of us?|Me too. I kept the letter.}
>> cx: {Keep everything.|There should be a queue for this.}
I’d be fuming. How are you so calm?
> a: I’m not. You should see the cushion.
>> c: {Poor cushion.|What did the cushion do?}
> a: {I’m typing very hard.|I went for a walk first. Two walks.}
{They should|Someone should} fix this.
> x: {Who do we write to?|Is there a form?}
>> cx: {There’s always a form.|The usual people.}
>>> x: {They never write back.|I’ve still got the last one here somewhere.}
Not all heroes wear capes.
> a: I’d look good in one, though.
>> c: {You’d shut it in a car door.|First day. Escalator.}
> a: {Mine’s in the wash.|It’s being dry-cleaned.}
{Somebody had to say it.|Say it louder.}
> a: {I said it to the kettle first.|I practised in the shower.}
Have you tried leaving the house and coming back?
> a: {It was still there when I got back.|That’s step two.}
> x: {That fixed it for me once.|I left in spring. It was waiting.}
>> cx: {Did it say anything?|You have to slam the door.}
This is how villains start.
> a: {I’ve got the chair for it.|I’ve already picked the chair.}
>> c: {Does it spin?|High back?}
> x: {They always had a point, villains.|I’d follow this one.}
>> cx: {What’s the pay like?|Do we get a boat?}
>>> x: {There’s always a boat.|And a uniform with a stupid collar.}
I’d like to hear the other side of this. No I wouldn’t.
> a: {There isn’t one.|It’s shorter, and it’s wrong.}
Can we get a petition going?
> x: {I’ve got a pen.|Where do I sign?}
>> x: {That’s three of us.|My uncle will sign anything.}
>>> x: {They’ll have to listen now.|We’re unstoppable.}
> a: {You can have my name twice.|I’d only lose it on the bus.}
`),

  joke: b(`
{Get out.|Leave.|I’m leaving.}
> a: {You laughed.|I heard you laugh.}
>> c: {It was a cough.|I didn’t.}
>>> a: {That’s what laughing is.|It’ll come to you later, in a queue.}
{I hate that I laughed.|I snorted. In public.}
> a: {That’s going on the poster.|Best review I’ve ever had.}
>> c: {Leave my name off it.|Don’t use my name.}
<boss>{I laughed way too loud at work.|Laughed at my desk and had to pretend it was an email.}
> a: {Did anyone ask?|What did you say it was?}
>> c: I said it was the budget.
>>> x: {Ours made people cry.|The budget’s usually funnier.}
{Terrible.|Awful.} {More please.|10/10.}
> a: {I’ve got a hundred of these.|Next one’s worse.}
>> c: {One a day. Doctor’s orders.|Space them out.}
{Stealing this.|I’m using this at dinner.}
> a: {Report back.|Tell me how it goes.}
>> c: {Silence. Then one laugh, from the other room.|They asked me to do the dishes.}
>>> a: {I’ll count that.|That’s a win.}
> x: {I’ve told it already. It works.|Already told it twice.}
>> c: {Did you do the voice?|Did they laugh, or just breathe out?}
>> x: {We’ve all told it by now.|It was mine first.}
My uncle would be proud of that one.
> a: {Is he free for dinner?|He sounds like a great man.}
>> c: {He’ll bring his own jokes.|He’d never leave.}
<known>{Please|[a], please} {stop|seek help}.
> a: {I can’t. There’s a sequel.|There are two more parts.}
>> c: {Of course there are.|I’ll ring someone.}
{I don’t get it.|Took me a minute.} {Oh. OH.|Wait. Got it.}
> x: {I still haven’t. Can someone draw it?|Happy for you. Anyone going to explain it to me?}
>> cx: {Read it out loud.|Slowly. Out loud.}
>>> x: {Oh no.|Oh that’s bad. That’s really bad.}
<boss>Tried this one at work. {Silence.|One person clapped.}
> a: {Tough crowd.|You have to do the pause.}
>> c: {I did the pause. Somebody left during it.|The pause was the best bit.}
{Zero stars.|Minus two out of ten.|Banned.}
> a: My neighbour gave it nine.
>> c: {Your neighbour wants something.|Your neighbour’s being polite.}
> a: I’d like to see the manager.
>> c: {I am the manager.|The manager’s laughing. No use to anyone.}
> x: {I’d have gone to one star.|Harsh. Fair, but harsh.}
{I’m still laughing.|Why am I still laughing.}
> x: {Come back to us.|Still? It’s been ages.}
>> cx: {I stopped, and then I remembered it.|Had a little one just now.}
My face did something without me.
> a: {I’ll count it.|That’s the one I was after.}
> x: {Mine as well. I was on a call.|I think they call that smiling.}
>> cx: {Did anybody see?|It’s wearing off now.}
I told this to a very serious man.
> a: {And?|How did he take it?}
>> c: {He wrote it down.|He rang me an hour later, laughing.}
> x: {Did he survive?|Was it my dentist?}
>> cx: {He’s having a lie down.|He blinked twice.}
How long have you been holding on to that one?
> a: {A week. I’ve been ill with it.|Since lunch.}
>> c: {It shows.|I’m proud of you for letting go.}
`),

  question: b(`
{Following!|I need this too.|Also want to know.}
> a: {I’ll report back.|If I find out you’ll be the first to know.}
> x: {Also following. We’re a queue now.|Same. Is there a ticket machine?}
>> cx: {Who’s last?|Is this the end of the queue?}
>>> x: {It is now.|Behind me. Bring a chair.}
{Definitely not.|Never. Under any circumstances.}
> a: {You didn’t even think about it.|That was fast.}
>> c: {I’ve had years to prepare.|I feel strongly about very few things.}
{Depends. How desperate are you?|It depends. Who’s asking?}
> a: {Asking for a friend.|Somebody you don’t know.}
>> c: <known>{Your friend sounds a lot like you.|I know all your friends.}
Have you tried asking nicely? Kidding, no clue.
> a: {Helpful as ever.|Thank you for coming.}
>> c: {It’s what I’m here for.|Any time.}
The answer is always cold water and salt.
> a: {That wasn’t the question.|Is this about the question?}
>> c: {And yet.|Try it before you complain.}
{Been wondering this for years.|I’ve lost sleep over this.}
> a: {And?|Any conclusions?}
>> c: {None. I just didn’t want you to feel alone.|It changes every Tuesday.}
> x: {Let’s settle it here.|Can we vote?}
>> x: {I vote yes.|All in favour?}
>>> x: {Motion carried.|Somebody write it down.}
Whatever you do, don’t ask my cousin.
> a: {Why, what does he say?|What would happen?}
>> c: He has a folder.
>>> a: {Send me the folder.|I’ve never wanted anything more than that folder.}
>> c: {Forty minutes. With diagrams.|He’d draw you a map of it.}
Ask a taxi driver. They know everything.
> a: Asked one. He asked me.
>> c: {Then nobody knows.|Try a different rank.}
> x: {Mine only knew about fishing.|Mine only wanted to talk about his knee.}
>> cx: {He told me about that as well.|That’s still more than I know.}
{Here to read the answers.|Commenting so I can find this again.}
> x: {It’s mostly jokes so far.|Nobody’s given a useful one yet.}
>> cx: {That’s an answer too.|As expected.}
>>> x: {Give it an hour.|Give it an hour. I’ll wake you.}
{I have thoughts.|I have strong opinions on this.}
> a: {Just the top three.|Go on. I’m sitting down.}
>> c: One: no.
>>> a: {And two?|What about two?}
>>>> c: {Two is also no.|There’s no two. One covers it.}
<seeking>I know a place! {Messaging you.|I’ll send you the address.}
> a: Not the one with the stairs?
>> c: {It’s the stairs, yes.|They’ve got a handrail now.}
> a: {Lifesaver, thank you.|You’re a star.}
>> x: {Can I have the address too?|Me too please.}
>>> c: {Don’t tell everybody.|It’s a small place. Go on a Tuesday.}
<seeking>My cousin swears by the one near the station.
> a: {There are two near the station.|Which one? There’s two.}
>> c: The one with the broken clock.
>>> a: {I know exactly where you mean.|That’s every station.}
Asked next door. She said “why?” and shut the window.
> a: {She knows something.|That’s a yes, where I’m from.}
>> c: {She’s opened it again. She wants to know who’s asking.|I’ll try the other side.}
Three of us discussed this. Now there are two of us.
> a: {What did the third one say?|I’m sorry for your loss.}
>> c: {Something we can’t forgive.|We don’t repeat it.}
> x: {We’ve got a spare chair here.|It was the same at ours.}
>> cx: It’s calmer now, though.
Yes. No. What was the question?
> a: {You were nearly there.|Take your time.}
> x: {That’s my answer as well.|Put me down for the second one.}
I’d tell you, but you’d tell everybody.
> a: {Four people, at most.|I would. It’s why I’m here.}
>> c: {That’s how it got to me.|Then no.}
> x: {Tell me instead. I’ve got no friends.|Whisper it.}
>> c: {It’s about the cold water.|Come closer. No, too close.}
`),

  food: b(`
<known,near,cooked>{Save me|Did you save me} a {plate|bite}?
> a: {There’s a box with your name on it.|It’s in the fridge with your name on it.}
>> c: {I’m getting my shoes.|This is why I keep you.}
>>> a: {Bring my box back this time.|And bring back the last box.}
>>>> c: {What box?|You’ll have to prove that.}
> a: {There was some. Then there wasn’t.|It’s gone. I’m sorry. I’m not sorry.}
>> c: {I’ll remember this.|Unbelievable behaviour.}
> x: <known,near>{There’s a queue.|I asked first.}
>> c: {I was here before you.|I’ll share. Half.}
<known,!near>{I can smell it from here.|You’re making this when I visit.}
> a: {Then visit.|When, though?}
>> c: <18+>{I’m looking at trains.|As soon as somebody lends me a car.}
<cooked>{RECIPE.|Recipe please!|Recipe or it didn’t happen.}
> a: {There isn’t one. You just keep tasting.|It’s “some of this, some of that.”}
>> c: {I need grams.|That’s not a recipe.}
>>> a: {Nobody’s ever needed grams.|It is in this house.}
>>>> x: {It’ll be butter. It’s always butter.|More butter than you think. That’s the grams.}
> x: Seconded.
>> x: Thirded.
>>> x: {At this point it’s a petition.|Where do I sign?}
Now I’m {hungry|starving}.
> a: {You’re welcome.|My work here is done.}
>> c: I’ve just eaten crackers over the sink.
>>> x: {We’ve all been there.|The sink is a table if you believe in it.}
> x: {I was fine until I opened this.|Had dinner an hour ago. Didn’t matter.}
>> c: {I’m on the bread now.|There’s nothing in. I’ve looked twice.}
>> x: {There’s always a second dinner.|Second dinner it is.}
<night>Now I’m hungry and it’s the middle of the night.
> a: The fridge is right there.
>> c: {I’m standing in front of it.|The light woke everybody up.}
{Nobody makes [s] like my aunt.|My aunt won a prize for [s].} {Fight me.|Sorry.}
> a: {Then invite me.|I’ll need to meet this aunt.}
>> c: {She’d never let you leave.|She’ll ask who raised you.}
>>> a: {I’m prepared for that.|It’s a risk I’ll take.}
> x: {Everybody says that until they’ve had mine.|You haven’t tried mine.}
>> cx: {There has to be a contest.|Then we need a table and a judge.}
>>> x: {I’ll judge.|I’ll bring a fork.}
<image>That looks {unreal|better than mine ever does}.
> a: {You can’t see the kitchen.|The photo doesn’t show the smoke alarm.}
>> c: {Show us the kitchen.|Zoom out.}
>>> a: {Absolutely not.|No.}
<known,cooked>{You cooked?|[a] can COOK?} {Since when.|Call the papers.}
> a: {Since I ran out of money.|Since the place downstairs closed.}
>> c: {I’m proud and a bit frightened.|Is anyone hurt?}
<cooked>Needs more garlic.
> a: {There’s a whole head in it.|There’s more in there than anything else.}
>> c: {And you stopped there?|I said what I said.}
<cooked>Needs more butter.
> a: {There’s a whole block in it.|It’s mostly butter.}
>> c: {So there’s room for two.|I said what I said.}
<image>{That plate!|The plate!} I need it.
> a: A market, years ago. There were six of them.
>> c: {Were?|What happened to the others?}
>>> a: {Me.|Gravity.}
> x: {Never mind the food, yes, the plate.|My gran had those plates.}
<cooked>{I’d eat|I would eat} that {cold|for breakfast|straight from the pan}.
> a: {I did.|Who says I didn’t?}
>> c: {I knew I liked you.|Respect.}
Tell me there was pudding too.
> a: {There was an incident with the pudding.|There was going to be.}
>> c: {What happened to the pudding?|I need to know about the pudding.}
>>> a: {It’s in the garden now.|We don’t talk about it.}
My willpower {saw this and left|didn’t need this}.
> x: {Mine left in January.|Mine never moved in.}
>> cx: {They’re probably having lunch together.|I hope it’s happy.}
Whatever happened to a plain sandwich.
> a: {I had one yesterday.|It’s still here for you.}
>> c: {Good. Which bread?|Don’t tease me.}
What time should we all be there?
> a: {Bring your own chair.|There’s enough for two and a half of you.}
>> c: {I’ll be quick about it.|I’ll be early.}
> x: {Do we bring anything?|What do we bring?}
>> cx: {Napkins.|An appetite and a spare box.}
>>> x: {I’ve got both.|I’ve packed.}
I had cereal for dinner, and now I have to think about that.
> a: {What kind?|Cereal’s fine.}
>> c: {The dusty end of the box.|Two boxes, mixed. There wasn’t enough of either.}
> x: {Same, and I stood up for it.|With a proper spoon, at least?}
>> cx: {With a fork. I don’t want to discuss it.|I had a napkin. I’m not an animal.}
My gran had one rule about this and I’ve forgotten it.
> a: {It was probably “more.”|It’ll come to you when you’re washing up.}
> x: {Mine was “leave it alone.”|Never stir it twice?}
>> cx: {That does sound like her.|That might be it, you know.}
>>> x: {They all had the same one.|You’re welcome. She’d have told me off for telling you.}
I read this out to a sandwich.
> a: {How did it take it?|Was it jealous?}
>> c: {It went quiet.|It’s only cheese. It did its best.}
`),

  pets: b(`
Give [s] a {kiss|treat|scratch} from me.
> a: {Done. [s] wants to know who you are.|Delivered. No thanks were given.}
>> c: {Typical.|Tell [s] I’ll wait.}
> x: {And one from me.|Me too. Get in line.}
{[s] did nothing wrong.|[s] is innocent.}
> a: {We have footage.|There was evidence on the nose.}
>> c: {That could be anybody.|Planted.}
>>> x: {[s] deserves a lawyer.|I’ll represent [s] in court.}
> x: {I’d testify.|I was with [s] all evening.}
>> x: {So was I.|We all were.}
[s] runs that house.
> a: {I just pay for it.|We’ve never pretended otherwise.}
I’d do anything for [s].
> a: {[s] knows. That’s the problem.|[s] would let you.}
>> c: {I’ve made my peace with it.|Worth it.}
<image>{That face!|THE FACE.|Look at those eyes.}
> a: <!news-pet>{That face cost me a chair.|It’s how we lost the sofa.}
>> c: {Money well spent.|Who needs furniture.}
> a: <news-pet>{It worked on me in about a second.|That’s the face that did it.}
>> c: {You never stood a chance.|I’d have gone sooner.}
<pet>{Mine does|Ours does} {this too|exactly the same}. {No idea why.|Every single day.}
> a: {Is there a cure?|Have you found a way to stop it?}
>> c: Cheese.
>>> a: {That made it worse.|We’re out of cheese. That’s how it started.}
> x: <pet>{Ours only does it at four in the morning.|Same here. At four in the morning.}
>> c: {Of course. It’s the law.|That’s when they have the meeting.}
<!kin,!news-pet>How old is [s] now?
> a: {Old enough to know better.|Nobody’s sure. [s] won’t say.}
>> c: {Doesn’t look a day over two.|Still a baby to me.}
<!kin>I’ve known [s] for ten seconds and I’d move house.
> a: {That’s how it starts.|That’s how I ended up here.}
{Zero thoughts.|Not one thought.} Perfect creature.
> a: {There’s one. It’s ham.|One thought. It’s about ham.}
>> c: {It’s a good thought.|I have the ham one too.}
<cat>The cat here is jealous.
> a: {[s] started it.|Tell the cat [s] says hello.}
>> c: {They’re not speaking now.|We’ll need a meeting.}
Who’s a good one?
> a: {It’s under review.|Depends which day you ask.}
{Tell [s] I said hi.|Say hi to [s].}
> a: {Said it. Got one ear.|[s] looked at the wall.}
>> c: {I’ll take it.|More than I usually get.}
Animals know exactly what they’re doing.
> a: {I’ve seen the planning.|And they know we know.}
> x: {Next door’s does it with eye contact.|It’s the eye contact that gets me.}
>> cx: {Never look away first.|You can’t win that.}
>>> x: {I looked away. I live in the kitchen now.|I’ve tried. They don’t blink.}
Who’s in charge there?
> a: {Not me. I’ve got the paperwork and everything.|We had a vote. I lost.}
>> c: {That sounds about right.|It’s the same everywhere.}
This is better than anything on television.
> a: {It’s on all day here.|There’s no off switch, though.}
> x: {When’s the next one?|I’d pay for the extra channel.}
>> cx: {They never tell you in advance.|I’ve cancelled everything else.}
I’d have given in much sooner.
> a: {You don’t know how soon I gave in.|I lasted a minute.}
> x: {There’s no shame in it.|Everybody gives in.}
>> cx: {It’s the ears.|I’ve made my peace with it.}
Next door’s does this and they say it’s being trained.
> a: {It’s working on me.|So am I. I’m nearly there.}
> x: {Trained to do what?|Who’s training who?}
>> cx: {Nobody’s dared to ask.|It’s got them opening the door already.}
>>> x: {That’s how it begins.|Ours skipped straight to the fridge.}
{I’ve shown this to everyone at the bus stop.|Everyone at the bus stop has seen this now.}
> a: {Was the bus late?|What did the bus stop say?}
>> c: {We let one go past.|One man wants to adopt.}
`),

  family: b(`
{So lovely.|This is so sweet.}
> a: {Don’t be fooled. There was shouting earlier.|You should have heard us ten minutes before.}
>> c: {That’s how you know it’s real.|There’s always shouting.}
<aboutkids>Blink and they’re driving.
> a: {Don’t.|I’m not ready for that sentence.}
>> c: {Hide the keys now.|Start saving for the hedge.}
<aboutkids>It goes so fast.
> a: {Not between five and seven in the evening.|Mornings don’t.}
>> c: {No. That hour has never moved.|You’ll miss it. Not today.}
<known>{Give them all|Give everyone} a {hug|squeeze} from us.
> a: {Passed on. One refused.|Done. One of them wriggled.}
>> c: {Let me guess.|I know which one.}
>>> a: {It’s always that one.|Of course it was.}
<known>{That’s|This is} going in the wedding speech.
> a: {There’s a speech?|Whose wedding?}
>> c: {Any wedding. I’ve got a notebook.|I’ll find one. I’ve got a whole notebook.}
>>> x: {I’ve heard bits. Be worried.|I’m in the notebook twice.}
{Bless.|Bless them.|My heart.}
<aboutkids,kids>Ours did the same last week.
> a: {What did you do?|Did it pass?}
>> c: {It’s still going on.|We lay on the floor. All of us.}
<kin>{Runs in the family.|I know where that comes from.}
> a: {Which side?|From which side, exactly?}
>> c: {You know which.|The loud one.}
>>> x: <kin>{It’s not from us.|Not mine.}
<kin>{Why was I not there for this?|Nobody told me about this.}
> a: You were there. You were asleep in the chair.
>> c: I was resting my eyes.
>>> x: <kin>{Loudly.|We heard you resting them.}
> a: We rang you. Twice.
>> c: {It was upstairs.|I was upstairs.}
Not crying. Fine, crying.
> x: {Pass the tissues.|Same. On a bus.}
>> cx: {Somebody say something funny.|We’re all fine here.}
{You couldn’t make it up.|Families, eh.}
> a: {And this was a quiet week.|I’ve stopped trying to explain them.}
>> c: {I’d watch this show.|I want to meet them all.}
> x: {Mine are the same, but louder.|Mine make yours look quiet.}
>> cx: {Louder? How do you sleep?|We should never let them meet.}
> x: {Can I swap for a weekend?|I’d swap for a weekend.}
>> cx: {Bring earplugs.|You’d want yours back by Saturday.}
Every family’s got one.
> a: {We’ve got several.|We think it might be me.}
> x: {If you don’t know who it is, it’s you.|Ours has got their own chair.}
>> cx: {Oh no.|I’m going to have to sit down.}
>>> x: {It happens to somebody every time.|Welcome. It’s not so bad.}
Right, I’m ringing home.
> a: {Say hello from us.|Good luck. Have you eaten first?}
>> c: {It’s engaged.|They want to know what I’ve done.}
> x: {Good idea. So am I.|Let us know how it goes.}
>> cx: {Forty minutes. I said six words.|They’re all fine. The tap isn’t.}
Is there a spare chair at that table?
> a: {There’s a stool. It wobbles.|There’s always one more.}
>> c: {I’ll bring my own cushion.|I’ll be quiet.}
> x: {I asked first.|We could share.}
>> cx: {Half each. I’ll take the edge.|Somebody can have my knee.}
How many of you are there?
> a: {It depends who’s asking.|We stopped counting at the last wedding.}
>> c: {It sounds like a lot of coats.|I’d have guessed more.}
You’ll all be telling this one for years.
> a: {My version’s the right one, for the record.|We’re already arguing about how it went.}
> x: {It gets bigger every time.|By next year there’ll be a horse in it.}
>> cx: {There’s always a horse in the end.|I’d believe it.}
>>> x: {Ours has got a boat now.|My aunt adds the horse.}
`),

  work: b(`
{Hang in there.|You’ve got this.}
> a: By one hand.
>> c: {One’s enough.|That’s still a hand.}
{I could never|I couldn’t} do your job. {Respect.|}
> a: {Neither can I, some days.|I’m not sure I can.}
>> c: {Nobody’s noticed.|You hide it well.}
{Quit.|Hand in your notice.} Open a goat farm with me.
> a: How many goats?
>> c: {Four to start with.|I’ve priced up four.}
>>> a: {Do they come with names?|Names?}
>>>> c: {One’s called Kevin. That’s not negotiable.|I’ve named one after you.}
> a: What do we know about goats?
>> c: {They eat hedges.|Nothing. There’s a book.}
>>> x: {I’d like to invest.|Count me in. I’ve got a hedge.}
> x: {Is there room for one more?|I can drive a tractor. Sort of.}
>> c: {How are you with hedges?|You’re in. Bring boots.}
>> x: {There’s always room on a goat farm.|You’re hired. I’m also just a goat.}
{They don’t|They do not} deserve you.
> a: {Put that in writing.|Can you tell them that?}
>> c: {With pleasure. Loudly?|Who do I address it to?}
<coworker>{I was right there.|I saw the whole thing.}
> a: {And you said nothing.|Then you’re a witness.}
>> c: {I was eating my lunch.|I’ll deny it.}
<coworker>Your turn to buy the coffee.
> a: {I bought it last time.|I bought it yesterday.}
>> c: {That was tea.|That was Tuesday.}
>> x: <coworker>{Two sugars.|While you’re there, one for me.}
<coworker>We don’t talk about what happened today.
> a: {Nothing happened today.|What happened today?}
>> c: {Exactly.|Good answer.}
>>> x: {Now I have to know.|WHAT happened today?}
<boss>Same everywhere, it turns out.
> a: {Even there?|That’s either comforting or terrible.}
>> c: {Bit of both. We’ve got a laminated sign about it.|We had a meeting about it. Then another one.}
Put that on your CV.
> a: {Under “skills”?|It’s the only thing on there.}
>> c: {In bold.|Skills, languages, that.}
<weekday,!fri>Is it Friday yet?
> a: {Don’t look at the calendar.|I keep checking.}
>> x: {It’s in here somewhere.|Somebody check behind the sofa.}
> x: {Don’t. I looked. It isn’t.|Not here either.}
>> cx: {Somebody must have moved it.|I’ll look again in an hour.}
{They’d fall apart|That place would collapse} without you.
> a: {It’s collapsing with me.|It’s doing that anyway.}
>> c: {Slower, though.|Imagine it without.}
{I felt this in my back.|My shoulders went up reading this.}
> x: {Drop them. Go on.|Mine too. Everyone, shoulders.}
>> c: {Oh, that’s so much better.|They’ve gone up again.}
>> x: {Oh. They were up by my ears.|That’s better.}
Is there a chair at your place that nobody’s allowed to sit in?
> a: {There’s a mug like that.|There’s one. We lost a good man to it.}
> x: {There’s one at every place.|Ours has a cushion on it.}
>> cx: {I sat in it on my first day.|Whose is it, though?}
>>> x: {Nobody remembers. We just know.|Somebody who left years ago.}
They’re lucky it’s you.
> a: {I’ll tell them. They’ll ask who you are.|I’ll read that out at the next meeting.}
>> c: {Say it came from high up.|Tell them a stranger said so.}
Everything’s held together by one person and a stapler.
> a: {The stapler’s gone missing.|You’ve met us, then.}
> x: {And the stapler’s borrowed.|Ours is off this week. The person, not the stapler.}
>> cx: {How are you all coping?|Who’s got the stapler?}
>>> x: {There’s tape on everything.|We don’t ask.}
`),

  exercise: b(`
{Look at you!|Go [a]!}
> a: {I had to lie down after.|You didn’t see the end of it.}
>> c: {That’s part of it.|Lying down counts.}
{Proud of you.|Keep going!}
> a: <18+>{My legs have asked me to stop.|My knees would like a word.}
>> c: {Don’t let them vote.|Never negotiate with them.}
{I got tired|I’m out of breath} just reading this.
> a: {That’s your cardio done.|Good. That counts.}
>> c: {I’ll feel it in the morning.|Booking tomorrow off.}
> x: {Had to sit down. I was already sitting.|Same, and I’m in bed.}
>> c: {We should be proud of ourselves.|Same time next week?}
>> x: {Stay there. Recover.|Drink some water.}
<known,near>{Wait for me next time.|I’m coming next week. I mean it this time.}
> a: You said that in spring.
>> c: I was buying the shoes.
>>> a: {And where are the shoes?|Have they been outside?}
>>>> c: {They’ve seen the hallway.|In the box. They’re beautiful.}
> a: Seven o’clock, by the gate.
>> c: {There’s a seven in the morning?|In the MORNING?}
>>> a: {It’s the one with the birds.|There is. It’s horrible.}
Don’t forget to stretch.
> a: I made a noise getting off the sofa.
>> c: {We all make the noise now.|Was it the long one?}
>>> x: {I make it sitting down as well.|The noise is free.}
> x: {Nobody stretches. We all just say it.|I stretched once. I’m still recovering.}
>> cx: I reached for the remote. Does that count?
{How do you stay motivated?|What’s your secret?} Is it snacks?
> a: {It’s snacks.|There’s a bakery at the end.}
>> c: {Finally, a plan I can follow.|Now I understand.}
Next stop, the world record.
> a: {For slowest?|They’d have to invent the category.}
>> c: {I’d buy a ticket.|Somebody has to be first.}
<18+>{My knees hurt in sympathy.|My legs ache just thinking about it.}
> a: {Mine have filed a complaint.|Mine aren’t speaking to me.}
>> c: {Put them up on something.|Give them a biscuit.}
<near>I saw somebody run past earlier. Was that you?
> a: Was the person swearing?
>> c: {At a pigeon.|Quite a lot.}
>>> a: {That was me.|Then yes.}
{The first five minutes are the worst.|It gets easier, they say.}
> a: {Who says that?|Who are “they”?}
>> c: {People with good knees.|Nobody who’s tried it.}
{You’ve earned a proper dinner.|Somebody get this person a biscuit.}
> a: {I’ve already had it.|I had two. One for each leg.}
>> c: {As you should.|That’s how it works.}
I put my shoes on after this. Then I sat down.
> a: {That’s the hardest part done.|Shoes count.}
>> c: {They’re still on.|They look good from here.}
> x: {I’ve got as far as socks.|Same, but I took them off again.}
>> cx: {There’s always the other foot.|One thing at a time.}
>>> x: {I’ll do the other one after a rest.|Nobody rush me.}
My phone says I’ve done nine steps today.
> a: {One more and you’re in double figures.|Save some for tomorrow.}
> x: {Show-off.|I left mine on the table. It says none.}
>> cx: {It counts if you wave it.|I went to the fridge and back.}
I might actually try this.
> a: {Start small. Smaller than that.|Do it before you think about it.}
>> c: {I’ll let you know. Don’t wait up.|I’ve written it on a list.}
> x: {Go on, then. You first.|I said that last year.}
>> cx: {I’m just finishing this biscuit.|Next week. Definitely.}
`),

  hobby: b(`
<known>{This is|That’s} so [a].
> a: {I don’t know what you mean.|I’m a mystery, actually.}
>> c: {You’ve never been a mystery.|You’re an open window.}
{Teach me!|I want to learn.}
> a: {First rule: don’t buy anything yet.|Lesson one: buy nothing for a month.}
>> c: {I’ve already bought something.|Does second-hand count?}
>>> a: {And so it begins.|That was quick.}
<!parenting>How long have you been into [s]?
> a: {Long enough to know better.|Since before I could afford it.}
>> c: {So, too late to stop.|No way back, then.}
<known,!parenting>{You and your|Always the} [s].
> a: I tried to stop once. It was a long afternoon.
>> c: {We remember.|You rang me four times.}
> a: {There are worse things.|I could be into boats.}
>> c: {Give it time.|I’ve seen the cupboard. Are there?}
<!parenting>Tried [s] once. Never again.
> a: {What happened?|You can’t leave it there.}
>> c: I was asked to leave. Politely.
>>> a: {By who?|How does that even happen?}
>>>> c: {Everyone, by the end.|It takes commitment.}
> x: {I lasted a weekend.|Same. One weekend.}
>> cx: {I’ve still got all the gear.|And the gear?}
>>> x: {Mine’s holding a door open.|It makes a nice coat stand.}
<known,near>{Same time|You going} next week?
> a: <18+>{If my back lets me.|Wouldn’t miss it.}
>> c: {I’ll bring the flask.|I’ll save you a seat.}
<!parenting>My uncle’s {obsessed with|mad about} [s] too.
> a: Does it take up a whole room there as well?
>> c: {It has its own room. He doesn’t.|Two rooms and the stairs.}
> a: {Tell him I said hello.|He sounds like a sensible man.}
{Where do you|How do you} find the time?
> a: I’ve stopped doing the dishes.
>> x: <spouseof>{We noticed.|I can confirm this.}
>> c: {Smart.|They’ll still be there.}
> a: It’s in the hours marked “sleep.”
<known>{More of this please.|Post more of these.}
> a: Careful. I’ve got a whole folder.
>> c: {Release the folder.|We want the folder.}
>>> x: {No. Not the folder.|I’ve seen the folder. Pace yourselves.}
<into>{Finally, somebody who understands.|There are two of us!}
> a: {I knew it. I could tell.|We should do something about that.}
>> c: {I’ve been alone with this for years.|My family will be so relieved.}
You make it sound easy.
> a: {That was the third try.|You weren’t here for the first go.}
>> c: {What happened before that?|Tell us about the first one.}
>>> a: {There were witnesses, sadly.|We’re not discussing it.}
{This is oddly soothing.|I could read about this all day.}
> a: {I could talk about it all day. Ask anyone.|Careful, I’ll take that literally.}
>> c: {Start at the beginning.|I’ve got nowhere to be.}
> x: {I don’t even do it and I feel calmer.|Same. I’ve no idea what any of it means.}
>> x: {That’s the best way.|Don’t look it up. It’ll cost you.}
Is it too late to start?
> a: {It’s too late to stop, that’s the problem.|The starting’s easy.}
>> c: {That’s what worries me.|I’ve just looked up the prices.}
> x: {I started last month. Send help.|Never. My neighbour was eighty.}
>> cx: {And how’s it going?|That’s all I needed to hear.}
>>> x: {It’s taken over the kitchen.|Badly. It’s wonderful.}
I don’t understand a word of this and I’m delighted.
> a: {Half of us don’t either.|That’s how I felt for the first year.}
> x: {I looked it up. It didn’t help.|Same. I’m just nodding.}
>> cx: {Nod slower. They’ll think we know.|It’s nicer not knowing.}
Somebody in my building does this. We never see them.
> a: {That sounds right.|They’re happy, don’t worry.}
> x: {Is it me?|Knock. They’ll talk for an hour.}
>> cx: {Third floor?|I’ve left a note under the door.}
Does it ever go wrong?
> a: {Mostly when somebody’s watching.|Ask my ceiling.}
> x: {That’s most of it, from what I hear.|You should see mine.}
>> cx: {Then I’d be very good at it.|I feel better already.}
`),

  travel: b(`
{Jealous!|So jealous.|Take me with you.}
> a: {There’s room in the suitcase.|Get in the suitcase.}
>> c: {Is it the big one?|I’ve folded myself already.}
>>> a: {You’ll share with the shoes.|Elbows in.}
I LOVE [s]. Go to the market early.
> a: How early?
>> c: {When it still feels like a mistake.|Before the gulls.}
I love [s]. Eat everything.
> a: {I’m way ahead of you.|Second day and I can’t do my coat up.}
>> c: {That’s the spirit.|Good. Keep going.}
How’s the weather there?
> a: <trip,rain>{Raining. I’ve bought a hat.|Wet. The locals say it’s good for the rice.}
>> c: {Photo of the hat.|Pretend it’s atmosphere.}
> a: <trip,sunny>{Too nice. I’ve stopped telling people at home.|Ridiculous. I’ve gone pink.}
>> c: {Bring some back.|Don’t tell me either.}
> a: <trip,!rain,!sunny>{There’s some of it.|Grey, but a good grey.}
> a: <!trip>{We’re home already. It was lovely.|Back home now. I miss it, whatever it was.}
>> c: {Already?|That went fast.}
{We went|I went} to [s] years ago. {Still think about the food.|Got sunburnt in the shade.}
> a: {Where did you eat?|Any tips?}
>> c: {A place with no sign. A man waved us in.|Somewhere down some steps. That’s all I’ve got.}
>>> a: {There are a lot of steps here.|I think I’ve found it.}
<!image>Photos please!
> a: There are three hundred. Mostly of one door.
>> c: {Good door?|I’d like to see the door.}
>>> a: {Excellent door.|It’s a very good door.}
<image>More photos!!
> a: {The rest are all of my thumb.|I’ve got forty more and they’re all this one.}
>> c: {I’ll take them.|Send the lot.}
Skip the big museum. Trust me.
> a: {I’m in the big museum.|Too late. I’m on the third floor of it.}
>> c: {How is it?|Run.}
>>> a: {There’s a lot of spoons.|It’s big.}
<known>Bring me something.
> a: {A magnet?|What do you want?}
>> c: {Not a magnet.|A spoon. Or nothing. Surprise me.}
{Safe travels!|Travel well!}
Adding it straight to the list.
> x: {How long’s the list?|Mine’s just this and one island.}
>> cx: {Longer than the money.|It’s two pages now.}
What’s the best thing you’ve eaten so far?
> a: {Something on a stick. I didn’t ask.|Bread. Just bread.}
>> c: {That’s the right way to do it.|I’m sold.}
I’ve got the map open now.
> a: {Start at the station and get lost.|Look for the blue bit.}
>> c: {I’m lost already.|Found it. I think.}
> x: {Me too. It’s further than I thought.|I’ve been looking at it for an hour.}
>> cx: {There’s an island with nothing on it.|I’ve planned a whole life there.}
>>> x: {I saw the island. I want the island.|Leave me a room.}
Did you remember the charger?
> a: {No.|I brought three. None of them fit.}
> x: {Nobody ever remembers the charger.|I’m still looking for mine from last summer.}
>> cx: {It’s in the hotel drawer. It always is.|I’ve got yours. Sorry.}
`),

  recommendation: b(`
{Adding it to the list.|Noted.}
> a: {Is it a real list?|How long is the list?}
>> c: {It’s the back of an envelope.|It’s on the fridge. It goes back years.}
{Can confirm.|Seconded.}
> a: {See? Two of us.|That’s basically science.}
> x: {Thirded.|Make it three.}
>> x: {Four now. We’re a movement.|And me. Four.}
Tried it. It was fine. Don’t shout at me.
> a: {FINE?|Fine?}
>> c: {I knew you’d shout.|Good, then. It was good.}
Tried it. You were right.
> a: {I’d like that in writing.|Say it again, slowly.}
>> c: {Once is all you get.|No.}
<known>{You always|[a], you always} know the good stuff.
> a: {It’s my one skill.|I’ve made all the mistakes first.}
Not for me, but I’m glad you’re happy.
> a: {More for me.|Your loss.}
>> c: {I’ll live.|Enjoy it.}
> x: {You haven’t given it a chance.|That’s what I said. Look at me now.}
>> cx: {I gave it an afternoon.|Go on then. Once.}
>>> x: {That’s all it takes.|See you back here on Sunday.}
{Is it really that good?|Be honest, is it worth it?}
> a: {I’ve told my dentist about it.|I went back the next day.}
>> c: {Fine. You’ve got me.|If it’s bad I’m sending you the bill.}
> x: {Yes. Sorry.|I was the same. Then I tried it.}
>> c: {Right. Where do I start?|That’s what I was afraid of.}
>> x: {They never tell you what it does to your Saturdays.|We were all the same once.}
{My cousin has been telling me this for years.|You’re the third person to tell me this.}
> a: {Then it’s time.|Third time’s the one.}
>> c: {Fine. Saturday.|I was hoping to hold out.}
What if I hate it?
> a: {You won’t.|Nobody’s hated it yet.}
>> c: {That’s what they said about olives.|I’ll hold you to that.}
Is it any good for people with no patience?
> a: {Better, if anything.|It worked on me, and I’ve got none.}
>> c: {Right. I’m in.|You’ve sold it.}
> x: {I lasted ten minutes. Then I got it.|Asking for all of us.}
>> cx: {Ten’s a lot.|I’ll have a go and report back.}
I’m only doing this because a stranger told me to.
> a: {That’s how I got here too.|No refunds.}
> x: {Best reason there is.|That’s how I ended up with a canoe.}
>> cx: {Do you use it?|I’ve no regrets so far.}
>>> x: {It’s in the hall. We walk round it.|Give it a week.}
I told my neighbour about this and now she won’t stop.
> a: {Welcome to my side of the wall.|It takes some people like that.}
>> c: {She’s bought two.|She’s telling the postman now.}
`),

  nostalgia: b(`
{I’d forgotten all about that.|That takes me back.}
> a: {It came back to me in the shower.|It came to me in the bath.}
>> c: {That’s where everything’s kept.|What else is in there?}
> x: {Same. And now I can smell it.|And now I can smell it.}
>> c: {I’d managed to forget the smell.|Me too. It’s on my hands, I swear.}
>> x: {I can hear it.|Where does it all go in between?}
<18+>{Those were the days.|Simpler times.} Or we were just young.
> a: <18+>It was the knees. We had knees.
>> c: {I miss the knees.|We did so much with them.}
> a: {We were just young.|Bit of both.}
> x: {It was cold, too. We forget it was cold.|Both. And it was freezing.}
>> x: {We had the one heater.|Nobody writes songs about the cold.}
> x: My aunt says it was mostly washing.
>> x: {Aunts remember the washing.|It’s still mostly washing.}
>>> x: {Nobody writes songs about it.|Mine’s on the line right now.}
<18+,parentAlive>My mum has a whole box from back then in the attic.
> a: {Guard that box.|Don’t let her throw it out.}
>> c: {She’s offered it to me every year since I left home.|I’m not allowed to touch the box.}
<18+>{Now I|Great, now I} feel old.
> a: Join us. There are chairs.
>> c: {With backs?|Good. I need one with a back.}
> x: {We’re over here, by the radiator.|Welcome. Nobody can hear the doorbell.}
>> x: {What?|Is somebody at the door?}
<18+,school>Remember Mr {Novak|Silva|Baker}?
> a: The one with the whistle?
>> c: {I still stand up straight when I hear one.|He’s retired. I hope the whistle is too.}
>>> x: <school>{I saw him in a supermarket. I hid.|Saw him last year. He remembered my handwriting.}
<18+,school>We were menaces.
> a: {Speak for yourself.|You were. I was led astray.}
>> c: You drew the map.
>>> a: {It was a good map.|And it’s still accurate.}
<schoolkids>My kids don’t believe me when I tell them.
> a: {Nobody’s do.|Show them a photo.}
>> c: {They asked if the world was black and white then.|They asked where the sound was.}
{Nobody remembers this but us.|I thought I was the only one who remembered.}
> a: {There are dozens of us.|We should have badges.}
>> c: {We’re not that old.|I’d wear it.}
> x: {I remember. I was very small and very bored.|Me too. I’ve been trying to explain it for years.}
>> cx: {That’s how you know it was real.|You had to be there.}
{You’ve unlocked something here.|I haven’t thought about that in years.}
> a: {Sorry. Or you’re welcome.|It happened to me in a queue.}
>> c: {Bit of both.|I had to put the kettle on.}
<18+>{It was a different world.|Another life, that was.}
> a: {Same one, with worse shoes.|It had fewer buttons.}
>> c: {And better bread.|And longer summers.}
> x: {It smelled different, too.|It’s still in there somewhere.}
<18+>What I’d give for one more afternoon back then.
> a: {Just the afternoon. Not the haircut.|With the knees I had.}
>> c: {Deal.|Where do I sign?}
My hands remembered this before I did.
> a: {Mine too. I reached for it.|It’s all still in there.}
> x: {Mine did the little movement.|Hands never forget. Mine still look for a coin.}
>> cx: {I’ve just done it as well.|What else do they know?}
Somewhere there’s a drawer with all of this in it.
> a: {Don’t open it. You’ll lose a whole day.|It’s at my aunt’s. She won’t let us near it.}
> x: {With a key that doesn’t fit anything.|I’ve got that drawer. It sticks.}
>> cx: {And one glove.|Every house has it.}
>>> x: {And a battery nobody trusts.|Leave it shut. Trust me.}
<18+>Ours was brown.
> a: {Everything was brown.|Of course it was.}
> x: {Ours was orange. We thought we were something.|Everybody’s was brown.}
>> cx: {Who chose all that brown?|It hid the gravy.}
`),

  reflection: b(`
{Sending love.|Big hug.}
> a: {Got it. Thank you.|That helped, thank you.}
<known>{Here if you need me.|My door’s always open.}
> a: {I might take you up on that.|I know. It means a lot.}
>> c: {Any time. I mean any time.|The kettle’s on.}
{Beautifully said.|I needed to read that.}
> a: {I nearly didn’t post it.|I deleted it twice first.}
>> c: {I’m glad it’s here.|Glad it got through.}
Same here lately. You’re not the only one.
> a: {How are you now?|Are you all right?}
>> c: {Better. I walk a lot. It’s boring and it works.|Mostly. Some Sundays are long.}
>>> a: {Thank you for telling me.|It’s always the Sundays.}
> x: {Three of us, then.|Me as well. Nice to see you both here.}
>> cx: {It’s a bigger room than you’d think.|Pull up a chair.}
<known,near>Fancy a walk?
> a: {Tomorrow?|Yes. A slow one.}
>> c: {I’ll bring something hot in a flask.|I’ll come by after ten.}
{Saving this one.|Keeping this.}
Well, now I’m looking out of the window.
> a: {What can you see?|Anything good out there?}
>> c: A man carrying a chair.
>>> a: {I hope he gets there.|Good. Where’s he taking it?}
>> c: {Two pigeons. They’re not speaking.|Somebody’s washing. Mostly socks.}
> x: {Same here. Long red light.|Same window, different bus.}
>> x: {Everybody wave.|I’m three stops behind you.}
>>> x: {Waving.|I saw you. You looked nice.}
{Read it slowly.|I read this twice, slowly.}
> a: {That’s how I wrote it.|Thank you. I wasn’t sure about it.}
> x: {It’s better the second time.|Me too. Then I put the phone down for a bit.}
>> c: {It stays with you, doesn’t it.|I’ve just been back for a third.}
I’m going to sit with this one for a bit.
> a: {Take as long as you like.|I’ve been sitting with it since Sunday.}
> x: {Budge up.|Take your time. We’re all doing it.}
>> cx: {It’s nice when nobody talks.|There’s room.}
You’ve put into words what I’ve been walking round with.
> a: {I walked round with it for a while as well.|It took me about a month.}
>> c: {Thank you for getting it down.|It’s lighter now. Strange how that works.}
> x: {Same. I thought it was just the weather.|There must be a lot of us walking round.}
>> cx: {We should nod at each other.|It was a bit the weather.}
>>> x: {I’ll be the one in the green coat.|I’ll nod first.}
My gran used to say something like this, but shorter.
> a: {Go on, what did she say?|I’d like the short version.}
>> c: {“Well, there it is.”|“Eat something and see.”}
> x: {Mine just used to sigh.|They got it down to about four words.}
>> cx: {That covers it.|I miss that.}
`),

  random: b(`
{Sorry, what?|Are you okay?}
> a: {Read it again.|I’ve said what I said.}
>> c: {I’ve read it three times.|I did. It got worse.}
>>> x: {Made sense to me.|I understood immediately and that worries me.}
> x: {Perfectly clear from here.|Don’t ask. Just go with it.}
>> cx: {That’s what frightens me.|I’m trying.}
I think about this a lot.
> a: {Where did you get to?|Any progress?}
>> c: {I had it, around three in the morning. I didn’t write it down.|I fell asleep at the important bit.}
> x: {We need a phone line for this.|How many of us are there?}
>> x: {Enough for a table.|At least four. I’ve met one.}
<known,night>{Go to bed.|Please sleep.}
> a: <night>{You’re up too.|You first.}
>> c: {That’s different.|I’m supervising.}
> a: <!night>{I slept on it. I still think so.|I did. I dreamt about it.}
Honestly? {Fair point.|Valid.}
> a: {I had a whole argument ready.|I was expecting a fight.}
>> c: {Do it anyway, I’ve got time.|Save it for Thursday.}
{I have questions.|So many questions.}
> a: {One at a time.|I’ll take one question.}
>> c: {Why.|Who let you near a keyboard?}
>>> a: {Next.|No further questions.}
> x: {Get in line.|I had four. Now I’ve got six.}
>> x: {Pool them.|I’ve got answers but they’re worse.}
>>> x: {We’ll need a bigger notebook.|Let’s hear them. No. Let’s not.}
{Delete this.|Take this down.} {Actually no, leave it.|Too true.}
> a: {It’s evidence now.|It’s staying up.}
Science needs you.
> a: {Science has my number.|Science blocked me.}
>> c: {Their loss.|You did ring at night.}
Write a book.
> a: {Page one’s done. It’s this.|It’d be a short one.}
>> c: {I’d read it on the bus.|Short ones sell.}
I ran this past a sensible person. They’ve gone for a walk.
> a: {Did they say when they’d be back?|Good. They needed one.}
>> c: {They took a coat.|They didn’t look back.}
> x: {Mine said “no” and left the room.|You know a sensible person?}
>> cx: {I did until today.|They’re getting harder to find.}
What were you doing when this came to you?
> a: {Nothing. That’s the trouble.|Waiting for toast.}
>> c: {That’ll do it.|I knew it.}
I read this to a pigeon. It left.
> a: {It’ll be telling the others.|Pigeons aren’t ready.}
> x: {It’s here now. It looks shaken.|They come back when they’ve thought about it.}
>> cx: {Give it a crumb.|Tell it I’m sorry.}
>>> x: {It’s asking for you.|It’s having a sit down on the ledge.}
My brain just sat down.
> a: {Mine never got up.|Give it a biscuit.}
> x: {Leave it. It’ll get up when it’s ready.|Mine’s been sitting since lunch.}
>> cx: {It’s asked for a blanket.|It’s taken its shoes off.}
`),

  article: b(`
Only read the headline. I have strong views.
> a: {That’s how it’s done.|The headline is the best part.}
>> x: I read to the end. It’s mostly adverts.
>>> c: {So I was right.|Thank you for your service.}
> x: {I read the first line as well. I’m basically an expert.|I read it all. You missed nothing.}
>> c: {I knew it.|That’s all I needed to hear.}
>> x: {Then we’re agreed.|There’s an “all”?}
{Interesting.|Good read.}
Not convinced. {Who funds this.|My gran could have told them that.}
> a: {Did you read it?|You haven’t read it.}
>> c: {I read the shape of it.|I’ve read enough.}
> x: {Here we go.|You only read the headline, didn’t you.}
> x: I know somebody who works there. No comment.
>> cx: {That’s a comment.|Go on.}
>>> x: {I’ve said too much.|They have very good biscuits. That’s all.}
{Sending this to|Forwarding to} my whole family.
> a: {Say it came from you.|Leave my name out of it.}
>> c: {Too late. My aunt has questions.|They’re typing. All of them.}
{This explains a lot.|Well, that explains my week.}
> x: {Mine too, unfortunately.|It explains my neighbour.}
{I clicked. Twenty minutes gone.|That was meant to be a quick look.}
> a: {I did warn you.|Same. My tea’s cold.}
>> c: {Worth it, though.|You could have warned me louder.}
> x: {There are links at the bottom as well. Don’t.|I’m on the third one now.}
>> c: {I’ve already clicked one.|Tell my family I was happy.}
>> x: {Too late.|Save yourself.}
Is there a short version?
> a: {It’s complicated.|The short version is “hm.”}
>> c: {Perfect, thanks.|I’ll take it.}
> x: {Yes: no.|It’s worse than you think, but slowly.}
>> cx: {That’ll do.|That’s all I needed.}
{There’s a man at our café who’s been saying this for years.|My neighbour’s been saying this for years.}
> a: {And nobody listened.|Somebody should have listened.}
>> c: {We’ll never hear the end of it.|I’m not passing that on.}
{I’ll read it properly later.|Saving it for the weekend.} I won’t.
> a: {I’ve got forty of those open.|It’ll wait. They all wait.}
>> c: {They’re a kind of furniture now.|One day. All of them.}
I read it out loud and the whole room sighed.
> a: {At the facts or at you?|Same here.}
> x: {A good sigh or a bad one?|Ours just looked at the floor.}
>> cx: {It started well.|Long. With a head shake.}
My neighbour’s printed this out and underlined it.
> a: {Which bit?|All of it?}
>> c: {The date.|Everything but the ending.}
> x: {Mine cuts them out and posts them to me.|With a ruler?}
>> cx: {You’ve got to respect it.|They mean well.}
>>> x: {I’ve got a folder of them.|There’s one through the door every Monday.}
`),

  meme: b(`
{ME.|This is me.|Called out.}
> a: <known>I thought of you straight away.
>> c: {Rude. Correct.|I’m choosing to be flattered.}
> x: {Excuse me, this is me.|No, me.}
>> cx: {There’s room for both of us in there.|We’ll share.}
>>> x: {Move up, then.|I’ll take the left side.}
{I’m deceased.|Goodbye.}
> x: {They were so young.|We’ll remember them fondly.}
>> x: {Dibs on the good chair.|Who gets the plants?}
>>> x: {It’s in the will.|Not you.}
{Why is this|How is this} so accurate.
> x: {They’ve got a camera in my house.|Somebody’s been watching us.}
>> cx: {Wave.|I hope they like soup.}
>>> x: {I’ve started tidying up for them.|They’ve seen things.}
Sent this to the whole family. No reply.
> a: {They’re discussing you.|They know.}
>> c: {There’s a second group without me, isn’t there.|It’s gone very quiet.}
> x: {Give it till Sunday lunch.|Mine sent back a thumb.}
{I feel seen.|I feel attacked.|Personally attacked.}
> a: {It wasn’t about you. It was a bit about you.|With love.}
>> c: {I knew it.|My lawyer will be in touch.}
{Saving this for|Keeping this for} {Monday|emergencies}.
Whoever made this lives in my kitchen.
> a: {They get about.|Do they pay for anything?}
> x: {Mine too. It’s getting full.|Ask them to do the dishes.}
>> cx: {They only watch.|They’ve eaten the good cheese.}
>>> x: {That explains the cheese.|Leave them a note.}
I’ve been laughing at this for a worrying amount of time.
> a: {Drink some water.|Should we ring somebody?}
>> c: {It comes in waves.|I’m down to a wheeze.}
> x: {It passes. Then you look at it again.|Don’t look at it again.}
>> cx: {I looked again.|I can still see it with my eyes shut.}
My gran sent me this. Printed out. In an envelope.
> a: {She got there before me, then.|Tell her she’s got taste.}
> x: {Mine cuts hers out of the paper.|Frame it.}
>> cx: {There was money in with it.|It’s on the fridge already.}
`),

  local: b(`
<!kin>{Whereabouts?|Is this near the bridge?}
> a: {By the place that used to be a bank.|Behind the old cinema.}
>> c: It used to be a shoe shop before that.
>>> x: <near>{It was a better shoe shop.|Everything used to be a shoe shop.}
> x: <near>{Near enough. You can hear it from the bridge.|Two streets up. Follow the scaffolding.}
<near>{Went past yesterday.|Walked past yesterday.} Didn’t notice a thing.
> a: {You walk with your eyes shut.|It’s right there.}
>> c: {I look at my feet.|I was carrying something.}
<near>{The whole building knows.|I’ve told three people already.}
> a: {How?|That was quick.}
>> c: {I stood in the bakery for two minutes.|The stairs. Everything’s on the stairs.}
>>> x: <near>{I heard it at the chemist’s.|That’s where I got it.}
<!near>Nothing like this happens here.
> a: We had a goose in the post office once.
>> c: {I want to hear about the goose.|Was it posting something?}
>>> a: {It queued. It was very polite.|It waited its turn. That’s all anyone knows.}
> a: {Come and stay. It’s quiet by nine.|Don’t move here, there’s no parking.}
{Only there.|This could only happen there.}
> a: {Honestly, yes.|I wouldn’t live anywhere else.}
> x: {You haven’t seen our high street.|We’ve got one just like it.}
>> cx: {Every town’s got one.|Prove it.}
>>> x: {I’ll get my coat and take a photo.|Ours has a hat.}
<!near>{I’d go just for this.|Is it worth a visit?}
> a: {For an afternoon. Bring a jumper.|Come on a market day.}
>> c: {When’s market day?|Is there somewhere to sit?}
>>> a: {It depends who you ask.|There’s a wall.}
{This is why I love that place.|Never change, all of you.}
> a: {We couldn’t if we tried.|It’s the only way we know.}
<!near>Is the bakery still there?
> a: Still there. Still shut when you need it.
>> c: {Good. Some things should stay the same.|I’d be worried if it opened.}
> a: {It’s a phone shop now. I’m sorry.|It sells phone covers now.}
>> c: {I need to sit down.|Nobody asked me about this.}
{Somebody ought to write these down.|This should be in the paper.}
> a: {The paper’s one man, and he was there.|There’s a notebook in the café.}
>> c: {I’d subscribe.|Put me down for a copy.}
> x: {It’d be front page where I live.|We’ve had worse on page two.}
>> cx: {What was on page one?|I’d move there for the paper alone.}
I can picture the exact street.
> a: {You’ve probably put the lamp post in the wrong place.|There’s a bin on the corner. Did you get the bin?}
>> c: {I’ve moved it.|I’d put a tree there as well.}
> x: {So can I, and I’ve never been.|There’s a cat in the window in mine.}
>> cx: {There’s always a cat.|We must be thinking of the same one.}
I’ve lived somewhere like this. You never really leave.
> a: {You’d find it all the same. The bench has moved.|We kept your mug.}
> x: {They still ask after me at the butcher’s.|I tried. My post still goes there.}
>> cx: {They’ll be keeping it for you.|I dream about the bus stop.}
>>> x: {It’s got a roof now.|I went back once. Everybody waved.}
I’ll always stop for the local news.
> a: {There’s more where that came from. It’s all small.|This is the big one this month.}
> x: {I’d read a whole paper of this.|I read ours before the big one.}
>> cx: {With a page for lost gloves.|I’d do the crossword.}
Ours is the same, with worse parking.
> a: {You haven’t seen our parking.|Nobody’s is worse.}
>> c: {A man lives in one of the spaces.|We’ve got a cone with a name.}
Who do I speak to about moving there?
> a: {Stand by the fountain and look lost.|There’s a man. He’s on his lunch.}
>> c: {I can do that.|I’ll wait.}
> x: {There’s a list. I’m on it.|Get in line.}
>> cx: {How long is it?|I’ve brought a chair.}
`),

  project: b(`
{Keep going!|You’re so close.|Don’t stop now.}
> a: I’ve been close since spring.
>> c: {Which spring?|Spring’s coming round again.}
> a: {I’m on my second wind. It’s mostly wind.|I’ve told too many people to stop.}
{How’s|How is} it {going|coming along}?
> a: There’s a pile now. Two piles.
>> c: What’s in the second one?
>>> a: {The first one, mostly.|Things I can’t identify.}
> a: {It’s worse. That means it’s working.|I’ve found out what the long screws were for.}
>> c: {Is that how it works?|I admire the calm.}
<near,!spouseof>Want help? I’ll bring a drill.
> a: {Is it my drill?|Is that the drill you borrowed?}
>> c: {We don’t need to talk about whose drill it is.|It’s a drill. Let’s not use labels.}
>>> a: {Saturday. With the drill.|Bring my drill home, [c].}
{Couldn’t be me.|I’d have stopped on day two.}
> a: {I quit most evenings.|I did. Then I felt bad.}
>> c: {And yet here you are.|That still counts as going.}
What will you do when it’s finished?
> a: {That’s never come up.|“Finished.” I like that.}
>> c: {Sorry. Didn’t mean to frighten you.|Forget I asked.}
> x: {Nobody’s ever got that far.|Start again from the other end.}
>> c: {That’s a comfort, actually.|I’ll stop asking.}
>> x: {My cousin did. He was very quiet for a week.|There’s always another end.}
How long did you think it would take?
> a: {A weekend.|Two weekends. That was the plan.}
>> c: {Which year?|It’s always a weekend.}
{My uncle started one of those.|My neighbour started one of those.}
> a: {How did it turn out?|And?}
>> c: {We don’t bring it up.|There’s a sheet over it.}
>>> a: {I’ve got a sheet ready.|That’s not the answer I wanted.}
> x: {So did mine. Same ending?|Everybody’s got one of those.}
>> cx: {It’s in the garage, with the others.|We don’t bring it up.}
{Do you need anything?|Is there anything you’re short of?}
> a: {Patience, mostly.|Time. And an adult.}
>> c: {I’m out of that myself.|Can’t help you there. I’ve got biscuits.}
Show us {the worst bit|the bit you’re proud of}.
> a: {It’s the same bit.|I’m standing in front of it.}
>> c: {Step aside.|I knew it.}
<!image>We’ll want photos when it’s done.
> a: {You’ll have grandchildren by then.|Of which corner?}
>> c: {The good corner.|I can wait.}
> x: {And photos of the middle bit, please.|“Done”?}
>> cx: {The middle’s the best part.|Let me have this.}
I’ve got one of these under a sheet.
> a: {Is it breathing?|Since when?}
>> c: {Don’t ask.|It’s been four birthdays.}
> x: {Everybody’s got a sheet.|Mine’s under two sheets.}
>> cx: {What’s yours?|We should all lift them on the same day.}
>>> x: {It was going to be a table.|I’m not ready.}
The neighbours must love you.
> a: {They’ve bought a louder radio.|One of them’s started timing it.}
>> c: {That’s a form of love.|Invite them to hold something.}
`),

  photo: b(`
{Beautiful.|Stunning.|Gorgeous.}
> a: {It was better in person. Colder, though.|The phone did most of it.}
Where is this?
> a: <!away>{Ten minutes from my front door.|Not far. It’s uphill, though.}
>> c: {I’m never going to find it, am I.|I’ve got shoes. I’m ready.}
> a: <away>{I’m not telling. I want it to stay quiet.|I wrote it down and then lost the paper.}
>> c: {Selfish. Understandable.|I’ll find it by the clouds.}
> x: {I was going to ask the same.|I think I’ve been there. Or I’ve dreamt it.}
>> c: {Between us we’ll find it.|I’ll bring a map if you bring lunch.}
>> x: {Was there a dog?|If there’s a bench, I’ve been.}
>>> x: {There’s always a bench.|There was a dog AND a bench.}
<image>{That light.|The colours!}
> a: I ran out in my socks for it.
>> c: {How are the socks?|Were the socks worth it?}
>>> a: {They’ve retired.|They were wet before I got to the gate.}
> a: {It lasted about a minute.|Two minutes later it was just grey.}
Phone or camera?
> a: {Phone, and forty bad ones you’re not seeing.|Phone. The other forty are awful.}
>> c: {I want the forty.|Let’s see the bad ones.}
>>> a: {They’re mostly thumb.|One’s just my thumb.}
{You should print this.|Straight on the wall.}
> a: {The wall’s full.|I’d need a bigger wall.}
>> c: {Take something down.|Move house.}
My photos never look like this.
> a: {Take it by accident. That’s the trick.|Stand still and hold your breath.}
>> c: {Mine are all of my thumb.|I’ll practise.}
> x: {Mine are all slightly to the left.|Mine have a finger in them. Always.}
>> cx: {Every one of them?|It’s a style. Own it.}
>>> x: {I’ve started signing them.|We should have an exhibition.}
{This is my wallpaper now.|New wallpaper.}
I looked at this for longer than I meant to.
> a: {That’s how I nearly missed lunch.|Me too. I was late because of it.}
> x: {Same. My tea’s cold.|I’m still looking.}
>> cx: {There’s something in the corner, isn’t there.|I’ll go when you go.}
>>> x: {I saw it too.|Five more minutes.}
What’s just out of the frame?
> a: {A bin. There’s always a bin.|My thumb, and a man eating crisps.}
>> c: {Thank you for your honesty.|Put it back in. It belongs there.}
> x: {Somebody holding the coats, usually.|Whoever got told to move.}
>> cx: {It’s always me.|They never get thanked.}
It looks like a painting in somebody’s hall.
> a: {A bit crooked, above the coats.|I’ll take that.}
> x: {The one everybody straightens.|My dentist’s got it.}
>> cx: {It’s never straight.|I’ve stared at that one for hours.}
`),

  /* The author’s own birthday. */
  birthday: b(`
{Happy birthday|HAPPY BIRTHDAY}{ [a]|}! {Have the best day.|Eat all the cake.|Hope it’s a good one.|}
> a: {Thank you! There’s cake.|Thank you!! It’s been a lot of cake.}
>> c: What kind?
>>> a: {The kind that’s gone.|Two kinds. I’ve tried both. Twice.}
{Many happy returns!|Cheers to you!|Hope you’re being spoiled!}
> a: {Thank you, you lovely person.|Thank you!}
Another year wiser. Allegedly.
> a: {We’re waiting for the results.|I’ve seen no evidence.}
>> c: {Next year, then.|There’s always the next one.}
You don’t look a day over ninety.
> a: It’s the cream.
>> c: {I want the name of the cream.|Keep using it.}
<kin,near>Don’t look in the fridge.
> a: {I’ve looked in the fridge.|I was only getting milk.}
>> c: {I asked you one thing.|It was a SURPRISE.}
>>> a: {I’ll be surprised. I’m a good actor.|I’ll forget by tonight.}
<kin>Happy birthday. Love you so much.
> a: {Love you too.|Stop, I’m in public.}
<known,near>Which day are we going out for this?
> a: {I was hoping nobody would ask.|Friday? Somewhere with soft chairs.}
>> c: {You’re not getting out of it.|I’ll book. You just turn up.}
{There had better be cake.|I hope there’s cake.}
> a: {There’s cake.|There’s been cake since breakfast.}
>> c: {Good. Carry on.|Is there any left?}
How does it feel?
> a: <18+>{The same, but my back clicked.|Exactly like yesterday, with presents.}
>> c: {Give it a day.|It’ll sink in.}
{I can’t believe it’s been a year already.|Didn’t you just have one of these?}
> a: {They come round faster now.|I thought so too. I checked.}
>> c: {Somebody should look into it.|Skip one. Nobody will notice.}
I’m raising a glass to you from here. It’s water, but still.
> a: {I felt that.|It’s the thought.}
`),

  /* Somebody close to the author has a birthday; [s] is who. */
  birthdaykin: b(`
<!them>{Happy birthday [s]!|HAPPY BIRTHDAY [s]!} {Eat all the cake.|Hope it’s a good one.|}
> a: {Passing it on, with a slice.|I’ll pass it on. There’s icing on the phone.}
<!them>Happy birthday to [s]! And well done you for remembering.
> a: {I had three reminders.|It’s written on the wall.}
>> c: {Whatever works.|I’d have needed four.}
<!them>{Is there a party?|Tell me there’s a party.}
> a: {There’s a cake and some shouting.|There’s going to be some singing. Sorry in advance.}
>> c: {That’s a party.|Best kind.}
<!them>{Lovely.|Bless.} Give [s] a hug from me.
> a: {Done.|[s] says thank you.}
<them>{I can read this, you know.|I saw you hiding the present.}
> a: {Act surprised.|Forget what you saw.}
>> c: {I’ve been practising.|What present?}
<!them>{How is it that time of year again.|Already? It was only just [s]’s birthday.}
> a: {It comes round fast.|That’s what I said.}
<!them>What did you get for [s]?
> a: {Socks. Good ones.|Socks. And a very long card.}
>> c: {You can’t go wrong with socks.|Everybody needs socks.}
<!them>Save [s] the corner piece.
> a: {[s] got two.|There was a discussion about the corner piece.}
<!them>Tell [s] we’re all singing over here.
> a: {We can nearly hear it.|I’ll open a window.}
>> c: {It’s better from a distance.|Give it a minute.}
<!them>{Cheers to [s]!|Raising a cup of tea to [s].}
`),

  holiday: b(`
{And to you!|Same to you and yours!}
> a: Thank you! Are you all together?
>> c: {All of us, and a queue for the bathroom.|Nineteen of us and one bathroom.}
> a: {Thank you! Eat well.|Thank you!}
{Eat everything.|Eat for me too.}
> a: {I’ve undone a button.|I’m on my second plate.}
>> c: {Pace yourself.|There’s always the evening.}
<known,near>Save me a plate!
> a: {You’ve got until nine.|It’s wrapped. Come before it isn’t.}
>> c: {I’m on the stairs.|Running.}
<kin>{Have we got enough chairs?|Who’s bringing the chairs?}
> a: {I thought you had the chairs.|We never have enough chairs.}
>> x: <kin>{I’ve got the folding one. The bad one.|Nobody ever has the chairs.}
>>> c: {Someone’s going to be on the stool again.|I’ll sit on the floor. I like the floor.}
>> c: {I’ll ask next door.|We’ll take turns.}
{We’ve only just sat down.|It’s so loud here I had to go outside to read this.}
> a: {Go back in, they’ll eat it all.|Same. I’m hiding in the hall.}
>> c: {Two more minutes.|I can hear them counting the potatoes.}
> x: {I’m out here as well. Hello.|Everyone’s in the hall, it turns out.}
>> c: {It’s nearly as full as the kitchen.|Shall we start our own dinner?}
>> x: {It’s nice in the hall.|Somebody bring a plate out.}
{Quiet one here. It suits me.|Just me and the radio today. It’s lovely.}
> a: {That sounds perfect, actually.|Swap?}
>> c: {Not for anything.|Come round. Bring nothing.}
> x: {Same. I had soup and a bath.|Me too. No washing up.}
>> c: {That’s the dream.|We should do this together some year. Separately.}
{What’s on the table?|What are we eating?}
> a: {Everything. There’s no more table.|What aren’t we.}
>> c: {I’m on my way.|That’s how it should be.}
Somebody’s going to be asleep in a chair within the hour.
> a: {It’s happened.|It’s going to be me.}
>> c: {Blanket. Then a photo.|It’s tradition.}
> x: {Ours lasted four minutes.|Two down here already.}
>> c: {It’s the big chair that does it.|It’s catching. I can feel it.}
We’ve run out of spoons here.
> a: {Eat in shifts.|Use the lids.}
>> c: {My cousin’s using a ladle.|We’ve gone back to hands.}
> x: {Same. Where do they go?|I’ve got nine. Nobody’s having them.}
>> cx: {There’s a drawer somewhere with all of them.|They’ll turn up in spring.}
Who started the argument this year?
> a: {Nobody yet. It’s early.|It was about a board game. I can’t say more.}
> x: {Ours was about the window. Open or shut.|It’s always the rules of something.}
>> cx: {And who won?|We have that one every year.}
>>> x: {Nobody. There’s a silence on.|My aunt. She wasn’t even playing.}
Everybody I know has sent me the same picture of a candle.
> a: {I was about to send you a candle.|Is it the one with the glitter?}
>> c: {It plays a tune as well.|It moves.}
> x: {I got four. All from the same uncle.|It’s a nice candle, though.}
Have the leftovers got a plan?
> a: {They’ve got their own shelf.|Breakfast, lunch and possibly Thursday.}
>> c: {That’s the best part.|As it should be.}
`),

  /* News from outside: series, films, odd news, matches. */
  event: b(`
{RIGHT?|I KNOW.|Finally someone said it.}
> a: {I thought it was just me.|Thank you.}
>> x: {It’s all anyone says here.|It’s everyone. We don’t talk about it.}
> x: {Nobody at home believes me.|I said it on Tuesday. Nobody listened.}
>> x: {I believe you.|We’re listening now.}
{I can’t stop thinking about it.|I can’t get away from it.}
> x: Even the bus driver mentioned it.
>> cx: {For or against?|What did the driver think?}
>>> x: {We missed two stops.|Strongly for.}
> a: {It’s in my dreams now.|It’ll pass. It won’t.}
Unpopular opinion: I don’t get it.
> a: {Wrong, but I respect you.|We can’t all be right.}
>> c: {One of us is.|That’s fair.}
> x: Give it a week.
>> cx: {It’s been two.|I gave it a month.}
>>> x: {Then you’re free. Go outside.|Then it’s not you, it’s us.}
Anyone else can’t stop talking about it?
> x: {They’ve asked me to leave the table.|I’ve been asked to stop.}
>> x: {Come and sit at ours.|We’ve got a table for people like us.}
>>> x: {Is there room?|I’ve got notes.}
<watching>{No spoilers!|Don’t tell me anything.}
> a: {My lips are sealed.|I’ve said nothing.}
>> c: {You’re saying nothing very loudly.|You’re smiling. I can tell.}
> x: {You’re not ready.|Wait until the bit with the door.}
>> x: {THE DOOR.|We don’t talk about the door.}
>>> x: {I haven’t looked at a door the same way since.|What door? There’s a door?}
<watching>I’m not over the ending.
> a: {Which bit?|I had to go and stand outside.}
>> c: {The letter.|The last look. You know the one.}
> x: {There’s going to be another one. There has to be.|I made everybody at home sit in silence.}
>> x: {For how long?|Mine asked if somebody had died.}
<ev-album>{Third time through today.|On repeat here.}
> a: {Which one’s your favourite?|Track four or you’re wrong.}
>> c: {Track four. I’m not an animal.|Four. Obviously.}
> x: {My neighbours know all the words now.|Same. The kettle’s joined in.}
<ev-festival>{See you there next year.|My feet still hurt.}
> a: {Wear better shoes.|Bring a chair next time.}
>> c: {We say that every year.|I’m bringing two.}
<ev-celebrity>{I’ve never met them and I’m very invested.|Let them live, I say.}
> x: {My aunt’s met them. Nice coat, apparently.|I’ve got money on it.}
>> cx: {How much?|That tells me everything.}
<ev-odd>{Nobody here believes me about this.|I know somebody who was there.}
> a: {Tell me everything you know.|What do you know?}
>> c: {Less than I’ve let on.|Not on here.}
> x: {Were they all right?|There’s always somebody who was there.}
>> x: {I was there. It was mostly standing about.|It’s been me, twice.}
<ev-meme>{It’s reached our breakfast table.|My aunt sent me this one.}
> a: {Then it’s over.|That’s the end of it, then.}
>> c: {I had to explain it. With drawings.|We had a family meeting about it.}
> x: {Then it’s got about a week left.|Did anybody explain it?}
I’m only here so I know what everyone’s talking about.
> a: {Just say “I know, right?” and walk off.|I’m not sure I could explain it.}
> x: {Sit down, we’ll catch you up.|It’s too late to start now. Just nod.}
>> cx: {I’ve been nodding since Monday.|Is there a short version?}
>>> x: {Nobody’s found one.|You’re doing very well.}
My neighbour brings it up through the wall.
> a: {Does he want an answer?|Knock twice if you agree.}
>> c: {I’ve started knocking back.|He’s got a point, though.}
I said I wouldn’t get involved.
> x: {How’s that going?|We all said that.}
>> cx: {I’ve made a chart.|I’ve lost one friend and gained two.}
>>> x: {That’s how it starts.|Welcome.}
> a: {Too late now.|And here you are.}
`),

  cup: b(`
{WHAT A GAME.|I’VE LOST MY VOICE.|SCENES.}
> a: {I’ve hugged the whole stairwell.|I hugged a stranger.}
>> c: {It’s allowed today.|I’ve been hugged by a bus driver.}
> x: I had to go and stand in the garden.
>> x: {The whole street was in the garden.|Same. In slippers.}
>>> x: {I waved at a man in a dressing gown. He saluted.|We should do this every week.}
Robbed. That was never offside.
> x: {It was miles offside.|It was offside. I’m sorry. It was.}
>> cx: {Whose side are you on?|Have you got eyes?}
>>> x: {I’ve watched it eleven times.|I’ve got a ruler here.}
{We don’t|I don’t} want to talk about it.
> a: {Talk about what?|Let’s not.}
>> c: {Thank you.|The second half, though.}
> x: {Is it the second half?|Neither do we. Go on, though.}
>> x: {It’s always the second half.|I turned it off and it still happened.}
{My heart can’t take this.|I aged ten years.}
> x: {I listened from the hallway.|I watched it through my fingers.}
>> x: {I was in the hallway too. Nobody said.|I watched the wall.}
`),

  storm: b(`
{Stay safe!|Are you all okay?}
> a: {We’re fine. The bins are in another street.|All fine. The bins have gone.}
>> c: {Ours went past earlier.|Are they coming back?}
>>> a: {If they want to.|They’ve got their own lives now.}
<storm>It’s hitting us too. Lights keep flickering.
> a: {Have you got candles?|Candles?}
>> c: {One. It smells of vanilla.|Somewhere. In the dark.}
<known,near,!spouseof>Come to ours if the power goes.
> a: {What have you got in?|We might. Is there soup?}
>> c: {Soup, and a pack of cards with no queens.|Soup and cards.}
{Mind the trees.|Stay in. Whatever it is, it can wait.}
> x: {There’s a trampoline in our road. We haven’t got a trampoline.|Somebody’s shed has just gone past.}
>> x: {Is it green? It might be mine.|Wave it on.}
>>> x: {It’s gone left at the lights.|It indicated and everything.}
{Is it loud where you are?|Can you hear it from inside?}
> a: {I can’t hear the radio.|It sounds like furniture.}
>> c: {Somebody up there’s moving house.|Turn it up.}
{Bring the plants in.|Did you bring the plants in?}
> a: {They’re in the bath.|All but one. It refused.}
>> c: {Tell them I said hello.|They’ll thank you.}
`),

  /* The author’s own good news. */
  good: b(`
{Congratulations!!|CONGRATULATIONS|Congratulations [a]!} {So happy for you.|You deserve this.|Crying.|}
> a: {Thank you! It hasn’t sunk in.|Thank you!! I’m still shaking.}
>> c: {Sit down. Eat something.|Let it sink slowly.}
> a: {Thank you so much!|Thank you!!}
{Amazing news!|THIS is the news I needed.}
> a: <!news-graduated,!news-married>{Thank you! I’ve been holding it in for a week.|Thank you! I’ve known for a week. It’s been agony.}
>> c: {A WEEK.|A week! I’d have burst.}
> a: {Thank you! I still can’t believe it.|Thank you! I had to go and lie down.}
>> c: {Believe it.|You’ve earned it.}
{Never doubted you.|Knew you would.}
> a: {One of us had to.|I doubted me.}
>> c: {That’s what I’m for.|I know. I could tell.}
<known,near,!spouseof>{When do we celebrate?|Party at yours?}
> a: {Soon. I need to find the floor first.|Saturday?}
>> c: {I’ll bring a cake.|I’ll bring a cake and a mop.}
<parentof>I’ve told the whole street.
> a: {Even the man with the van?|All of them?}
>> c: {Him twice.|He waved.}
<siblingof>{Fine. I’m impressed.|Who’d have thought it.}
> a: {Can I have that in writing?|Screenshotted.}
>> c: {Don’t push it.|You can have it once.}
<news-job>First day nerves?
> a: {I’ve ironed a shirt. Both sides.|Everything I own is on the bed.}
>> c: {Take a pen. Take two.|You’ll be brilliant.}
<newplace>Have you found the kettle yet?
> a: {It’s in a box marked “misc.”|We’re drinking out of a measuring jug.}
>> c: {That’s how you know it’s home.|Every home starts with a jug.}
<news-home>What colour are you painting it?
> a: We’ve got eleven whites on the wall.
>> c: {They’re all the same white.|Which white’s winning?}
>>> a: {It’s called “Quiet Bone.” We’re not proud.|I used to be like you.}
<news-engaged,!spouseof>{I’ve bought the hat.|I’m already looking at hats.}
> a: {There isn’t a date yet.|We haven’t picked a date.}
>> c: {It’ll keep.|The hat doesn’t need a date.}
<news-retired>{So what’s first?|What will you do all day?}
> a: {I’ve got a list. It says “sit down.”|Nothing. Then lunch.}
>> c: {Ambitious.|Will you have time for both?}
<news-graduated>Did you throw the hat?
> a: {It landed on somebody’s uncle.|I threw it. I haven’t seen it since.}
>> c: {Perfect.|They charge you for that.}
<news-project,known>You actually finished it.
> a: {It only took forever.|Nobody’s more surprised than me.}
>> c: {So what’s next?|What will you talk about now?}
>>> a: {I’ve had an idea.|Something smaller. Or bigger.}
<news-relationship,known,!spouseof>{WHO IS THIS.|I need a name.}
> a: {All in good time.|You’ll meet.}
>> c: {I’ve got a list of questions.|I’ve written some questions down.}
>>> x: {I’ve met them. I’m saying nothing.|Mine are numbered.}
<known>{I’m telling everyone I know you.|I knew you before all this, remember.}
> a: {I’m still the same. Just louder.|I’ll put in a word for you.}
>> c: {You were always loud.|Good. Carry on.}
Read this and did a little dance. {Nobody saw.|On the bus.}
> a: {I’d have paid to see that.|Same. In the hallway.}
{This has made my whole week.|Best thing I’ve read all week.}
> a: {Mine too.|It’s a good week!}
<!news-graduated,!news-married>How did you keep this quiet?
> a: {I didn’t. Ask my neighbours.|Badly. I told a cashier.}
>> c: {Everybody knew before me, then.|I’d have put up posters.}
{You must be buzzing.|How are you feeling?}
> a: {Hungry. Happy. Mostly hungry.|Like I’ve left the oven on, but nice.}
>> c: {Eat something!|That’s exactly how it should feel.}
`),

  /* From the other half of it: the engagement, the wedding, the baby and the house are theirs too. */
  ours: b(`
{We did it.|Look at us.}
> a: {Look at US.|I keep having to sit down.}
>> c: {Is there any cake left?|Sit here. I’ve saved you a space.}
{You said we’d wait before posting.|I thought we were keeping this quiet.}
> a: {I waited.|I lasted an hour.}
>> c: {You lasted until the car.|My phone hasn’t stopped.}
>>> a: {Mine too. Isn’t it lovely.|Turn it over. Come here.}
> x: {I’m so glad you didn’t.|Quiet? With [a]?}
You cried first, for the record.
> a: {I had something in my eye.|We agreed not to tell anyone.}
>> c: {In both eyes.|I’ve told everyone.}
> x: {You both cried. I was there with the tissues.|Nobody’s surprised.}
I love you. That’s all. Carry on.
> a: {I love you too.|Now I’m off again.}
{I’d do it all again tomorrow.|Best thing we’ve ever done.}
> a: {Tomorrow I’m sleeping.|Same time next year?}
>> c: {Deal.|I’ll put it in the calendar.}
`),

  /* Good news about a relative; [s] is who. */
  goodkin: b(`
<!them>{Congratulations to [s]!|Well done [s]!}
> a: {They’re pretending it’s no big deal.|I’ll tell them. I’ve told everyone else.}
>> c: {It’s a big deal.|Tell them again from me.}
<!them>{You must be so proud.|Proud family over there.}
> a: I’ve told the postman.
>> c: {What did he say?|How did he take it?}
>>> a: {He’d already heard.|He sat down on the step.}
> a: {Unbearable, apparently.|I’m being told to calm down.}
<!them>{Amazing news!|So happy for you all.}
> a: {Thank you! It’s been a lot of phone calls.|Thank you. Nobody’s slept.}
<them>{You told everyone before me.|I was going to post that.}
> a: {You were too slow.|I couldn’t hold it in.}
>> c: {It was an hour.|I was having lunch.}
<them>{Stop. (Don’t stop.)|You’re making me cry on a train.}
> a: {Good.|I’ve got more photos.}
<!them>{Tell [s] I said well done.|Pass on a hug to [s].}
> a: {Passed on.|Done. It was accepted.}
<!them>I had to read this twice. {Brilliant.|Wonderful.}
> a: {So did I.|I’ve read it eleven times and I wrote it.}
<!them>How are you all celebrating?
> a: {Everyone round one table. Too few chairs.|Loudly, and with not enough chairs.}
>> c: {There are never enough chairs.|The best kind.}
<!them>{Good news on here, finally.|This is what I open this thing for.}
<!them>Where does the time go.
> a: {No idea. I blinked.|I asked the same thing, out loud, in a shop.}
`),

  /* The author has a new child or grandchild called [s]. */
  baby: b(`
{Welcome,|Welcome to the world,} {little [s]!|[s]!} {So tiny!|}
> a: {Thank you! Asleep on my arm. I can’t move.|Thank you! I’m typing this with one thumb.}
>> c: {Don’t move.|You don’t need that arm.}
Congratulations!! Sleep when you can.
> a: I put my keys in the fridge today.
>> c: {That’s week one. It gets stranger.|Check the washing machine for the milk.}
> a: {What’s sleep?|I’ve heard of it.}
Who does [s] look like?
> a: {A very small judge.|My grandad after lunch.}
>> c: {They all do at first.|Distinguished.}
<kin,near,!spouseof>{On our way with food.|We’re getting in the car.}
> a: Bring everything you’ve got.
>> c: We’ve got the big pot.
>>> a: {The BIG pot?|I love you.}
> a: {Come quietly. We’ve just got there.|Ring when you’re outside. Don’t ring the bell.}
<kin,!spouseof>Nobody else hold [s] till I get there.
> a: {There’s a queue.|You’re fourth.}
>> c: I’m FAMILY.
>>> a: {They all say that.|Everyone in the queue is family.}
All well?
> a: {All well. All tired.|All there. I’ve counted the toes twice.}
>> c: {Count again tomorrow. It’s nice.|Best news.}
{What a lovely name.|Oh, I love the name.}
> a: {There was a list. There were arguments.|It was decided at the last minute.}
>> c: {It suits.|It was worth it.}
{Here we go!|Everything’s different now. In the best way.}
{So happy for you all.|Best news of the week.}
> a: <known>{Thank you! Come and meet [s].|Thank you! When are you coming?}
> a: <!known>{Thank you! From all of us.|Thank you! [s] slept through the news.}
<known>My hands are washed. I’m ready when you are.
> a: {Get in line.|Give it a week. Then come.}
>> c: {I’ll wait. I’ve got a book.|I’ll bring dinner.}
I’m fine, I’ve just got a whole [s] in my eye.
> a: {It’s going round.|Same here, all day.}
`),

  /* A relative has had a baby; [s] is the parent. */
  babykin: b(`
<!them>{Congratulations to all of you!|Oh, congratulations!!}
> a: {Thank you! I’m no use to anyone today.|Thank you! We’ve all cried.}
<!them>Who does the baby look like?
> a: {A cross old man.|Everybody says us. It looks like a potato. A lovely one.}
>> c: {They all do at first.|That passes. Mostly.}
<!them>How’s [s] doing?
> a: {Tired and very happy.|Asleep, finally.}
>> c: {Give [s] my love.|Good. Let them all sleep.}
<them>Come over. Bring soup.
> a: {I’m outside.|The soup’s already in the car.}
<them>You can hold the baby when you’ve washed your hands.
> a: {I’ve washed them twice.|They’ve never been cleaner.}
<!them>{Everyone well?|All doing well?}
> a: {All well. All exhausted.|Everyone’s fine. Nobody’s slept.}
<!them>Have you had a hold yet?
> a: {Twice. My arm’s still warm.|I had to wait my turn.}
>> c: {Best feeling.|I’m jealous.}
<!them>{So happy for you all.|Best news of the week.}
<!them>I’ve started knitting. {Don’t ask what.|It’s either a hat or a sock.}
> a: {We’ll take it.|It’ll fit something.}
<!them>{Tell [s] to sleep when the baby sleeps.|Tell [s] the washing can wait.}
> a: {I’ll pass it on. Nobody listens.|I did. I got a look.}
<!them>You’re going to be unbearable about this, aren’t you.
> a: {I’ve already got a hundred photos.|I’ve told a man at the bus stop.}
>> c: {Good.|As you should.}
`),

  sad: b(`
{So sorry,|I’m so sorry,} [a]. {Thinking of you.|}
> a: {Thank you. It helps.|Thank you, really.}
>> c: <known>{I’ll ring at the weekend.|Any time, day or night.}
{Sending you so much love.|Big hug.}
> a: {Thank you.|Got it. Thank you.}
<known,!spouseof>{Oh, [a].|I don’t have words.} Call me whenever.
> a: {I will. Not today.|Tomorrow, maybe.}
>> c: {There’s no rush.|Whenever. I’ll keep the phone by me.}
<kin,near,!spouseof>{Coming over.|I’m on my way.}
> a: {Thank you. The door’s open.|The door’s open.}
>> c: {I’ve got soup.|Don’t tidy up.}
<kin,!near>I wish I was there.
> a: {Just ring me later.|Talk to me while I make dinner.}
>> c: {I’ll ring at six.|Six o’clock?}
<known,near,!spouseof>I’ve left something on your step.
> a: {I just found it. Thank you.|You didn’t have to.}
>> c: {It’s only soup.|Heat it slowly.}
<news-petloss>What a good life [s] had.
> a: Thank you. The house is very quiet.
>> c: {It is, at first.|It will be, for a while.}
> a: {The best one. Thank you.|Thank you. It was.}
>> c: <known>{Send me your favourite photo sometime.|I’ll never forget that face.}
{Take care of yourself.|One day at a time.}
{No need to reply.|You don’t have to answer this.} I’m here.
> a: {Thank you for that.|I saw this. Thank you.}
{Thinking about you today.|You’re on my mind.}
> a: {Thank you. It helps to know.|Thank you.}
Eat something. Sleep if you can. {Everything else can wait.|The rest can wait.}
> a: {I had some toast.|I had half a sandwich.}
>> c: {That counts.|Good. That’s enough for now.}
<known>I’m no good with words, but I’m good with shopping and dishes.
> a: {You might regret saying that.|The dishes, maybe.}
>> c: {I won’t. Just say when.|I’ll bring my own gloves.}
`),

  joined: b(`
{Welcome!|You made it!|Look who’s here.}
> a: {How do I make the writing bigger?|Where do I press?}
>> c: {You’re doing fine.|You just pressed it.}
>> c: Press everything.
>>> x: <known>{Not everything.|That’s how we lost [c].}
<known>{Didn’t you say never?|I thought you’d never.}
> a: {I said many things.|I was younger.}
>> c: {It was Tuesday.|You said it at my table.}
Nobody knows what they’re doing here. You’ll fit in.
> a: {That’s a relief.|Then I’m home.}
{Lovely to see you here.|There you are!}
> a: {Hello! Is this thing on?|Hello! I can see you!}
>> c: {Loud and clear.|We can all see you.}
First rule: don’t read the comments.
> a: {This is a comment.|Too late.}
>> c: {Everyone falls at that one.|See? You’ve learned already.}
How long until you’re hooked?
> a: {I’m just looking.|Ten minutes a day, that’s all.}
>> c: {That’s what we all said.|See you in three hours.}
{Good. Now get everyone else on here.|Who else can you talk into this?}
> a: {My neighbour’s next.|I’ve only just got in myself.}
You’ll be posting your dinner by Friday.
> a: {Never.|I had soup. Is that how it works?}
>> c: {And so it begins.|I’ll remind you.}
`),

  /* Strangers, under a post that everybody has seen. */
  crowd: b(`
First.
> a: {Welcome. There’s nothing to sign.|You win. I haven’t got a prize.}
>> c: {I’ll take the title.|A mug would do.}
> x: {Third, actually.|I’ve been here since the beginning.}
>> c: {Then you should have said so.|I typed it first. My thumb was slow.}
>> x: {It doesn’t matter. We all got here.|Nobody’s first. There were hundreds of us.}
>>> x: {Speak for yourself. I ran.|I took the stairs.}
{Who else is here from trending?|Came from trending, staying forever.}
> a: {Trending WHERE?|I’m here by accident too, and I wrote it.}
>> c: {You didn’t know?|Oh, you’re in for a day.}
>>> a: {I put the phone down for an hour.|I went to hang the washing out.}
> x: {Me. I was looking for the weather.|Me. I came for five minutes.}
>> c: {And now look at us.|Nobody leaves, do they.}
>> x: {Same, and I’ve missed dinner.|How’s that going?}
>>> x: {We don’t talk about time in here.|It’s tomorrow now.}
How did I end up here.
> a: {Same. I posted this and went to make a sandwich.|I ask myself that most days.}
> x: {Everybody gets here eventually.|You turned left at the cat video.}
>> c: {I only wanted to know what day it is.|Is there a way out?}
>> cx: {I turned left at a recipe.|I was trying to set an alarm.}
>>> x: {I was looking up trains. I’ve missed it.|I only wanted the time.}
My whole feed is this post right now.
> a: {I’m sorry. I’ll try to be boring tomorrow.|Mine too, and I’m on my own page.}
>> c: {Don’t you dare change.|It’s fine. I’ve moved in.}
> x: Mine’s this and a man selling a wardrobe.
>> c: {I could do with a wardrobe, actually.|I’d swap you a wedding and two birthdays.}
>> cx: {Is the wardrobe still going?|How big is the wardrobe?}
>>> x: {Sold. It’s mine. It doesn’t fit up the stairs.|I asked. He wants too much.}
Overrated. Fine, I liked it.
> a: {I watched that whole journey.|I’ll take it.}
>> c: {Don’t let it go to your head.|It was a long road.}
> x: {You came round quickly.|That was a journey.}
>> c: {I held out for nearly a minute.|I’m not made of stone.}
>> x: {It took me three goes.|We all did in the end.}
>>> x: {I’m still holding out.|I’m on my second.}
Read this out to the whole bus. {Huge laugh.|Silence, then applause.}
> a: {Did the driver hear it?|Did anyone get off?}
>> c: {He missed a stop. Nobody minded.|One man, but it was his stop.}
> x: I was on that bus.
>> c: {Were you the one who snorted?|Then you know what it was like.}
>> x: I was driving it.
>> x: So was I. I clapped.
>>> x: {Best journey of my week.|Can we get the same bus tomorrow?}
{The comments are|This comment section is} the best part.
> a: {I did the top bit, for the record.|I know. I only come for the comments now.}
>> c: {You started it. We’re grateful.|The top bit’s nice too.}
> x: {Hello from the comments.|We try.}
>> c: {Keep it up.|I feel like I should have brought something.}
>> x: {It’s warm in here.|Nice to be appreciated.}
>>> x: {Shall we do this every week?|Somebody’s brought biscuits.}
I burned dinner reading this.
> a: {I’m so sorry. What was it?|Tell them it was my fault. What was it?}
>> c: {Rice. It’s part of the pan now.|It was going to be a pie.}
> x: {What was it?|What did we lose?}
>> c: {Hard to tell now. It’s very black.|Mostly a pan I liked.}
>> x: {Asking the important questions.|Whatever it was, it’s toast now.}
>>> x: {It died for a good cause.|A moment of silence for the dinner.}
I missed my stop because of this.
> a: {Oh no. Where are you?|I feel responsible. Where are you now?}
>> c: {Somewhere with a very nice duck pond.|I’ve seen a lot of fields.}
> x: {Where are you now?|How far did you get?}
>> c: {A village with one bench. I’m on it.|The end of the line. The driver gave me a crisp.}
>> x: {Last seen heading for the coast.|I’m four past mine. Hello from the depot.}
>>> x: {Send a postcard.|Stay there. It sounds nice.}
I’ve read this {six|eleven} times.
> a: {I’ve only read it twice, and I wrote it.|Eat something in between.}
>> c: {I had crackers. Going back in.|It gets better around the fourth.}
> x: {Does it change?|Same. It’s different each time.}
>> c: {It doesn’t. I do.|There’s a comma I hadn’t noticed.}
>> x: {The fourth time is the best.|On the fifth one I noticed the ending.}
>>> x: {There’s an ending?|I’m going back in.}
Not one person at dinner gets why this is perfect.
> a: {Give them time. Or pudding.|Are they all right?}
>> c: {They’ve changed the subject.|We’re on pudding now. Still nothing.}
> x: {You need new dinner people.|Wrong dinner.}
>> c: {They’re family. I’m stuck with them.|They did make the dinner, though.}
>> x: {There’s a seat here.|We’ve got soup and we all get it.}
>>> x: {What time?|I’m bringing bread.}
Why is this so popular?
> a: {I’d love to know. I nearly didn’t post it.|No idea. The ones I like best, nobody reads.}
>> c: Go on, which one’s your favourite?
>>> a: {It’s about a spoon.|There’s a photo of a gate. It’s a GOOD gate.}
> x: Nobody knows. Sit down.
>> c: {I’m sitting. I’m still asking.|Is there a cushion?}
>> x: {I’ve been sitting since yesterday.|It’s comfortable, at least.}
Late but hello.
> a: {Hello! I’m still here. I should be asleep.|You’re just in time. Nothing’s happened.}
>> c: {Perfect.|Good. Carry on.}
> x: {You’re not late. It’s still going.|Come in, leave the door open.}
>> c: {Thank you. What have I missed?|Shoes on or off?}
>> x: {Some of us never left.|There’s a chair by the window.}
My landlord just sent me this. {Is it a message?|}
> a: {I don’t know your landlord, I promise.|Say hello from me. And ask about the boiler.}
> x: Check your rent.
>> c: {Same as last month. Now I’m more worried.|He’s fixed the light on the stairs as well. Something’s going on.}
> x: Read it again, slowly.
>> c: {It’s worse slowly.|I did. There’s a smiley face at the end.}
>> x: It’s always a message.
>> x: Mine sent it too. Same landlord?
All these strangers and nobody’s fighting.
> a: {I’m so proud of you all.|Please keep it like this. I’ve got to sleep at some point.}
>> c: {We’ll put the chairs back after.|We’re behaving. For now.}
> x: {Don’t jinx it.|Give it a minute.}
>> c: {I said nothing.|I’ll keep my coat on.}
>> x: {Everybody stay calm.|I’ll fight someone if it helps.}
{Somebody|Someone please} put this on a billboard.
> a: {Please don’t. The neighbours already know too much.|Only if I can see it from the bus.}
> x: I know a man with a ladder.
>> c: {Is he free at the weekend?|Tell him it’s a big one.}
>> x: {I’ll hold it.|I’ve got paint.}
Everyone in my building has seen this now.
> a: {Hello to your building.|Hello, everyone. Is it nice in there?}
>> c: {The third floor says hello back.|They’re waving. You can’t see it, but they are.}
> x: What’s it like in there?
>> c: {Quiet, and then somebody laughs on the second floor.|The lift’s stopped. They’re all reading in it.}
> x: Is anyone doing anything today?
>> x: {Not since ten o’clock here.|Nobody is, anywhere. Look at it.}
Not funny. {Actually, a bit funny.|Okay, a bit funny.}
> a: {A bit will do.|I’ll take a bit.}
> x: {There it is.|We saw that.}
>> c: {You saw nothing.|I had something in my throat.}
>> x: {It gets everyone in the end.|I lasted about four seconds.}
I’m telling everybody I was here.
> a: {So am I.|Tell them I was nice.}
> x: {Can I say I was with you?|I’ll be your witness.}
>> c: {I was by the door. Remember that.|We need to agree on the details.}
>> x: {Put me down as well.|We’ll need a group photo.}
I was going to go to bed.
> a: {Me too. Hours ago.|Go. It’ll still be here tomorrow.}
>> c: {Five more minutes.|I’m in bed. I’m reading it under the blanket.}
> x: {We all were.|That was the plan here too.}
>> c: {Right. On three, we all put it down.|Nobody’s moving, though, are they.}
>> x: {Nobody tell my alarm.|Beds don’t go anywhere.}
Hello from a broken-down train.
> a: {Oh no. Has anybody said why?|Hello! Can you see anything?}
>> c: {There’s a cow. That’s the answer to both questions.|A cow. They’re talking to it.}
> x: {Hello. How’s the air in there?|Is there a trolley?}
>> c: {There’s a man sharing out his sandwiches.|Somebody’s opened a window and a bag of nuts.}
Hello from a hospital waiting room.
> a: {Hello you. I hope it’s nothing much.|I hope they call you soon. And kindly.}
>> c: {It’s only a thumb. Thank you.|They’ve just called me. Wish me luck.}
> x: {Hope they call your name soon.|Sending you a better chair.}
>> c: {Thank you. I’ve read all the posters.|Thank you. There’s a plant here I’ve got to know.}
Translated this for my neighbour. She approves.
> a: {Please tell her thank you.|What did I say?}
>> c: {It’s shorter in hers. And a bit ruder.|She’s sent you a cake. I’ll look after it.}
> x: {High praise.|Does she do other posts?}
>> c: {She’s already asked what’s next.|She did one last week. It came out ruder.}
Someone give this person a show.
> a: {I’d have to brush my hair.|What would I even do on it?}
>> c: {This. Just this, every week.|Sit there. We’d watch.}
> x: {I’d watch it. With snacks.|It’d be cancelled after one series and we’d all be sad.}
>> c: {One series would be enough for me.|I’d record it as well, to be safe.}
{I came back|Back again} for the comments.
> a: {Same. I’ve brought tea.|Welcome home.}
> x: {We kept your seat.|Welcome back.}
>> c: {Did anything happen while I was out?|Somebody’s moved my cushion.}
This had better be everywhere by the weekend.
> a: {I hope not. I’ve got to go to the shops.|Please, no. I’ve only got one good jumper.}
> x: {My barber’s seen it. It’s everywhere.|It’s reached my aunt. That’s everywhere.}
>> c: {That was quick.|Then my work here is done.}
Went through your whole page. {No regrets.|It’s all like this.}
> a: {All of it? Even the old ones?|Oh no. Which bit are you up to?}
>> c: {ESPECIALLY the old ones.|You’ve had some phases.}
> x: {How far down does it go?|I’m about a year behind you.}
>> c: {Years. Take water.|Further than you’d think. Pack a snack.}
This is the best thing on here today.
> a: {It’s early yet.|You’re very kind. There’s a goat on here somewhere, keep looking.}
> x: {Agreed, and I’ve looked.|There was a good one about a goat, but yes.}
>> cx: {I haven’t seen everything yet. I’m working on it.|There’s always the goat.}
Laughed, cried, sent it to everyone.
> a: {Are you all right now?|Tell everyone hello.}
>> c: We’re all fine. There was soup.
> x: {In that order?|I skipped the crying.}
>> c: {There was a bit of overlap.|It came and went.}
I don’t know you but I’m on your side.
> a: {I don’t know you either and I needed that.|I could do with somebody on my side.}
>> c: {Any time. I’ve got a flag.|I’ll bring chairs.}
> x: {Which side is it?|Same. I’ve brought a flag.}
>> c: {The one with the snacks.|I don’t know yet. I just got here.}
{Following you now.|Instant follow.}
> a: {It’s mostly nonsense, I should warn you.|Welcome. Lower your expectations.}
>> c: {Perfect.|That’s what I’m here for.}
Tell your family they’re famous now.
> a: {I told them. Nobody looked up.|They want to know who’s doing the dishes.}
>> c: {Typical family.|Give them a wave from me anyway.}
{Hope you’re having|Have} a lovely day, stranger.
> a: {You too, stranger.|I am now.}
{Straight to the family group.|Off this goes to the family group.}
> a: {Hello, family group.|Let me know what the aunts say.}
>> c: {The aunts are on it.|Eleven thumbs up and a question about dinner.}
{I don’t know you but thank you.|Thank you, whoever you are.}
> a: {Thank YOU, whoever you are.|You’ve just made my day.}
This is going on our fridge.
> a: {What’s it next to?|Under a good magnet, I hope.}
>> c: {Between the takeaway menu and the cat’s appointment. Pride of place.|It’s got the magnet shaped like a pear. That’s the best one.}
Didn’t know I needed this today.
> a: {Nor did I.|I’m glad it found you.}
This finally got my uncle online.
> a: {Hello, uncle. Don’t click on anything.|I’m so sorry for what comes next.}
>> c: {Too late. He’s bought a boat.|He’s found the capitals.}
People moan about the internet, and then a post like this turns up.
> a: {That’s the nicest thing anybody’s said about my posts.|Give it ten minutes.}
Bookmarked for bad days.
> a: {I hope you don’t need it for ages.|I might do the same, actually.}
Someday I’ll say I read this the day it came out.
> a: {I’ll back you up.|I’ll say I wrote it. Nobody will believe either of us.}
Well, that’s my evening gone.
> a: {Mine went hours ago.|Sorry. I’d give it back if I could.}
Read it twice. Smiled twice.
> a: {That’s a perfect score.|Then it’s done its job.}
Somebody in this house is being very loud about this post. It’s me.
> a: {Tell yourself to keep it down.|I’m being quite loud about it here too.}
I’ve got nothing to add. I just wanted to stand here.
> a: {Stand as long as you like.|There’s a chair if you want one.}
>> c: {I’m fine here. Lovely view.|Don’t mind me.}
My tea went cold. No complaints.
> a: {Put the kettle on, I’ll wait.|Put the kettle back on. It’ll keep.}
>> c: {Done. What did I miss?|I drank it anyway.}
I read this to the plants.
> a: {What did they say?|How did they take it?}
>> c: {The fern’s gone quiet. The cactus gets it.|They’re leaning towards the screen.}
Whoever sent me this: you know who you are. Thank you.
I’ll be thinking about this in a queue somewhere.
> a: {Wave if it’s my queue.|I hope it’s a short one.}
Good. More like this.
> a: {I can’t promise anything.|I’ll see what happens to me tomorrow.}
>> c: {We’ll be here.|No pressure.}
Hello from [city].
> a: {Hello over there! What’s it like out?|I’ve never been. Should I?}
>> c: {Wet. Come anyway.|Windy. Bring a hat.}
> x: {Hello from two streets away from you, probably.|Hello from the other end of the map.}
>> cx: {I’m waving. Can you see me?|Wave.}
>>> x: {I waved at somebody. They looked pleased.|I can see a man with a ladder.}
This has got as far as [city].
> a: {That’s further than I’ve got this year.|I’ve never got that far myself.}
>> c: {Come. There’s a good bench.|It’s worth it for the pastries.}
> x: {It came past here first.|We passed it on. You’re welcome.}
>> cx: {Who’s got it next?|Mind the corners with it.}
>>> x: {My cousin. She’s standing by.|It’s on its way to the coast.}
Everybody at the vet’s is reading this.
> a: {Are the animals laughing?|Have you shown the animals?}
>> c: {One parrot is.|There’s a tortoise. Hard to say.}
> x: {Including the vet?|Who are you in with?}
>> c: {A rabbit. And the vet’s read it too.|A rabbit with a grudge. The vet’s sitting with us.}
>>> x: {Give the rabbit my best.|I hope the rabbit pulls through.}
I read this to my grandad. He wants to know what a post is.
> a: {Tell him it’s a letter to nobody in particular.|I’m not sure either.}
>> c: {He says that’s what the fence is for.|He’s written one. It’s about the bins.}
> x: {Mine thinks it’s in the newspaper.|Mine asked how you all fit in there.}
>> cx: {Don’t correct him.|It’s a fair question, if you think about it.}
I laughed, and then a baby I don’t know laughed.
> a: {That baby has taste.|Say hello to the baby.}
> x: {Best kind of friend.|Now you’re responsible for that baby.}
>> c: {We’ve said goodbye. It was hard.|It’s fallen asleep on its dad.}
{I’ve taken a screenshot.|Screenshot taken.} This is evidence.
> a: {Of what?|Am I in trouble?}
>> c: {I haven’t decided.|You’ll be hearing from us.}
> x: {I’ve got one as well, if yours gets lost.|Keep it somewhere dry.}
>> cx: {It’s in the drawer with the batteries.|We should each hold a copy.}
My phone died halfway through this. I walked home faster.
> a: {Was the second half worth it?|I’m sorry, and flattered.}
>> c: {I took the stairs two at a time for it.|I’d do it again.}
> x: {Did you run?|I’d have knocked on a door.}
>> c: {I thought about it.|I jogged a bit. In boots.}
Scrolled a long way for this.
> a: {You must be tired. Sit down.|How was the journey?}
> x: {See anything good on the way?|What else is down there?}
>> cx: {Mostly sofas for sale.|An advert for a ladder, and then this.}
>>> x: {How much was the ladder?|I’ve seen that one. I nearly bought it.}
Can’t explain why, but I stood up.
> a: {Thank you. Please sit.|You can sit down now.}
> x: {Same. I’m still standing.|The whole room’s standing.}
>> x: {Who’s going to sit down first?|My knees want to know how long.}
>>> x: {On three.|Not me.}
Who do I thank for this being on my screen?
> a: {Me, I think. You’re welcome.|I’d like to know as well.}
> x: {My cousin. She sends everything to everyone.|Nobody. It just happens to people.}
>> cx: {Like weather.|Well, it’s happened.}
I was having a perfectly normal day.
> a: {So was I.|Normal’s overrated.}
> x: {Weren’t we all.|When was that?}
>> cx: {About four minutes ago.|It had a sandwich in it and everything.}
>>> x: {Mine had soup.|We’ll never get it back.}
Wrong button. I meant to like it and now I’m commenting. Hello.
> a: {Hello! Stay as long as you want.|Best mistake anybody’s made here today.}
>> c: {I don’t know how to leave.|I’ve liked it twice now and it’s gone off.}
> x: {That’s how I got here.|I came in by mistake as well.}
>> cx: {It’s nice, though.|Do we just stay?}
>>> x: {I’ve taken my shoes off.|There’s tea somewhere.}
My neighbour’s reading the comments out and I’m doing the voices.
> a: {What’s my voice like?|Do me.}
>> c: {Very low. We’re sorry.|You sound like a kind bus driver.}
> x: {Do me next.|What do I sound like?}
>> c: {A bit squeaky. My neighbour’s idea.|You’re very posh. We didn’t discuss it.}
Sent this to my old teacher. She’s corrected it.
> a: {What did I get?|How bad was it?}
>> c: {A good mark and a long note.|Seven. She says you rushed.}
> x: {In red?|Did she use the red pen?}
>> c: {Green. She’s mellowed.|Red. Underlined twice.}
The woman next to me is reading this over my shoulder. I’ve made the writing bigger for her.
> a: {Hello to her too.|That’s very kind of you.}
>> c: {She nodded.|She says scroll down.}
> x: {It was me. Thank you.|Ask her what she thinks.}
Is this the one with the goat?
> a: {No, but I wish it was.|There’s no goat. I’m sorry.}
>> c: {I’ll keep looking. This was nice, though.|Never mind. I’ll stay.}
> x: {That’s further down.|The goat’s somewhere else. This one’s good too.}
>> cx: {Has anybody actually seen the goat?|I was promised a goat.}
>>> x: {Once. From behind.|People keep saying there’s a goat.}
I’ve no idea what’s going on, but I’m having a nice time.
> a: {Me too, and I wrote it.|That’s about where I am.}
> x: {That’s the way to do it.|Nobody tell them.}
>> cx: {Is there food?|I’m going to have a look round.}
>>> x: {Somebody mentioned a cake.|Mind the step.}
Reading this with one eye open. The other one’s asleep.
> a: {Let the other one catch up.|Sleep well, both of you.}
I was watching a man fix a clock, and now I’m here.
> a: {Go back. You’ll never know how it ends.|How was the clock?}
>> c: {It’s still going in the other window.|He dropped a spring. I couldn’t watch.}
> x: {Is it the long one?|I’ve seen that. Don’t tell anyone the ending.}
>> cx: {It’s three hours.|Does it tick at the end?}
>>> x: {I’ve said too much.|Watch it. That’s all I’ll say.}
This needs to be read out at something.
> a: {A wedding? A trial?|At what?}
>> c: {I’ve got a cousin’s birthday coming up.|I’ll find something.}
> x: {I’ll do it. I’ve got a loud voice.|I’ve got a meeting on Thursday.}
>> cx: {Take questions afterwards.|Stand on a chair.}
I’ve closed eleven tabs for this.
> a: {What’s still open?|Which ones survived?}
>> c: {You, and a recipe for flatbread.|Only you and the weather.}
> x: {Eleven! Brave.|I’ve got sixty. I daren’t look.}
>> cx: {One of them was singing.|I couldn’t tell you what any of them were.}
My uncle just rang to ask if I’d seen this. He never rings.
> a: {Is he all right?|Tell him hello.}
>> c: {He’s fine. We talked about gutters.|He read it to me. All of it.}
> x: {Mine sent a letter.|Did he say goodbye, or just hang up?}
Is it too late to say something clever?
> a: {Never. Go on.|We’ll wait.}
>> c: {No, it’s gone.|I had it a minute ago.}
> x: {All the clever ones are taken.|Nobody else has managed it.}
>> cx: {Then I’ll just wave.|I’ll have an ordinary one, then.}
I’d like to order four of these.
> a: {We’re closed on Sundays.|Cash only.}
>> c: {I’ll come back with the right money.|I’ll bring a bag.}
> x: {Get in the queue.|I took the last one. Sorry.}
Next door’s dog heard me laugh at this.
> a: {What did it say?|Apologise to it for me.}
>> c: {We’ve spoken through the fence.|One bark. It’s thinking about it.}
No notes.
> a: {Not even one?|None? I had a few.}
>> c: {None. Walk away from it.|Leave it exactly where it is.}
This got me through a very long queue.
> a: {Did you get to the front?|What was the queue for?}
>> c: {I’ve forgotten what it was for.|I let two people past so I could finish.}
> x: {I was behind you. It got me through as well.|You should have read it out.}
>> cx: {The whole queue would have come.|Were you the one with the lamp?}
I keep bringing people back here to look at it.
> x: {I’m one of the people.|It’s getting crowded.}
>> cx: {There’s room by the window.|Wipe your feet.}
>>> x: {Somebody’s in my spot.|I’ve brought my gran. Budge up.}
If you’re reading this in the bath: careful.
> x: {Too late.|I’m in the bath. How did you know?}
>> cx: {Is the phone all right?|Keep your elbows up.}
>>> x: {It’s in the rice.|We’re both drying off.}
You’ve made a very tired person laugh.
> a: {Good. Now go and lie down.|Go and lie down, very tired person.}
>> c: {I was lying down already.|I’m halfway there.}
I’ve written and deleted four comments. This is the one.
> a: {I’d like to see the other three.|It’s a good one.}
>> c: {One was just my name.|Nobody will ever see the others.}
> x: {I’m on my sixth.|I’d have gone with the first.}
>> cx: {The first one had a mistake in it.|Just press it. Don’t look.}
Nobody in this lift is talking, but we’ve all got this open.
> x: {I can see you.|Which floor?}
>> cx: {Nobody’s pressed anything.|We went past mine a while ago.}
>>> x: {I’ll press one.|Let’s just stay.}
The man in the shop asked what I was smiling at. Now there are four of us.
> a: {Buy something, at least.|Is he still serving?}
>> c: {I bought a lemon.|There’s a queue out of the door. Nobody minds.}
My spoon stopped halfway.
> a: {Finish the spoon.|What was on it?}
>> c: {Yoghurt. It’s on my sleeve now.|Cornflakes. They’ve gone soft.}
Going to pretend I thought of this.
> a: {I won’t say anything.|We can share it.}
> x: {We all just saw you say that.|So am I. Who goes first?}
>> cx: {You take the mornings.|Pretend you didn’t.}
I went right to the bottom and came back. It’s good all the way.
> x: {Anything worth bringing back?|Did you bring us anything?}
>> c: {A recipe and a small argument.|Two jokes and somebody’s lost glove.}
>>> x: {I’d better go down and see for myself.|Leave it by the door.}
`),

  /* Strangers, under a sad post that everybody has seen. */
  crowdsad: b(`
You don’t know me, but I’m so sorry.
> a: {Thank you for stopping to say so.|That means more than you’d think.}
> x: {Nor me. So sorry.|Thinking of you too.}
I lit a candle for you here.
> a: {That’s so kind. Thank you.|Thank you. I like thinking of it being lit.}
>> c: {It’s still going.|Look after yourself.}
> x: {There’s one in our window too.|What a kind thing.}
>> c: {It’s a small one. It’s doing its best.|It seemed like the least I could do.}
I read this and rang my cousin.
> a: {I’m so glad you did.|That’s the best thing anyone’s told me today.}
>> c: {She sends her love.|We talked for an hour.}
> x: {I might do the same.|Good. Ring everybody.}
>> c: {I’ve got a list now.|It was the best part of my day.}
I had to put the phone down for a minute.
> a: {So did I, after I wrote it.|Me too. A few times today.}
> x: {Me too.|Take two.}
>> c: {I went and stood by the window.|I’m back. I’m glad you’re all here.}
I hope someone brings you dinner.
> a: {They have. There’s so much soup.|Somebody left a pie on the step. I still don’t know who.}
>> c: {Good. Eat something warm.|I’m so glad.}
> x: {I hope it’s something hot.|I’d bring it if I could.}
Thank you for telling us.
> a: {I didn’t know where else to put it.|Thank you for reading it.}
>> c: {Any time. Really.|I’m glad you put it here.}
> x: {It can’t have been easy to write.|Yes. Thank you.}
Thinking of you from a long way away.
> a: {It doesn’t feel so far, reading this.|Thank you. All of you.}
> x: {And from here.|Same, from the other end of the map.}
>> x: {And here.|It’s a lot of us.}
I don’t know what to say, so I’ll just sit here.
> a: {That’s perfect. Sit as long as you like.|It helps. More than talking does.}
> x: {Room for one more?|I’ll sit with you.}
>> x: {There’s room.|Me as well.}
My neighbour went through this. She said people stop asking after a month.
> a: {Please thank her for me.|I’ll remember that. Thank her, would you?}
>> c: {I will. She’ll want to send soup.|I’ve just told her. She’s glad she said it.}
> x: {So ask in the second month.|She’s right. They do.}
>> x: {I’ve put it in my calendar.|I’m going to ring somebody now.}
We had a year like this. It gets quieter.
> a: {I’m going to hold on to that.|Thank you. I needed it from somebody who knew.}
>> c: {Take your time with it.|A day at a time. Some days, half.}
> x: {It does. Not quickly.|Thank you for saying that.}
>> x: {I needed to hear it as well.|I’m in the middle of one now.}
>>> x: {We’re here.|Go gently.}
Is there anything a stranger can do?
> a: {You just did it.|Ring somebody you haven’t rung for a while.}
>> c: Then I’m glad I asked.
> x: {Be nice to the next person, probably.|I was wondering that too.}
>> x: {I held a door for somebody just now.|I’ll start with my neighbour. We don’t speak much.}
>>> x: {That counts.|I think that’s it, yes.}
The kindest people always seem to get the worst weeks.
> a: {Everybody’s been so good to me, though.|Thank you. I’ve had a lot of kindness this week as well.}
> x: {They do. I’ve never understood it.|My gran used to say that.}
>> x: {And they’re the ones who bring the soup.|They never ask for anything either.}
>>> x: {So somebody should just turn up.|Then it’s our turn.}
So sorry. Truly.
> a: {Thank you.|Thank you. It helps, reading these.}
Sending love to you and yours.
> a: {And to yours.|It got here. Thank you.}
I don’t have the right words. Just that.
> a: {There aren’t any. Thank you for coming anyway.|Those were good ones.}
Read this twice. I’m so sorry.
> a: Thank you for reading it at all.
Be gentle with yourself.
> a: {I’m trying. Some days are better.|I’ll try. Thank you.}
Holding a good thought for you.
> a: {Hold on to it for me. Thank you.|Thank you. I’ll borrow it.}
Somebody far away is thinking of you.
> a: {Thank you, somebody.|I’m thinking of you too, now.}
There’s no rush with any of it.
> a: {Nobody else has said that. Thank you.|I needed to hear that today.}
What a thing to carry. I’m sorry.
> a: {It’s a bit lighter for having said it.|Thank you. It is.}
Wishing you a quiet evening and a good chair.
> a: {I’ve found the chair. Thank you.|That’s exactly what I’d like.}
You wrote that beautifully. I’m sorry you had to.
> a: {I wrote it four times. Thank you.|It’s easier to write than to say.}
No need to answer any of us.
> a: {I know. I wanted to.|I’m reading every one, though.}
There’s somebody in [city] thinking of you.
> a: {Hello over there, and thank you.|Thank you. I’ll remember that.}
> x: {And here.|There’s a lot of us, I think.}
I read every word of this.
> a: {Thank you for taking the time.|That’s kind. There were a lot of words.}
I hope there’s somebody with you.
> a: {There is. Thank you for asking.|My neighbour’s here. She makes the tea too strong.}
>> c: {Good.|I’m glad.}
> x: {I was going to ask the same.|I hope so too.}
You don’t have to be brave on here.
> a: {I’m not, much. Thank you.|I needed somebody to say that.}
> x: {That goes for all of us.|Nobody’s keeping score.}
>> x: {I wish somebody had told me that earlier.|I’m writing that down.}
I went and stood outside for a minute after this.
> x: {So did I. It helped a bit.|Me too.}
>> cx: {The air’s good for something.|It was quiet out there as well.}
My gran always kept a chair free for days like this.
> a: {I think I’d have liked her.|Tell me about her, if you want.}
>> c: {She’d have passed you the biscuit tin and said nothing.|You’d have got on. She didn’t say much.}
`),
}

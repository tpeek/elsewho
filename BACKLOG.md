# Backlog

In priority order: consistency, then believability, then everything else.

## Known shortcomings

1. **The same comments go round.** Under several viral posts in a row, the few hundred
   general ones ("I read this to the plants") are soon familiar. An author answers at
   most ten strangers, all among the first forty to start a thread, and strangers don't
   come back to each other.
2. **Repetition in posts**, halved but not gone. In an hour of reading (400 posts),
   one in five is built on a line you have already met, though only one in fifty
   says the same words. `npm run repetition` measures it. The weakest are projects,
   exercise, family and food; events have barely changed.
3. **Topic pages find posts by sampling**, so a small national topic can show few
   posts, and they take a moment.
4. **Name search is a sample.** It reads tens of thousands of people in the right
   countries and says so, but it cannot promise to find everyone with a rare name.
   An index from name to people would need names assigned by permutation.
5. **Search is by name or number.** There is no search in the text of posts.
   There can't be one across trillions of posts; within one person it could work.

## Worth doing

6. Test in real Safari on a phone. Firefox and Playwright's WebKit are tested on every
   change.
7. Report the worker's memory on the Statistics page where browsers allow it.
8. Work offline: a service worker would be enough, since nothing is fetched.
9. Move saved people between devices with a link or file. They are kept in one
   browser now.
10. Wedding and birthday albums shared by the people who were there.
11. Unfriending and falling out, with dates, so that friend counts can go down.
12. Text sizes that follow the browser's default text size. They are in pixels now.
13. A review with a screen reader. See ACCESSIBILITY-PLAN.md.

## Fixed, each with a test that would catch it again

- Long topic searches could never pick posts past the first 4.3 billion of a window.
- Trend figures differed in the last digit between browser engines.
- 25 million people joined on opening day; arrivals are now spread over weeks.
- "Can't sleep" was posted at noon and "rate my lunch" at five in the morning.
- People "posting this minute" were shown as away.
- Strangers under a viral post repeated each other.
- A post mentioned a spouse its author did not have.
- At high speed the live feed could put an older post above a newer one.
- "Taller than me now" was said of five-year-olds, and newborns counted as children
  who say things.
- Hobby and work posts claimed a wife, an age or a colleague their author did not have.
- One person used the same line again within days; they now go through the others first.
- Buttons without a name on phones, small touch targets, and three pages wider than a
  320-pixel screen.
- 95 of 100 people were shown as last seen before the reaction or comment they had just
  made. People now respond while they are here.
- Comments got one reply at most, always from the author and often beside the point.
  They now lead to conversations in which each line answers the one before.
- Real names turned up in an invented world: one person in thirteen had a real university
  or workplace on their profile, storms were called after real hurricanes, and a famous
  songwriter was called Dmitry Medvedev. `npm run real-names` looks for more.
- Two universities in the United States were both the University of Portland.
- Teenagers posted about their diets, wine, mortgages and flatmates, and remembered dial-up.
  Lines can now have an age limit, and people at school have lines of their own.
- “There’s a armchair outside our building.”
- On a page between phone and desktop width, a profile's name was squeezed to one word a
  line.
- One new line in each list changed 96 of 100 posts already made. Lines can now carry the
  month they begin in.
- A police officer worked at a library and a dog groomer at a barber's. Each kind of
  workplace now has its own jobs, and posts about work fit both.
- About one in forty strangers reacting to a viral post was shown as away, nearly always
  at night. A crowd now grows more slowly while its country sleeps.
- Nobody returned to an earlier comment, and authors never answered a stranger.
- A click near the top of the live feed did nothing if a post arrived at that moment. New
  posts now wait while the pointer is moving or pressed.

# Backlog

In priority order: consistency, then believability, then everything else.

## Known shortcomings

1. **Comments still go round**, though less than they did. Under the fifth viral post in a
   row, one stranger's comment in nine is one you have met (it was one in three); under the
   eighth, one in five. `npm run repetition -- comments` measures it. Strangers come back
   to each other in the first twenty threads only, and an author answers at most ten.
2. **Repetition in posts**, less than half what it was. In an hour of reading (400
   posts), one in six is built on a line you have already met, though only one in
   sixty says the same words. `npm run repetition` measures it. Everyday, food and
   random posts repeat most, at just over one in five; events have barely changed. The
   engine has room for about 4 KiB more, some 28 lines, before its budget must grow.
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
11. Posts that hint at a falling-out, or at making up. They never mention either. Nobody
    falls out with the same friend twice.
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
- By the fifth viral post in a row, a third of the strangers' comments had been seen
  before. Lines that could lead somewhere were kept for the few long threads.
- Strangers never came back to whoever had answered them.
- “Rang mum for the an omelette recipe.”
- “Photos please!” under a photo.
- Friend counts could only go up. Friends now drift apart or fall out, and
  some make up, on the same dates for both.
- Two in five couples were called husband and wife when they were not married, or no longer.
- Friends in different time zones were listed by one for hours before the other.
- An ex comforted people about being left by them.
- White text on pale grey while the mouse was on a button just pressed.
- Every project was described in the same words, from a quilt to driving lessons. Each
  kind now has lines of its own.

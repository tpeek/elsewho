# Backlog

In priority order: consistency, then believability, then everything else.

## Known shortcomings

1. **Repetition in posts.** 249 everyday templates, 101 for events and 100-odd for
   the rest vary a good deal, but after an hour of reading you will recognise some
   shapes. Add templates to the categories people see most: everyday, work and
   family.
2. **Commenting alone doesn't count as being active.** Someone who has only
   commented in the last few minutes can still be shown as away. Presence knows
   about posts and habits only.
3. **Threads are shallow.** Comments get one reply from the author at most, and
   replies rarely lead anywhere.
4. **Topic pages find posts by sampling**, so a small national topic can show few
   posts, and they take a moment.
5. **Name search is a sample.** It reads tens of thousands of people in the right
   countries and says so, but it cannot promise to find everyone with a rare name.
   An index from name to people would need names assigned by permutation.
6. **Search is by name or number.** There is no search in the text of posts.
   There can't be one across trillions of posts; within one person it could work.

## Worth doing

7. Test in Firefox and in real Safari, not only its JavaScript engine.
8. Report the worker's memory on the Statistics page where browsers allow it.
9. Work offline: a service worker would be enough, since nothing is fetched.
10. Move saved people between devices with a link or file. They are kept in one
    browser now.
11. Wedding and birthday albums shared by the people who were there.
12. Unfriending and falling out, with dates, so that friend counts can go down.

## Fixed, each with a test that would catch it again

- Long topic searches could never pick posts past the first 4.3 billion of a window.
- Trend figures differed in the last digit between browser engines.
- 25 million people joined on opening day; arrivals are now spread over weeks.
- "Can't sleep" was posted at noon and "rate my lunch" at five in the morning.
- People "posting this minute" were shown as away.
- Strangers under a viral post repeated each other.
- A post mentioned a spouse its author did not have.
- At high speed the live feed could put an older post above a newer one.

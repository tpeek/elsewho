/**
 * Interests. Each row: id | label | group | what a community calls its people |
 * scene for photos. What people write about them is in content/moments.ts.
 */
export interface Interest {
  id: string
  label: string
  group:
    | 'sport'
    | 'outdoors'
    | 'craft'
    | 'food'
    | 'arts'
    | 'tech'
    | 'home'
    | 'mind'
    | 'travel'
    | 'games'
    | 'civic'
  people: string
  scene: string
}

const RAW = [
  'football|Football|sport|Football Fans|pitch',
  'basketball|Basketball|sport|Hoopers|court',
  'cricket|Cricket|sport|Cricket Lovers|wicket',
  'running|Running|sport|Runners|trail',
  'cycling|Cycling|sport|Cyclists|trail',
  'gym|Strength training|sport|Lifters|gym',
  'swimming|Swimming|sport|Swimmers|sea',
  'yoga|Yoga|sport|Yoga People|studio',
  'martialarts|Martial arts|sport|Martial Artists|gym',
  'hiking|Hiking|outdoors|Hikers|mountain',
  'birdwatching|Birdwatching|outdoors|Birders|forest',
  'fishing|Fishing|outdoors|Anglers|lake',
  'gardening|Gardening|outdoors|Gardeners|garden',
  'camping|Camping|outdoors|Campers|tent',
  'surfing|Surfing|outdoors|Surfers|sea',
  'foraging|Foraging|outdoors|Foragers|forest',
  'stargazing|Stargazing|outdoors|Stargazers|night',
  'baking|Baking|food|Bakers|bread',
  'cooking|Cooking|food|Home Cooks|plate',
  'coffee|Coffee|food|Coffee People|coffee',
  'bbq|Barbecue|food|Grill Masters|grill',
  'tea|Tea|food|Tea Drinkers|coffee',
  'streetfood|Street food|food|Street Food Hunters|plate',
  'knitting|Knitting|craft|Knitters|yarn',
  'woodworking|Woodworking|craft|Woodworkers|workshop',
  'pottery|Pottery|craft|Potters|pottery',
  'sewing|Sewing|craft|Sewists|yarn',
  'photography|Photography|arts|Photographers|landscape',
  'painting|Painting|arts|Weekend Painters|abstract',
  'guitar|Guitar|arts|Guitarists|music',
  'music|Live music|arts|Gig Goers|music',
  'singing|Singing|arts|Singers|music',
  'dancing|Dancing|arts|Dancers|music',
  'reading|Reading|mind|Readers|books',
  'writing|Writing|mind|Writers|books',
  'history|History|mind|History Buffs|city',
  'languages|Learning languages|mind|Language Learners|books',
  'meditation|Meditation|mind|Quiet People|landscape',
  'chess|Chess|games|Chess Players|chess',
  'gaming|Video games|games|Gamers|gaming',
  'boardgames|Board games|games|Board Gamers|chess',
  'anime|Anime|games|Anime Fans|abstract',
  'tech|Gadgets|tech|Tech Nerds|desk',
  'coding|Coding|tech|Coders|desk',
  'cars|Cars|tech|Petrolheads|car',
  'trains|Trains|tech|Rail Fans|train',
  'fashion|Fashion|home|Style Lovers|abstract',
  'thrifting|Thrifting|home|Thrifters|city',
  'diy|DIY|home|DIYers|workshop',
  'dogs|Dogs|home|Dog People|dog',
  'cats|Cats|home|Cat People|cat',
  'plants|Houseplants|home|Plant Parents|garden',
  'parenting|Parenting|home|Tired Parents|family',
  'travel|Travel|travel|Travellers|beach',
  'roadtrips|Road trips|travel|Road Trippers|road',
  'volunteering|Volunteering|civic|Volunteers|community',
  'environment|The environment|civic|Green Neighbours|forest',
  'community|Local community|civic|Good Neighbours|community',
  'astrology|Astrology|mind|Star Sign People|night',
  'film|Films|arts|Film Buffs|cinema',
  'tv|TV series|arts|Series Bingers|cinema',
  'volleyball|Volleyball|sport|Volleyball Crew|beach',
  'tennis|Tennis|sport|Tennis Players|tennis',
]

export const INTERESTS: Interest[] = RAW.map((row) => {
  const [id, label, group, people, scene] = row.split('|')
  return { id, label, group: group as Interest['group'], people, scene }
})
export const interestIndex = new Map(INTERESTS.map((x, i) => [x.id, i]))

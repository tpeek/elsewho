/**
 * Industries, and the kinds of place people in them work. `names` are patterns:
 * {S} a surname, {W} a word for a business, {P} a part of town, {F} a first
 * name. Never a city: “Leeds General Hospital” is a real place, and so is much
 * else that sounds invented. Check new names with `npm run real-names`.
 *
 * And `roles` are "title>later title|min education": the jobs there are at a
 * place of that kind, so that nobody drives a bus for an airline. Every place
 * needs one that anybody can do. What people write about their work is in
 * content/moments.ts, where a line can ask for a place or a job.
 */
export interface PlaceKind {
  id: string
  /** How common it is among the places of its industry. */
  weight: number
  names: string[]
  roles: string[]
}
export interface Industry {
  id: string
  label: string
  weight: number
  places: PlaceKind[]
}

export const INDUSTRIES: Industry[] = [
  {
    id: 'health',
    label: 'Healthcare',
    weight: 9,
    places: [
      {
        id: 'hospital',
        weight: 6,
        names: ['{P} General Hospital', 'St. {F} Medical Centre', '{P} Children’s Hospital'],
        roles: [
          'Nurse>Charge nurse|1',
          'Doctor>Consultant physician|3',
          'Pharmacist|3',
          'Physiotherapist|2',
          'Paramedic|1',
          'Ward clerk|0',
          'Radiographer|2',
          'Care assistant>Senior carer|0',
          'Midwife|2',
        ],
      },
      {
        id: 'clinic',
        weight: 3,
        names: ['{S} Family Clinic'],
        roles: ['Doctor|3', 'Nurse|1', 'Physiotherapist|2', 'Medical receptionist|0'],
      },
      {
        id: 'dentist',
        weight: 1,
        names: ['{S} Dental Practice'],
        roles: ['Dentist|3', 'Dental hygienist|2', 'Dental nurse|1', 'Receptionist|0'],
      },
    ],
  },
  {
    id: 'school',
    label: 'Education',
    weight: 9,
    places: [
      {
        id: 'primary',
        weight: 4,
        names: ['{P} Primary School'],
        roles: [
          'Teacher>Deputy head|2',
          'Music teacher|2',
          'Teaching assistant|0',
          'School secretary|0',
          'Caretaker|0',
        ],
      },
      {
        id: 'secondary',
        weight: 4,
        names: ['{P} Secondary School'],
        roles: [
          'Teacher>Head of year|2',
          'Maths teacher>Deputy head|2',
          'Music teacher|2',
          'PE teacher|2',
          'School counsellor|2',
          'Librarian|2',
          'Teaching assistant|0',
          'School secretary|0',
        ],
      },
      {
        id: 'college',
        weight: 2,
        names: ['{P} Community College', '{S} Evening School'],
        roles: [
          'Lecturer>Professor|3',
          'Language teacher|2',
          'Art teacher|2',
          'Librarian|2',
          'Student adviser|1',
          'College secretary|0',
          'Caretaker|0',
        ],
      },
    ],
  },
  {
    id: 'retail',
    label: 'Retail',
    weight: 12,
    places: [
      {
        id: 'store',
        weight: 6,
        names: ['{W} Superstore', '{S} Home & Garden'],
        roles: [
          'Cashier>Shift lead|0',
          'Sales assistant>Store manager|0',
          'Stock clerk|0',
          'Buyer|2',
          'Visual merchandiser|1',
        ],
      },
      {
        id: 'shop',
        weight: 4,
        names: ['{S} & Daughters', '{W} Corner Shop'],
        roles: ['Shop owner|0', 'Sales assistant|0', 'Cashier|0'],
      },
      {
        id: 'market',
        weight: 2,
        names: ['{P} Market Hall'],
        roles: ['Market trader|0', 'Greengrocer|0', 'Fishmonger|0', 'Cheesemonger|0', 'Florist|0'],
      },
    ],
  },
  {
    id: 'food',
    label: 'Restaurants & hospitality',
    weight: 9,
    places: [
      {
        id: 'kitchen',
        weight: 5,
        names: ['{S}’s Kitchen', '{W} Kitchen', '{P} Grill'],
        roles: [
          'Waiter>Head waiter|0',
          'Line cook>Sous chef|0',
          'Chef>Head chef|1',
          'Bartender|0',
          'Kitchen porter|0',
          'Restaurant owner|0',
          'Restaurant manager|2',
        ],
      },
      {
        id: 'cafe',
        weight: 2,
        names: ['Café {W}'],
        roles: ['Barista>Café manager|0', 'Waiter|0', 'Cook|0', 'Pastry chef|1'],
      },
      {
        id: 'bakery',
        weight: 1,
        names: ['{W} Bakery'],
        roles: ['Baker>Head baker|0', 'Pastry chef|1', 'Shop assistant|0'],
      },
      {
        id: 'hotel',
        weight: 2,
        names: ['{S} Guesthouse'],
        roles: [
          'Hotel receptionist>Front desk manager|0',
          'Housekeeper|0',
          'Night porter|0',
          'Cook|0',
          'Hotel manager|2',
        ],
      },
    ],
  },
  {
    id: 'build',
    label: 'Construction & trades',
    weight: 9,
    places: [
      {
        id: 'site',
        weight: 5,
        names: ['{S} Builders', '{S} Brothers Building'],
        roles: [
          'Carpenter>Site foreman|0',
          'Bricklayer|0',
          'Painter and decorator|0',
          'Welder|0',
          'Crane operator|0',
          'Electrician|1',
          'Plumber|0',
          'Roofer|0',
          'Site manager|2',
          'Civil engineer>Project lead|2',
        ],
      },
      {
        id: 'roof',
        weight: 1,
        names: ['{S} Roofing'],
        roles: ['Roofer|0', 'Scaffolder|0', 'Carpenter|0', 'Estimator|2'],
      },
      {
        id: 'electric',
        weight: 1.5,
        names: ['{S} Electrical'],
        roles: ['Electrician|1', 'Electrician’s mate|0', 'Estimator|2'],
      },
      {
        id: 'plumbing',
        weight: 1.5,
        names: ['{S} Plumbing & Heating'],
        roles: ['Plumber|0', 'Heating engineer|1', 'Estimator|2'],
      },
    ],
  },
  {
    id: 'transport',
    label: 'Transport & logistics',
    weight: 8,
    places: [
      {
        id: 'bus',
        weight: 2,
        names: ['{W} Buses'],
        roles: ['Bus driver|0', 'Bus mechanic|1', 'Transport planner|2'],
      },
      {
        id: 'haulage',
        weight: 3,
        names: ['{S} Haulage', '{W} Logistics'],
        roles: [
          'Lorry driver|0',
          'Warehouse operative>Warehouse supervisor|0',
          'Forklift driver|0',
          'Dispatcher|0',
          'Logistics coordinator|2',
        ],
      },
      {
        id: 'courier',
        weight: 1.5,
        names: ['{S} Couriers'],
        roles: ['Delivery rider|0', 'Delivery driver|0', 'Dispatcher|0', 'Logistics coordinator|2'],
      },
      {
        id: 'air',
        weight: 1,
        names: ['{W} Airways'],
        roles: [
          'Pilot>Captain|2',
          'Flight attendant|1',
          'Check-in agent|0',
          'Baggage handler|0',
          'Aircraft mechanic|1',
        ],
      },
      {
        id: 'rail',
        weight: 1,
        names: ['{W} Trains'],
        roles: [
          'Train conductor|0',
          'Train driver|1',
          'Station attendant|0',
          'Timetable planner|2',
        ],
      },
      {
        id: 'taxi',
        weight: 1,
        names: ['{S} Taxis'],
        roles: ['Taxi driver|0', 'Taxi driver|1', 'Dispatcher|0'],
      },
    ],
  },
  {
    id: 'office',
    label: 'Business services',
    weight: 10,
    places: [
      {
        id: 'office',
        weight: 1,
        names: [
          '{S} & Partners',
          '{W} Consulting',
          '{S} {S2} LLP',
          '{W} Business Services',
          '{W} Group',
        ],
        roles: [
          'Accountant>Senior accountant|2',
          'Office administrator>Office manager|0',
          'HR officer>HR manager|2',
          'Consultant>Principal consultant|2',
          'Receptionist|0',
          'Project manager>Programme director|2',
          'Data entry clerk|0',
          'Auditor|2',
          'Procurement officer|2',
        ],
      },
    ],
  },
  {
    id: 'tech',
    label: 'Technology',
    weight: 7,
    places: [
      {
        id: 'tech',
        weight: 1,
        names: ['{W} Works', '{W} Labs', '{W} Apps', '{S} Software', '{W} Systems'],
        roles: [
          'Software developer>Lead developer|2',
          'IT support technician|1',
          'Product manager|2',
          'Data analyst>Data scientist|2',
          'UX designer|2',
          'Systems administrator|1',
          'QA tester|1',
          'Network engineer|2',
          'Security analyst|2',
          'Customer support agent|0',
        ],
      },
    ],
  },
  {
    id: 'factory',
    label: 'Manufacturing',
    weight: 8,
    places: [
      {
        id: 'works',
        weight: 4,
        names: ['{S} Manufacturing', '{S} Machine Parts', '{S} Steelworks'],
        roles: [
          'Machine operator>Line supervisor|0',
          'Assembly worker|0',
          'Welder|0',
          'Quality inspector|1',
          'Maintenance technician|1',
          'Production planner|2',
          'Forklift driver|0',
          'Industrial engineer|2',
        ],
      },
      {
        id: 'textiles',
        weight: 2,
        names: ['{W} Textiles'],
        roles: [
          'Sewing machinist>Line supervisor|0',
          'Tailor|0',
          'Machine operator|0',
          'Quality inspector|1',
          'Production planner|2',
        ],
      },
      {
        id: 'foods',
        weight: 2,
        names: ['{W} Foods'],
        roles: [
          'Machine operator>Line supervisor|0',
          'Packer|0',
          'Quality inspector|1',
          'Maintenance technician|1',
          'Forklift driver|0',
          'Food technologist|2',
        ],
      },
    ],
  },
  {
    id: 'farm',
    label: 'Farming & fishing',
    weight: 6,
    places: [
      {
        id: 'animals',
        weight: 4,
        names: ['{S} Family Farm', '{S} Dairy'],
        roles: ['Farmer|0', 'Farmhand|0', 'Cheesemaker|0', 'Herd manager|1', 'Farm manager|2'],
      },
      {
        id: 'crops',
        weight: 3,
        names: ['{W} Orchards', '{W} Growers’ Co-op'],
        roles: [
          'Fruit grower|0',
          'Farmhand|0',
          'Beekeeper|0',
          'Greenhouse manager|1',
          'Agronomist|2',
        ],
      },
      {
        id: 'fish',
        weight: 1.5,
        names: ['{W} Fisheries'],
        roles: [
          'Fisherman>Skipper|0',
          'Deckhand|0',
          'Fish farm technician|1',
          'Marine biologist|2',
        ],
      },
      {
        id: 'vet',
        weight: 1,
        names: ['{S} Veterinary Practice'],
        roles: ['Vet>Senior vet|3', 'Veterinary nurse|1', 'Receptionist|0'],
      },
    ],
  },
  {
    id: 'public',
    label: 'Public service',
    weight: 7,
    places: [
      {
        id: 'council',
        weight: 2.5,
        names: ['City Council'],
        roles: [
          'Civil servant>Department head|2',
          'Social worker|2',
          'City planner|2',
          'Council clerk|0',
          'Refuse collector|0',
        ],
      },
      {
        id: 'police',
        weight: 1.5,
        names: ['{P} Police Station'],
        roles: ['Police officer>Sergeant|1', 'Detective|2', 'Station clerk|0'],
      },
      {
        id: 'fire',
        weight: 1.2,
        names: ['{P} Fire Station'],
        roles: ['Firefighter>Station officer|0', 'Firefighter|1'],
      },
      {
        id: 'post',
        weight: 1.5,
        names: ['{P} Post Office'],
        roles: ['Postal worker|0', 'Counter clerk|0', 'Post office manager|1'],
      },
      {
        id: 'parks',
        weight: 1,
        names: ['Parks Department'],
        roles: ['Gardener>Head gardener|0', 'Park ranger|1', 'Landscape architect|2'],
      },
      {
        id: 'library',
        weight: 1,
        names: ['{P} Library'],
        roles: ['Librarian|2', 'Library assistant|0'],
      },
    ],
  },
  {
    id: 'finance',
    label: 'Banking & insurance',
    weight: 5,
    places: [
      {
        id: 'bank',
        weight: 3,
        names: ['{W} Savings Bank', '{W} Mutual', '{W} Bank'],
        roles: [
          'Bank teller>Branch manager|1',
          'Customer adviser|0',
          'Loan officer|2',
          'Financial analyst|2',
        ],
      },
      {
        id: 'insurance',
        weight: 2,
        names: ['{S} Insurance Agency'],
        roles: ['Insurance adjuster|1', 'Claims handler|0', 'Underwriter|2', 'Actuary|3'],
      },
    ],
  },
  {
    id: 'media',
    label: 'Media & design',
    weight: 4,
    places: [
      {
        id: 'studio',
        weight: 2,
        names: ['{W} Studio'],
        roles: [
          'Graphic designer>Art director|2',
          'Illustrator|1',
          'Copywriter|2',
          'Photographer|1',
          'Studio assistant|0',
        ],
      },
      {
        id: 'press',
        weight: 1.5,
        names: ['{W} Herald'],
        roles: ['Journalist>Editor|2', 'Subeditor|2', 'Photographer|1', 'News assistant|0'],
      },
      {
        id: 'radio',
        weight: 1,
        names: ['Radio {W}'],
        roles: ['Radio presenter|1', 'Radio producer|2', 'Journalist|2', 'Studio runner|0'],
      },
      {
        id: 'film',
        weight: 1,
        names: ['{W} Pictures'],
        roles: ['Video editor|1', 'Camera operator|1', 'Animator|2', 'Production assistant|0'],
      },
      {
        id: 'print',
        weight: 1,
        names: ['{S} Print Shop'],
        roles: ['Printer|0', 'Print finisher|0', 'Graphic designer|2'],
      },
    ],
  },
  {
    id: 'care',
    label: 'Personal services',
    weight: 5,
    places: [
      {
        id: 'salon',
        weight: 3,
        names: ['Salon {F}'],
        roles: ['Hairdresser>Salon manager|0', 'Beautician|0', 'Nail technician|0'],
      },
      {
        id: 'barber',
        weight: 1.5,
        names: ['{S} Barbers'],
        roles: ['Barber|0', 'Barber’s apprentice|0'],
      },
      {
        id: 'gym',
        weight: 2,
        names: ['{W} Wellness', 'Studio {W}', '{W} Fitness'],
        roles: ['Personal trainer|0', 'Yoga instructor|0', 'Massage therapist|1'],
      },
      {
        id: 'nursery',
        weight: 1.5,
        names: ['{W} Nursery'],
        roles: ['Nursery worker|0', 'Nursery teacher|1', 'Nursery manager|2'],
      },
      {
        id: 'dogs',
        weight: 1,
        names: ['{W} Dog Grooming'],
        roles: ['Dog groomer|0', 'Dog walker|0'],
      },
    ],
  },
  {
    id: 'arts',
    label: 'Arts & culture',
    weight: 2.5,
    places: [
      {
        id: 'museum',
        weight: 2,
        names: ['{P} Museum'],
        roles: ['Museum attendant|0', 'Museum guide|1', 'Conservator|2', 'Curator|3'],
      },
      {
        id: 'gallery',
        weight: 1,
        names: ['Gallery {S}'],
        roles: ['Gallery assistant|0', 'Picture framer|0', 'Curator|3'],
      },
      {
        id: 'theatre',
        weight: 2,
        names: ['{W} Theatre'],
        roles: [
          'Actor|0',
          'Dancer|0',
          'Stage technician|0',
          'Costume maker|0',
          'Sound engineer|1',
          'Stage manager|2',
        ],
      },
      {
        id: 'orchestra',
        weight: 1,
        names: ['{W} Orchestra'],
        roles: ['Musician|0', 'Violinist|1', 'Cellist|1', 'Orchestra manager|2'],
      },
    ],
  },
  {
    id: 'science',
    label: 'Science & engineering',
    weight: 3,
    places: [
      {
        id: 'lab',
        weight: 3,
        names: ['{W} Institute', '{W} Bio'],
        roles: ['Lab assistant|0', 'Lab technician|1', 'Chemist|2', 'Research scientist|3'],
      },
      {
        id: 'engineering',
        weight: 3,
        names: ['{S} Engineering', '{W} Energy'],
        roles: [
          'Mechanical engineer>Principal engineer|2',
          'Electrical engineer|2',
          'Geologist|2',
          'Environmental consultant|2',
          'Surveyor|1',
          'Workshop assistant|0',
        ],
      },
      {
        id: 'architects',
        weight: 1,
        names: ['{S} Architects'],
        roles: [
          'Architect|3',
          'Interior designer|2',
          'Architectural technician|1',
          'Model maker|0',
        ],
      },
    ],
  },
  {
    id: 'law',
    label: 'Law',
    weight: 2,
    places: [
      {
        id: 'firm',
        weight: 3,
        names: ['{S} & {S2}', '{S} Law Office', '{P} Legal Aid'],
        roles: ['Lawyer>Partner|3', 'Notary|3', 'Paralegal|2', 'Legal secretary|0'],
      },
      {
        id: 'court',
        weight: 1,
        names: ['{P} Courthouse'],
        roles: ['Judge|3', 'Interpreter|2', 'Court clerk|1', 'Court usher|0'],
      },
    ],
  },
  {
    id: 'home',
    label: 'Self-employed',
    weight: 5,
    places: [
      {
        id: 'seller',
        weight: 2,
        names: ['Self-employed'],
        roles: [
          'Market trader|0',
          'Street food vendor|0',
          'Craft seller|0',
          'Seamstress|0',
          'Artist|0',
        ],
      },
      {
        id: 'service',
        weight: 3,
        names: ['Self-employed'],
        roles: [
          'Freelancer|0',
          'Handyman|0',
          'Cleaner|0',
          'Childminder|0',
          'Tattoo artist|0',
          'Freelance designer|1',
          'Tutor|2',
          'Translator|2',
        ],
      },
    ],
  },
  {
    id: 'household',
    label: 'Household',
    weight: 6,
    places: [
      {
        id: 'household',
        weight: 1,
        names: ['At home'],
        roles: ['Homemaker|0', 'Stay-at-home parent|0', 'Full-time carer|0'],
      },
    ],
  },
]

/** What {W} stands for. */
export const COMPANY_WORDS =
  'Tall Kettle,Blue Door,Copper Kettle,Saffron Hill,Silver Birch,Paper Lantern,Magpie Lane,Tin Roof,Second Kettle,Night Ferry,Lamplight,Three Spoons,Long Acre,Tidewater,Red Umbrella,Kestrel Hill,Slow River,Fern & Stone,Good Ladder,Yellow Bicycle,Hazel Row,Lighthouse Road,Button Box,Patient Snail,Warm Stone,Loose Thread,Early Train,Spare Key,Second Helping,Folding Chair'.split(
    ',',
  )

/** Invented parts of town, for schools, hospitals and whatever else {P} names. */
export const PLACES =
  'Three Herons,Old Ferry Steps,Long Orchard,Seven Lamps,Fig Tree Hill,Upper Weir,Blue Gate,Cold Well,Walnut Steps,Two Chimneys,Crooked Bridge,Stone Otter,White Heron,East Lantern,Quiet Water,Salt Stair,Stopped Clock,Leaning Pines,Nine Wells,Copper Gate,Rope Walk,Sparrow Court,Windmill Rise,Pear Tree Lane,Candle Street,Far Bank,Red Shutter,Bell Yard,Turning Wheel,Green Stair,Sleeping Fox,Long Shadow,High Terrace,Almond Row,Old Weighbridge,Four Winds,Plum Garden,Paper Mill Lane,Upper Lantern,Drifting Reeds,Grey Goose Lane,Last Tram Stop,Saddlers Row,Tall Reeds,Second Bridge,Mulberry Steps,Kite Field,Stone Pear,Old Signal Box,Lime Kiln Hill,Early Ferry,Whistling Gate,Winter Quay,Olive Press Lane,Broad Stair,Yellow Door,Quince Tree Square,Five Barrels,Hidden Well,Cobblers Lane,Old Ropeworks,Lamp Street,Warm Wall,Heron Stairs,Little Weir,Tin Roof Hill,Old Bathhouse,Weavers Yard,Poplar Turn,Low Harbour,Apricot Hill,Wooden Bridge Road,Clay Pit Lane,Six Poplars,Button Street,Sunken Garden,Gull Steps,Lower Lantern,Swan Ferry,Copper Kettle Lane,North Stair,Owl Tower,Peach Yard,Bent Willow,Ladder Street,Old Icehouse,Pepper Lane,Moth Hill,Wind Gate,Thimble Row,Otter Bank,Ink Street,Late Garden,Marble Steps,Tortoise Hill,Barley Gate,Eleven Steps'.split(
    ',',
  )

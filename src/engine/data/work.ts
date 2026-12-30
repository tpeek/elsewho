/**
 * Industries. `names` are company patterns ({S} surname, {C} city, {W} word),
 * and `roles` are "title>later title|min education". What people write about
 * their work is in content/moments.ts.
 */
export interface Industry {
  id: string;
  label: string;
  weight: number;
  names: string[];
  roles: string[];
}

export const INDUSTRIES: Industry[] = [
  { id: 'health', label: 'Healthcare', weight: 9, names: ['{C} General Hospital', '{S} Family Clinic', 'St. {F} Medical Centre', '{C} Children’s Hospital'], roles: ['Nurse>Charge nurse|1', 'Doctor>Consultant physician|3', 'Pharmacist|3', 'Physiotherapist|2', 'Paramedic|1', 'Ward clerk|0', 'Radiographer|2', 'Care assistant>Senior carer|0', 'Midwife|2', 'Dentist|3'] },
  { id: 'school', label: 'Education', weight: 9, names: ['{C} Primary School', '{S} Secondary School', '{C} Community College', '{S} Academy'], roles: ['Teacher>Head of year|2', 'Teaching assistant|0', 'School counsellor|2', 'School secretary|0', 'Librarian|2', 'Maths teacher>Deputy head|2', 'Music teacher|2', 'PE teacher|2', 'Lecturer>Professor|3'] },
  { id: 'retail', label: 'Retail', weight: 12, names: ['{S} & Sons', '{C} Market Hall', '{W} Superstore', '{S} Home & Garden', '{W} Corner Shop'], roles: ['Cashier>Shift lead|0', 'Sales assistant>Store manager|0', 'Stock clerk|0', 'Buyer|2', 'Visual merchandiser|1', 'Shop owner|0'] },
  { id: 'food', label: 'Restaurants & hospitality', weight: 9, names: ['{S}’s Kitchen', 'The {W} Table', 'Café {W}', '{C} Grill', 'Hotel {S}', '{W} Bakery'], roles: ['Waiter>Head waiter|0', 'Line cook>Sous chef|0', 'Barista|0', 'Baker|0', 'Chef>Head chef|1', 'Bartender|0', 'Hotel receptionist>Front desk manager|0', 'Housekeeper|0', 'Restaurant owner|0'] },
  { id: 'build', label: 'Construction & trades', weight: 9, names: ['{S} Construction', '{S} Brothers Building', '{C} Roofing', '{S} Electrical', '{S} Plumbing & Heating'], roles: ['Carpenter>Site foreman|0', 'Electrician|1', 'Plumber|0', 'Bricklayer|0', 'Site manager|2', 'Welder|0', 'Painter and decorator|0', 'Crane operator|0', 'Civil engineer>Project lead|2', 'Roofer|0'] },
  { id: 'transport', label: 'Transport & logistics', weight: 8, names: ['{C} Transit', '{S} Haulage', '{W} Logistics', '{C} Airport', '{S} Couriers'], roles: ['Lorry driver|0', 'Bus driver|0', 'Taxi driver|0', 'Warehouse operative>Warehouse supervisor|0', 'Dispatcher|0', 'Train conductor|0', 'Pilot>Captain|2', 'Flight attendant|1', 'Delivery rider|0', 'Logistics coordinator|2'] },
  { id: 'office', label: 'Business services', weight: 10, names: ['{S} & Partners', '{W} Consulting', '{S} {S2} LLP', '{C} Business Services', '{W} Group'], roles: ['Accountant>Senior accountant|2', 'Office administrator>Office manager|0', 'HR officer>HR manager|2', 'Consultant>Principal consultant|2', 'Receptionist|0', 'Project manager>Programme director|2', 'Data entry clerk|0', 'Auditor|2', 'Procurement officer|2'] },
  { id: 'tech', label: 'Technology', weight: 7, names: ['{W}works', '{W} Labs', '{W}ly', '{S} Software', '{W} Systems'], roles: ['Software developer>Lead developer|2', 'IT support technician|1', 'Product manager|2', 'Data analyst>Data scientist|2', 'UX designer|2', 'Systems administrator|1', 'QA tester|1', 'Network engineer|2', 'Security analyst|2'] },
  { id: 'factory', label: 'Manufacturing', weight: 8, names: ['{S} Manufacturing', '{C} Textiles', '{W} Foods', '{S} Motors', '{C} Steelworks'], roles: ['Machine operator>Line supervisor|0', 'Assembly worker|0', 'Quality inspector|1', 'Maintenance technician|1', 'Production planner|2', 'Tailor|0', 'Forklift driver|0', 'Industrial engineer|2'] },
  { id: 'farm', label: 'Farming & fishing', weight: 6, names: ['{S} Farm', '{W} Orchards', '{S} Dairy', '{C} Fisheries', '{W} Growers’ Co-op'], roles: ['Farmer|0', 'Farmhand|0', 'Fisherman|0', 'Agronomist|2', 'Beekeeper|0', 'Vet>Senior vet|3', 'Greenhouse manager|1'] },
  { id: 'public', label: 'Public service', weight: 7, names: ['{C} City Council', '{C} Fire Service', '{C} Post Office', '{C} Parks Department', '{C} Public Library'], roles: ['Civil servant>Department head|2', 'Firefighter>Station officer|0', 'Police officer>Sergeant|1', 'Postal worker|0', 'Social worker|2', 'Park ranger|1', 'Refuse collector|0', 'City planner|2'] },
  { id: 'finance', label: 'Banking & insurance', weight: 5, names: ['{C} Savings Bank', '{S} Insurance', '{W} Mutual', 'Bank of {C}'], roles: ['Bank teller>Branch manager|1', 'Financial analyst|2', 'Insurance adjuster|1', 'Loan officer|2', 'Actuary|3', 'Claims handler|0'] },
  { id: 'media', label: 'Media & design', weight: 4, names: ['{C} Herald', '{W} Studio', 'Radio {C}', '{W} Pictures', '{S} Press'], roles: ['Journalist>Editor|2', 'Graphic designer>Art director|2', 'Photographer|1', 'Video editor|1', 'Copywriter|2', 'Radio presenter|1', 'Illustrator|1', 'Animator|2'] },
  { id: 'care', label: 'Personal services', weight: 5, names: ['Salon {F}', '{S} Barbers', '{W} Wellness', 'Studio {W}', '{W} Fitness'], roles: ['Hairdresser>Salon manager|0', 'Barber|0', 'Beautician|0', 'Personal trainer|0', 'Massage therapist|1', 'Childminder|0', 'Dog groomer|0', 'Tattoo artist|0', 'Yoga instructor|0'] },
  { id: 'arts', label: 'Arts & culture', weight: 2.5, names: ['{C} Museum', '{C} Theatre', 'Gallery {S}', '{C} Symphony'], roles: ['Musician|0', 'Actor|0', 'Museum guide|2', 'Curator|3', 'Stage technician|0', 'Painter|0', 'Dancer|0', 'Sound engineer|1'] },
  { id: 'science', label: 'Science & engineering', weight: 3, names: ['{C} Institute', '{S} Engineering', '{W} Energy', '{W} Bio'], roles: ['Mechanical engineer>Principal engineer|2', 'Lab technician|1', 'Research scientist|3', 'Electrical engineer|2', 'Geologist|2', 'Chemist|2', 'Architect|3', 'Environmental consultant|2'] },
  { id: 'law', label: 'Law', weight: 2, names: ['{S} & {S2}', '{S} Law', '{C} Legal Aid'], roles: ['Lawyer>Partner|3', 'Paralegal|2', 'Legal secretary|0', 'Court clerk|1', 'Notary|3'] },
  { id: 'home', label: 'Self-employed', weight: 5, names: ['Self-employed'], roles: ['Freelancer|0', 'Market trader|0', 'Handyman|0', 'Seamstress|0', 'Tutor|2', 'Translator|2', 'Street food vendor|0', 'Craft seller|0', 'Freelance designer|1', 'Cleaner|0'] },
  { id: 'household', label: 'Household', weight: 6, names: ['At home'], roles: ['Homemaker|0', 'Stay-at-home parent|0', 'Full-time carer|0'] },
];

export const COMPANY_WORDS = 'Northlight,Harbor,Blue Door,Juniper,Lantern,Meridian,Copper,Saffron,Willow,Granite,Paper Boat,Halcyon,Orchard,Tidal,Magpie,Cinder,Silver Birch,Kestrel,Mosaic,Open Field,Driftwood,Clearwater,Ember,Pinewood,Sundial,Riverbend,Quartz,Bramble,Skylark,Foundry'.split(',');

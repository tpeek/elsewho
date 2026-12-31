import { describe, expect, it } from 'vitest'
import { POPULATION_SLOTS } from '../../src/engine/partition'
import { Rng } from '../../src/engine/hash'
import { getLife } from '../../src/engine/life'

/** Jobs that only make sense in some places, by what the place is called. */
const ONLY_AT: [job: RegExp, place: RegExp][] = [
  [/^(Police officer|Sergeant)$/, /Police/],
  [/^(Firefighter|Station officer)$/, /Fire Station/],
  [/^(Postal worker)$/, /Post Office/],
  [/^(Park ranger)$/, /Park/],
  [/^(Refuse collector|City planner|Social worker)$/, /Council/],
  [/^(Vet|Senior vet|Veterinary nurse)$/, /Veterinary/],
  [/^(Judge|Court clerk|Court usher)$/, /Courthouse/],
  [/^(Librarian)$/, /Library|School|College/],
  [/^(Lecturer|Professor)$/, /College|Evening School/],
  [/^(Dog groomer)$/, /Dog|Groom|Paws|Pet/],
  [/^(Barber)$/, /Barber/],
  [/^(Tattoo artist|Childminder|Tutor|Translator)$/, /Self-employed/],
  [/^(Nursery worker|Nursery teacher|Nursery manager)$/, /Nursery/],
  [/^(Personal trainer|Yoga instructor)$/, /Fitness|Wellness|Studio/],
  [/^(Pilot|Captain|Flight attendant)$/, /Airways/],
  [/^(Bus driver)$/, /Buses/],
  [/^(Train conductor)$/, /Trains/],
  [/^(Taxi driver)$/, /Taxis/],
  [/^(Lorry driver)$/, /Haulage|Logistics/],
  [/^(Fisherman)$/, /Fisheries/],
  [/^(Beekeeper)$/, /Orchards|Growers|Honey/],
  [/^(Baker)$/, /Bakery/],
  [/^(Hotel receptionist|Front desk manager|Housekeeper)$/, /Guesthouse|Hotel/],
  [/^(Tailor)$/, /Textiles|Tailor/],
  [/^(Radio presenter)$/, /Radio/],
  [/^(Journalist)$/, /Herald|Radio/],
  [/^(Curator|Museum guide)$/, /Museum|Gallery/],
  [/^(Actor|Dancer|Stage technician)$/, /Theatre/],
  [/^(Musician)$/, /Orchestra|Theatre/],
  [/^(Midwife|Radiographer|Ward clerk)$/, /Hospital|Medical Centre/],
  [/^(Dentist)$/, /Dental/],
  [/^(Bank teller|Branch manager)$/, /Bank|Mutual/],
  [/^(Geologist)$/, /Engineering|Energy/],
  [/^(Architect)$/, /Architects/],
  [/^(Roofer)$/, /Roofing|Build/],
  [/^(Electrician)$/, /Electric|Build/],
  [/^(Plumber)$/, /Plumbing|Build/],
]

describe('workplaces', () => {
  const r = new Rng(11)
  const jobs = Array.from({ length: 6000 }, () => Math.floor(r.f() * POPULATION_SLOTS)).flatMap(
    (slot) => getLife(slot).jobs,
  )
  it('employ people who would work there', () => {
    const wrong = new Set<string>()
    let checked = 0
    for (const j of jobs)
      for (const title of [j.title, j.promoted])
        for (const [job, place] of ONLY_AT)
          if (title && job.test(title)) {
            checked++
            if (!place.test(j.place.name)) wrong.add(`${title} at ${j.place.name}`)
          }
    expect(checked).toBeGreaterThan(2000)
    expect([...wrong].slice(0, 12)).toEqual([])
  })
})

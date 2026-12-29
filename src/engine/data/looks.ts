/** Average skin depth (0 light .. 1 deep), spread, and hair family by naming culture. */
const T = 'fair', B = 'brown', D = 'dark';
export const LOOKS: Record<string, [skin: number, spread: number, hair: string]> = {
  anglo: [0.16, 0.07, T], scottish: [0.1, 0.05, T], irish: [0.09, 0.05, T], afam: [0.72, 0.13, D], caribbean: [0.76, 0.12, D], haitian: [0.82, 0.08, D],
  hispanic: [0.4, 0.13, B], spanish: [0.24, 0.07, B], portuguese: [0.38, 0.19, B], angolan: [0.82, 0.08, D], french: [0.17, 0.07, B], german: [0.12, 0.05, T], dutch: [0.12, 0.05, T],
  nordic: [0.08, 0.04, T], icelandic: [0.07, 0.03, T], finnish: [0.07, 0.03, T], baltic: [0.09, 0.03, T], polish: [0.11, 0.04, T], czech: [0.13, 0.04, T], hungarian: [0.16, 0.05, B], romanian: [0.2, 0.06, B],
  bulgarian: [0.21, 0.06, B], greek: [0.25, 0.06, B], balkan: [0.18, 0.05, B], albanian: [0.21, 0.05, B], russian: [0.1, 0.04, T], ukrainian: [0.11, 0.04, T], georgian: [0.21, 0.05, B], armenian: [0.25, 0.05, B],
  turkish: [0.27, 0.07, B], hebrew: [0.26, 0.08, B], arabic: [0.38, 0.1, D], persian: [0.31, 0.07, D], hindi: [0.52, 0.12, D], southindian: [0.64, 0.1, D], bengali: [0.54, 0.1, D], bengaliM: [0.56, 0.1, D],
  punjabi: [0.44, 0.09, D], urdu: [0.44, 0.1, D], sinhala: [0.62, 0.09, D], nepali: [0.45, 0.09, D], indonesian: [0.46, 0.08, D], malay: [0.44, 0.08, D], filipino: [0.42, 0.09, D], thai: [0.38, 0.09, D],
  vietnamese: [0.3, 0.07, D], khmer: [0.5, 0.08, D], burmese: [0.45, 0.08, D], chinese: [0.22, 0.06, D], japanese: [0.19, 0.05, D], korean: [0.17, 0.05, D], mongolian: [0.32, 0.06, D], kazakh: [0.27, 0.07, D],
  italian: [0.23, 0.07, B], nigerian: [0.84, 0.07, D], hausa: [0.82, 0.07, D], ghanaian: [0.86, 0.06, D], westafrican: [0.86, 0.07, D], centralafrican: [0.86, 0.07, D], kenyan: [0.83, 0.07, D], ethiopian: [0.68, 0.08, D],
  southernafrican: [0.82, 0.07, D], malagasy: [0.62, 0.1, D], polynesian: [0.5, 0.08, D], papuan: [0.8, 0.06, D],
};

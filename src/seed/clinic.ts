import type { Concern, Faq, Treatment, TreatmentCategory } from '../payload-types'

/**
 * Clinic starting content. Descriptions are the FMA brief's neutral drafts (§4.2) and still need a
 * doctor's review, so no treatment goes live until "Medical sign-off" is ticked in the admin.
 * Device and trademark names are left out (owner decision D-005; brief §5). No prices (owner, 28 Oct).
 * The wellness group is not modelled (owner, 28 Oct 2026: removed from the website).
 */

type CategorySeed = Omit<TreatmentCategory, 'id' | 'createdAt' | 'updatedAt'>
type ConcernSeed = Omit<Concern, 'id' | 'createdAt' | 'updatedAt'>
type TreatmentSeed = Omit<
  Treatment,
  | 'id'
  | 'createdAt'
  | 'updatedAt'
  | 'category'
  | 'concerns'
  | 'branches'
  | 'avoid'
  | 'suits'
  | 'priceFactors'
> & {
  categorySlug: string
  concernSlugs?: string[]
  /** "skinAnalysis": the branches that offer free AI skin analysis. */
  branchesFrom?: 'skinAnalysis'
  avoid?: string[]
  suits?: string[]
  priceFactors?: string[]
}
type FaqSeed = Omit<Faq, 'id' | 'createdAt' | 'updatedAt' | 'treatment' | 'course'> & {
  treatmentSlug?: string
}

export const categories: CategorySeed[] = [
  {
    name: 'Face Lifting & Tightening',
    slug: 'face-lifting-and-tightening',
    order: 1,
    description: 'Non-surgical options for laxity and firmness on the face, jawline and neck.',
  },
  {
    name: 'Skin & Facials',
    slug: 'skin-and-facials',
    order: 2,
    description: 'Facials, peels and skin analysis for tone, texture and hydration.',
  },
  {
    name: 'Laser Treatments',
    slug: 'laser-treatments',
    order: 3,
    description:
      'Laser facials and skin lasers. The laser is chosen by the doctor for your concern and skin type.',
  },
  {
    name: 'Injectables',
    slug: 'injectables',
    order: 4,
    description:
      'Doctor-administered injectable treatments, after an in-person medical assessment.',
  },
  { name: 'Hair', slug: 'hair', order: 5, description: 'Scalp and hair treatments.' },
  {
    name: 'Body',
    slug: 'body',
    order: 6,
    description: 'Body tightening and treatments for localised areas of fat.',
  },
  {
    // Owner, 1 Dec 2026: drips, cupping and diet plans are on the treatment menu.
    name: 'Wellness & IV Drips',
    slug: 'wellness',
    order: 7,
    description: "IV drips, cupping and diet plans, each started after a doctor's assessment.",
  },
  {
    name: 'Medical Dermatology',
    slug: 'medical-dermatology',
    order: 8,
    description: 'Skin conditions assessed and treated by a doctor.',
  },
]

// The concern list is the owner's prompt list, still marked "owner to confirm": staging only for now.
export const concerns: ConcernSeed[] = [
  [
    'Acne & Acne Scars',
    'acne-and-acne-scars',
    'Breakouts, and the marks or scars they can leave behind.',
  ],
  ['Pigmentation & Melasma', 'pigmentation-and-melasma', 'Dark patches, uneven tone and melasma.'],
  [
    'Wrinkles & Fine Lines',
    'wrinkles-and-fine-lines',
    'Lines from expression and age, such as forehead and frown lines.',
  ],
  ['Sagging Skin', 'sagging-skin', 'Loss of firmness on the face, jawline and neck.'],
  [
    'Dull & Dehydrated Skin',
    'dull-and-dehydrated-skin',
    'Skin that looks tired, dry or congested.',
  ],
  ['Dark Circles', 'dark-circles', 'Shadows and hollows under the eyes.'],
  ['Hair Loss', 'hair-loss', 'Thinning hair and scalp concerns.'],
  ['Unwanted Hair', 'unwanted-hair', 'Hair you would rather not shave, wax or thread.'],
  ['Stubborn Fat', 'stubborn-fat', 'Small areas of fat that do not shift with diet and exercise.'],
  ['Double Chin', 'double-chin', 'Fullness under the chin and along the jawline.'],
  ['Stretch Marks', 'stretch-marks', 'Lines on the skin after growth, pregnancy or weight change.'],
  ['Scars & Keloids', 'scars-and-keloids', 'Raised, depressed or thickened scars.'],
].map(([name, slug, description], i) => ({
  name,
  slug,
  description,
  order: i + 1,
  status: 'confirm' as const,
}))

// Common screening points by treatment type. Drafts: a doctor reviews them before sign-off.
const ENERGY = [
  'You are pregnant',
  'You have an active skin infection or an open wound in the area',
]
const INJECTABLE = [
  'You are pregnant or breastfeeding',
  'You have an infection or cold sores at the treatment area',
  'You have had a reaction to a similar product before',
]

const ready: TreatmentSeed[] = [
  {
    name: 'HIFU 22D skin tightening',
    slug: 'hifu-22d-skin-tightening',
    categorySlug: 'face-lifting-and-tightening',
    contentStatus: 'ready',
    featured: true,
    order: 1,
    promise: 'Non-surgical skin tightening for the face, jawline and neck.',
    summary:
      "High-Intensity Focused Ultrasound delivers focused energy beneath the skin surface to support the body's natural collagen production. It is a non-surgical option for people looking to address mild to moderate skin laxity on the face, jawline and neck.",
    quickFacts: {
      downtime: 'Most people return to daily activities the same day',
      sessions: 'Decided at consultation',
      resultsVisible: 'Develop gradually and vary by person',
    },
    howItWorks:
      "Focused ultrasound energy reaches the layers beneath the skin without breaking the surface, where it supports the body's own collagen production.",
    limits:
      'It is not a surgical facelift and does not remove excess skin. Results develop gradually and vary from person to person.',
    suits: [
      'Mild to moderate skin laxity on the face, jawline and neck',
      'People who prefer a non-surgical option',
    ],
    avoid: [...ENERGY, 'You have metal implants or a device in the treatment area'],
    concernSlugs: ['sagging-skin'],
    priceFactors: [
      'The areas treated (face, jawline, neck)',
      'The number of sessions your doctor recommends',
    ],
    metaTitle: 'HIFU 22D Skin Tightening in Lahore & Karachi',
    metaDescription:
      'Non-surgical HIFU skin tightening for the face, jawline and neck at French Medical Aesthetics. Doctor-led consultation; price given at consultation.',
  },
  {
    name: 'EMFACE (non-surgical face lifting)',
    slug: 'non-surgical-face-lifting',
    categorySlug: 'face-lifting-and-tightening',
    contentStatus: 'ready',
    featured: true,
    order: 2,
    promise: 'Needle-free toning for the skin and facial muscles.',
    summary:
      'A non-surgical, needle-free facial treatment that combines energy-based technologies to target skin and facial muscle tone. Suitability and the session plan are decided at consultation.',
    quickFacts: { sessions: 'Decided at consultation' },
    howItWorks:
      'Energy-based technologies work on the skin and on the facial muscles beneath it in the same session, without needles or incisions.',
    limits:
      'It is not surgery and does not replace a surgical facelift. Results vary from person to person.',
    suits: ['People looking for a needle-free option for facial tone'],
    avoid: [...ENERGY, 'You have a pacemaker, an electronic implant or metal implants in the face'],
    concernSlugs: ['sagging-skin'],
    // Owner, 29 Oct 2026: the clinic uses the genuine BTL EMFACE device.
  },
  {
    name: 'Morpheus8 (RF microneedling)',
    slug: 'rf-microneedling',
    categorySlug: 'face-lifting-and-tightening',
    contentStatus: 'ready',
    featured: true,
    order: 3,
    promise: 'Microneedling with radiofrequency, for texture, scarring and firmness.',
    summary:
      'Radiofrequency microneedling combines fine needles with heat energy to stimulate collagen in deeper skin layers. It is used for texture, acne scarring and skin firmness.',
    quickFacts: {
      downtime: 'Some redness for a few days',
      sessions: 'A course may be recommended',
    },
    limits: 'Scars and texture improve gradually; complete removal is not promised. Results vary.',
    suits: ['Uneven texture', 'Acne scarring', 'Loss of firmness'],
    avoid: [
      ...ENERGY,
      'You have active acne or cold sores in the area',
      'You have used isotretinoin recently',
      'You have a pacemaker or metal implants in the area',
    ],
    concernSlugs: ['acne-and-acne-scars', 'sagging-skin', 'scars-and-keloids'],
    metaTitle: 'Morpheus8 RF Microneedling in Lahore & Karachi',
    // Owner, 1 Dec 2026: the clinic uses the genuine Morpheus8 system.
  },
  {
    name: 'Thread lift',
    slug: 'thread-lift',
    categorySlug: 'face-lifting-and-tightening',
    contentStatus: 'ready',
    order: 4,
    promise: 'Dissolvable threads for lift and support.',
    summary:
      'Dissolvable medical threads are placed under the skin to provide lift and support collagen, as a minimally invasive option for mild sagging.',
    limits:
      'It is minimally invasive, not surgery, and suits mild sagging. Your doctor explains how long the lift may last.',
    suits: ['Mild sagging'],
    avoid: [
      'You are pregnant or breastfeeding',
      'You have an active infection in the area',
      'You take blood thinners or have a bleeding disorder',
    ],
    concernSlugs: ['sagging-skin'],
  },
  {
    name: 'HydraFacial',
    slug: 'hydrating-facial',
    categorySlug: 'skin-and-facials',
    contentStatus: 'ready',
    featured: true,
    order: 5,
    promise: 'Cleanse, exfoliate, extract and hydrate in one session.',
    summary:
      'A multi-step facial that cleanses, exfoliates, extracts and hydrates the skin in one session. Suitable for most skin types and often chosen before events or as regular maintenance.',
    suits: ['Most skin types', 'Before an event, or as regular care'],
    avoid: ['You have an active skin infection, cold sores or open wounds'],
    concernSlugs: ['dull-and-dehydrated-skin'],
    priceFactors: ['Basic or Signature HydraFacial', 'Any add-ons your doctor suggests'],
    metaTitle: 'HydraFacial in Lahore & Karachi',
    // Owner, 1 Dec 2026: the clinic uses the genuine HydraFacial system.
  },
  {
    name: 'Chemical peels',
    slug: 'chemical-peels',
    categorySlug: 'skin-and-facials',
    contentStatus: 'ready',
    order: 6,
    promise: 'Controlled peels for tone, texture and marks.',
    summary:
      'A controlled application of medical-grade acids to remove dull surface layers, helping with uneven tone, mild pigmentation, texture and acne marks. Peel strength is selected after skin assessment.',
    quickFacts: { downtime: 'Some peeling for a few days is normal' },
    suits: ['Uneven tone', 'Mild pigmentation', 'Texture', 'Acne marks'],
    avoid: [
      'You are pregnant or breastfeeding',
      'You have used isotretinoin recently',
      'You have an active skin infection, cold sores or sunburn',
    ],
    concernSlugs: ['pigmentation-and-melasma', 'acne-and-acne-scars', 'dull-and-dehydrated-skin'],
  },
  {
    name: 'AI skin analysis',
    slug: 'ai-skin-analysis',
    categorySlug: 'skin-and-facials',
    contentStatus: 'ready',
    order: 7,
    promise: 'A digital scan of your skin, to support your consultation.',
    summary:
      "A digital skin scan that maps concerns such as pigmentation, pores and texture to support the doctor's consultation. Offered free with consultation at participating branches.",
    branchesFrom: 'skinAnalysis',
  },
  {
    name: 'Carbon laser facial',
    slug: 'carbon-laser-facial',
    categorySlug: 'laser-treatments',
    contentStatus: 'ready',
    order: 8,
    promise: 'A laser facial for congested pores and a refreshed look.',
    summary:
      "A laser facial in which a thin carbon layer is applied and then treated with laser light to help clear congested pores and refresh the skin's appearance.",
    quickFacts: { downtime: 'Little to no downtime' },
    suits: ['Congested pores', 'Dull-looking skin'],
    avoid: [
      'You are pregnant',
      'You have used isotretinoin recently',
      'You have an active skin infection or a recent tan',
    ],
    concernSlugs: ['dull-and-dehydrated-skin', 'acne-and-acne-scars'],
  },
  {
    name: 'Laser skin treatments',
    slug: 'laser-skin-treatments',
    categorySlug: 'laser-treatments',
    contentStatus: 'ready',
    order: 9,
    promise: 'Medical lasers for pigmentation, tone and texture.',
    summary:
      'Medical lasers used for resurfacing, pigmentation, uneven tone and texture. The laser is chosen by the doctor based on your concern and skin type.',
    suits: ['Pigmentation', 'Uneven tone', 'Texture'],
    avoid: [
      'You are pregnant',
      'You have used isotretinoin recently',
      'You have an active skin infection, a recent tan or sunburn',
    ],
    concernSlugs: ['pigmentation-and-melasma'],
    internalNote:
      'Which lasers are installed, and at which branch, is not confirmed (FMA brief §4.2 and §5).',
  },
  {
    name: 'Botox (anti-wrinkle injections)',
    slug: 'botox',
    categorySlug: 'injectables',
    contentStatus: 'ready',
    order: 10,
    promise: 'Softens expression lines, such as forehead and frown lines.',
    summary:
      "A doctor-administered injectable that relaxes specific facial muscles to soften expression lines such as forehead lines, frown lines and crow's feet. Effects are temporary and typically need repeating.",
    // From the current site's Botox FAQ, which the brief marks as reusable facts.
    quickFacts: {
      resultsVisible: 'From 3 to 7 days; full effect at 10 to 14 days',
      resultsLast: 'Typically 3 to 4 months',
    },
    timeline: [
      { when: 'Day 3 to 7', text: 'The effect starts to show.' },
      { when: 'Day 10 to 14', text: 'The full effect.' },
      { when: 'Month 3 to 4', text: 'The effect wears off, and treatment can be repeated.' },
    ],
    limits:
      'It softens lines caused by movement. It does not add volume or lift sagging skin, and the effect is temporary.',
    suits: ['Forehead lines', 'Frown lines', "Crow's feet"],
    avoid: [...INJECTABLE, 'You have a neuromuscular condition'],
    concernSlugs: ['wrinkles-and-fine-lines'],
    metaTitle: 'Botox (Anti-Wrinkle Injections) in Lahore & Karachi',
    metaDescription:
      'Doctor-administered anti-wrinkle injections for forehead lines, frown lines and crow’s feet at French Medical Aesthetics. Price given at consultation.',
  },
  {
    name: 'Dermal fillers',
    slug: 'dermal-fillers',
    categorySlug: 'injectables',
    contentStatus: 'ready',
    order: 11,
    promise: 'Restores volume or refines lips, cheeks, chin and under-eyes.',
    summary:
      'Hyaluronic acid-based injectables used by a doctor to restore volume or refine areas such as lips, cheeks, chin and under-eyes. Results are temporary and vary by product and area.',
    quickFacts: { resultsLast: 'Temporary; varies by product and area' },
    suits: ['Lips', 'Cheeks', 'Chin', 'Under-eyes'],
    avoid: [...INJECTABLE, 'You take blood thinners or have a bleeding disorder'],
    concernSlugs: ['dark-circles'],
  },
  {
    name: 'Liquid rhinoplasty (non-surgical nose reshaping)',
    slug: 'liquid-rhinoplasty',
    categorySlug: 'injectables',
    contentStatus: 'ready',
    order: 12,
    promise: 'Refines the nose profile without surgery.',
    summary:
      'Non-surgical nose reshaping using dermal filler to improve the profile, such as smoothing a bump or lifting the tip.',
    limits:
      'It does not reduce the size of the nose, and it is performed only by a qualified doctor after assessment.',
    avoid: [...INJECTABLE, 'You have had nose surgery recently'],
  },
  {
    name: 'Fat dissolving injections',
    slug: 'fat-dissolving-injections',
    categorySlug: 'injectables',
    contentStatus: 'ready',
    order: 13,
    promise: 'For small, stubborn pockets of fat, such as a double chin.',
    summary:
      'Doctor-administered injections designed to break down small, stubborn fat pockets such as a double chin. Suitability is assessed at consultation.',
    limits: 'It is not a weight-loss treatment.',
    avoid: INJECTABLE,
    concernSlugs: ['double-chin', 'stubborn-fat'],
  },
]

// On the old site or in the owner's prompt, but not confirmed as offered now: staging only.
const toConfirm = (
  name: string,
  slug: string,
  categorySlug: string,
  contentStatus: 'confirm' | 'historical',
  extra: Partial<TreatmentSeed> = {},
): TreatmentSeed => ({ name, slug, categorySlug, contentStatus, order: 50, ...extra })

const later: TreatmentSeed[] = [
  toConfirm('Microneedling', 'microneedling', 'skin-and-facials', 'historical', {
    summary:
      'Fine needles create micro-channels in the skin to trigger natural repair, helping with texture, open pores and mild scarring.',
    concernSlugs: ['acne-and-acne-scars', 'scars-and-keloids'],
  }),
  toConfirm('Acne and acne scar treatment', 'acne-treatment', 'skin-and-facials', 'historical', {
    summary:
      'Personalised plans that may combine lasers, microneedling, peels or RF microneedling depending on scar type and skin type.',
    concernSlugs: ['acne-and-acne-scars'],
  }),
  toConfirm('Melasma treatment', 'melasma-treatment', 'skin-and-facials', 'confirm', {
    concernSlugs: ['pigmentation-and-melasma'],
  }),
  toConfirm('Dark circles treatment', 'dark-circles-treatment', 'skin-and-facials', 'confirm', {
    concernSlugs: ['dark-circles'],
  }),
  toConfirm('Stretch marks treatment', 'stretch-marks-treatment', 'skin-and-facials', 'confirm', {
    concernSlugs: ['stretch-marks'],
  }),
  toConfirm('Stem cell therapy', 'stem-cell-therapy', 'skin-and-facials', 'confirm', {
    internalNote: 'Evidence and regulatory status to check before it can be published.',
  }),
  toConfirm('Keloid treatment', 'keloid-treatment', 'laser-treatments', 'confirm', {
    concernSlugs: ['scars-and-keloids'],
  }),
  toConfirm('Profhilo', 'profhilo', 'injectables', 'confirm', {
    concernSlugs: ['dull-and-dehydrated-skin'],
    internalNote: 'A product brand: use the name only if the genuine product is used.',
  }),
  toConfirm('Skin boosters', 'skin-boosters', 'injectables', 'confirm', {
    concernSlugs: ['dull-and-dehydrated-skin', 'wrinkles-and-fine-lines'],
  }),
  toConfirm('PRP for face and hair', 'prp-face-and-hair', 'injectables', 'confirm', {
    concernSlugs: ['hair-loss'],
  }),
  toConfirm('Hair exosome treatment', 'hair-exosome', 'hair', 'historical', {
    concernSlugs: ['hair-loss'],
    internalNote:
      'FMA brief: evidence and regulatory status unverified. Do not publish without medical sign-off.',
  }),
  toConfirm('Beard growth treatment', 'beard-growth-treatment', 'hair', 'confirm'),
  toConfirm('Dandruff treatment', 'dandruff-treatment', 'hair', 'confirm', {
    concernSlugs: ['hair-loss'],
  }),
  toConfirm('Fat freezing (cryolipolysis)', 'fat-freezing', 'body', 'historical', {
    summary:
      'A non-surgical treatment that targets localised areas of fat. Not a substitute for weight loss.',
    concernSlugs: ['stubborn-fat'],
  }),
  toConfirm('Double chin reduction', 'double-chin-reduction', 'body', 'confirm', {
    concernSlugs: ['double-chin'],
  }),
  toConfirm('Vitiligo treatment', 'vitiligo-treatment', 'medical-dermatology', 'confirm'),
  toConfirm('Skin allergy treatment', 'skin-allergy-treatment', 'medical-dermatology', 'confirm'),
  toConfirm(
    'Fungal infection treatment',
    'fungal-infection-treatment',
    'medical-dermatology',
    'confirm',
  ),
  toConfirm(
    'Nail infection treatment',
    'nail-infection-treatment',
    'medical-dermatology',
    'confirm',
  ),
]

/*
  Treatment menu of 19 Nov 2026 (FMA_Treatment_Menu_A4_PRINT.pdf). The owner asked on 1 Dec 2026 for
  every menu treatment to have its own page, live, with medical sign-off. Combination items on the
  menu (e.g. PRP with biotin) are options on their parent page, not pages of their own. The menu's
  prices stay off the website (owner, 28 Oct 2026). Screening points are drafts for the doctor.
*/
const LASER = [
  ...ENERGY,
  'You have a recent tan or sunburn',
  'You take medicine that makes your skin sensitive to light, or have used isotretinoin recently',
]
const PLASMA = [
  'You are pregnant or breastfeeding',
  'You have a blood or platelet disorder, or take blood-thinning medicine',
  'You have an active infection at the treatment area',
]
const DRIP = [
  'You are pregnant or breastfeeding',
  'You have kidney, liver or heart disease',
  'You have had a reaction to an injection or drip before',
]

export const menuTreatments: TreatmentSeed[] = [
  // Face lifting & tightening
  {
    name: 'HIFU 7D skin tightening',
    slug: 'hifu-7d',
    categorySlug: 'face-lifting-and-tightening',
    contentStatus: 'ready',
    order: 5,
    promise: 'Focused ultrasound for the face and neck, without surgery.',
    summary:
      "HIFU 7D uses High-Intensity Focused Ultrasound to deliver energy beneath the skin surface on the face and neck, supporting the body's own collagen production. It is a non-surgical option for mild to moderate skin laxity.",
    quickFacts: {
      downtime: 'Most people return to daily activities the same day',
      sessions: 'Decided at consultation',
      resultsVisible: 'Develop gradually and vary by person',
    },
    howItWorks:
      "Focused ultrasound energy reaches the layers beneath the skin without breaking the surface, where it supports the body's own collagen production.",
    limits:
      'It is not a surgical facelift and does not remove excess skin. Your doctor explains how it compares with HIFU 22D for your skin.',
    suits: [
      'Mild to moderate laxity on the face and neck',
      'People who prefer a non-surgical option',
    ],
    avoid: [...ENERGY, 'You have metal implants or a device in the treatment area'],
    concernSlugs: ['sagging-skin'],
    priceFactors: [
      'The areas treated (face, neck)',
      'The number of sessions your doctor recommends',
    ],
    metaTitle: 'HIFU 7D Skin Tightening in Lahore & Karachi',
    metaDescription:
      'Non-surgical HIFU 7D skin tightening for the face and neck at French Medical Aesthetics. Doctor-led consultation; price given at consultation.',
  },

  // Body
  {
    name: 'Body HIFU',
    slug: 'body-hifu',
    categorySlug: 'body',
    contentStatus: 'ready',
    order: 1,
    promise: 'Focused ultrasound for skin firmness on the body.',
    summary:
      'Body HIFU applies focused ultrasound energy beneath the skin on one body area at a time, such as the abdomen, arms or thighs, to support firmness. Areas and sessions are planned at consultation.',
    quickFacts: {
      downtime: 'Most people return to daily activities the same day',
      sessions: 'Decided at consultation',
    },
    howItWorks:
      'Focused ultrasound energy reaches the layers beneath the skin without breaking the surface, one body area at a time.',
    limits: 'It is not liposuction or a weight-loss treatment. Results vary from person to person.',
    suits: ['Mild loss of firmness on the abdomen, arms or thighs'],
    avoid: [...ENERGY, 'You have metal implants or a device in the treatment area'],
    concernSlugs: ['sagging-skin'],
    priceFactors: ['The number of body areas treated', 'The number of sessions'],
    metaTitle: 'Body HIFU Skin Tightening in Lahore & Karachi',
  },
  {
    name: 'Cavitation (body contouring)',
    slug: 'body-contouring',
    categorySlug: 'body',
    contentStatus: 'ready',
    order: 2,
    promise: 'Non-surgical contouring for small areas of stubborn fat.',
    summary:
      'Cavitation uses low-frequency ultrasound on localised areas of fat, such as the abdomen or thighs, as part of a body contouring plan. It is not a substitute for weight loss.',
    quickFacts: { downtime: 'Little to no downtime', sessions: 'A course is usually planned' },
    howItWorks:
      'A handpiece delivers low-frequency ultrasound to the treated area while you lie comfortably. Your doctor plans the areas and the number of sessions.',
    limits:
      'It does not treat obesity and is not a weight-loss method. Results depend on diet and activity, and vary from person to person.',
    suits: ['Small areas of fat that do not shift with diet and exercise'],
    avoid: [
      'You are pregnant or breastfeeding',
      'You have a pacemaker, metal implants or a hernia in the area',
      'You have liver or kidney disease',
    ],
    concernSlugs: ['stubborn-fat'],
    priceFactors: ['The areas treated', 'The number of sessions'],
    metaTitle: 'Cavitation Body Contouring in Lahore & Karachi',
  },

  // Skin & facials
  {
    name: 'Black Doll facial',
    slug: 'black-doll-facial',
    categorySlug: 'skin-and-facials',
    contentStatus: 'ready',
    order: 10,
    promise: 'A carbon and laser facial for pores, oil and a refreshed look.',
    summary:
      'The Black Doll facial is a laser facial in which a thin carbon layer is applied to the skin and then cleared with laser light. It is chosen for oily skin, congested pores and a dull look.',
    quickFacts: { downtime: 'Little to no downtime' },
    limits: 'It is a facial, not a treatment for deep scarring or melasma. Results vary.',
    suits: ['Oily skin', 'Congested pores', 'Dull-looking skin'],
    avoid: LASER,
    concernSlugs: ['dull-and-dehydrated-skin', 'acne-and-acne-scars'],
    metaTitle: 'Black Doll Facial in Lahore & Karachi',
  },
  {
    name: 'Detan facial',
    slug: 'detan-facial',
    categorySlug: 'skin-and-facials',
    contentStatus: 'ready',
    order: 11,
    promise: 'A facial for skin that looks tired and uneven after sun exposure.',
    summary:
      'A facial that cleanses, exfoliates and treats skin that looks uneven or tired after time in the sun. Your doctor chooses the products for your skin type.',
    quickFacts: { downtime: 'None for most people' },
    limits: 'It does not change your natural skin colour. Daily sunscreen helps keep the result.',
    suits: ['Uneven tone after sun exposure', 'Dull-looking skin'],
    avoid: ['You have an active skin infection, sunburn or open wounds'],
    concernSlugs: ['pigmentation-and-melasma', 'dull-and-dehydrated-skin'],
    metaTitle: 'Detan Facial in Lahore & Karachi',
  },
  {
    name: 'Combo facial',
    slug: 'combo-facial',
    categorySlug: 'skin-and-facials',
    contentStatus: 'ready',
    order: 12,
    promise: 'More than one facial treatment, planned as one session.',
    summary:
      'A combo facial brings together more than one of our facial treatments in a single session. Your doctor chooses the combination after looking at your skin.',
    limits: 'The combination depends on your skin on the day. Results vary.',
    suits: ['People who want more than one concern treated in one visit'],
    avoid: ['You have an active skin infection, cold sores or open wounds'],
    concernSlugs: ['dull-and-dehydrated-skin'],
    priceFactors: ['The treatments combined'],
    metaTitle: 'Combo Facial in Lahore & Karachi',
  },
  {
    name: 'Dark lips treatment',
    slug: 'dark-lips-treatment',
    categorySlug: 'skin-and-facials',
    contentStatus: 'ready',
    order: 13,
    promise: 'Treatment for pigmentation on and around the lips.',
    summary:
      'A treatment for pigmentation on and around the lips. Your doctor first looks for the cause, such as sun, smoking or a reaction to a product, and then chooses the method.',
    quickFacts: { sessions: 'Decided at consultation' },
    limits:
      'It does not change your natural lip colour, and results vary. Pigmentation can return if its cause continues.',
    suits: ['Pigmentation on or around the lips'],
    avoid: ['You are pregnant or breastfeeding', 'You have cold sores or an infection on the lips'],
    concernSlugs: ['pigmentation-and-melasma'],
    metaTitle: 'Dark Lips Treatment in Lahore & Karachi',
  },
  {
    name: 'Dark neck treatment',
    slug: 'dark-neck-treatment',
    categorySlug: 'skin-and-facials',
    contentStatus: 'ready',
    order: 14,
    promise: 'Treatment for darker, uneven skin on the neck.',
    summary:
      'A treatment for darker or uneven skin on the neck. Darkening here can be linked to friction, sun or a health condition such as insulin resistance, so your doctor checks the cause first.',
    quickFacts: { sessions: 'Decided at consultation' },
    limits:
      'It does not change your natural skin colour, and results vary. If a health condition is the cause, your doctor may advise a check-up.',
    suits: ['Darker or uneven skin on the neck'],
    avoid: [
      'You are pregnant or breastfeeding',
      'You have an active skin infection or irritation on the neck',
    ],
    concernSlugs: ['pigmentation-and-melasma'],
    metaTitle: 'Dark Neck Treatment in Lahore & Karachi',
  },

  // Laser treatments
  {
    name: 'Pico laser',
    slug: 'pico-laser',
    categorySlug: 'laser-treatments',
    contentStatus: 'ready',
    order: 10,
    promise: 'Very short laser pulses for pigmentation and skin tone.',
    summary:
      'A pico laser delivers laser energy in very short pulses. It is used for pigmentation, uneven tone and skin texture, and is also part of some laser facials.',
    quickFacts: {
      downtime: 'Usually little; some redness is common',
      sessions: 'A course may be recommended',
    },
    limits: 'Pigmentation improves gradually and can return without sun protection. Results vary.',
    suits: ['Pigmentation', 'Uneven tone', 'Texture'],
    avoid: LASER,
    concernSlugs: ['pigmentation-and-melasma'],
    metaTitle: 'Pico Laser in Lahore & Karachi',
  },
  {
    name: 'CO₂ fractional laser',
    slug: 'co2-fractional-laser',
    categorySlug: 'laser-treatments',
    contentStatus: 'ready',
    order: 11,
    promise: 'Laser resurfacing for acne scars and skin texture.',
    summary:
      'A CO₂ fractional laser treats tiny columns of skin at a time, leaving the skin around them intact, to support repair and resurfacing. It is used for acne scars and rough texture. It can be combined with PRGF (plasma rich in growth factors) in the same plan.',
    quickFacts: {
      downtime: 'Redness and peeling for several days',
      sessions: 'A course is usually planned',
    },
    limits:
      'Scars improve gradually; complete removal is not promised. Strict sun protection is needed afterwards.',
    suits: ['Acne scars', 'Rough texture', 'Enlarged pores'],
    avoid: [...LASER, 'You tend to form keloid scars'],
    concernSlugs: ['acne-and-acne-scars', 'scars-and-keloids'],
    priceFactors: ['CO₂ laser alone, or with PRGF', 'The number of sessions'],
    metaTitle: 'CO₂ Fractional Laser for Acne Scars in Lahore & Karachi',
  },
  {
    name: 'Laser hair removal',
    slug: 'laser-hair-removal',
    categorySlug: 'laser-treatments',
    contentStatus: 'ready',
    order: 12,
    promise: 'Diode laser hair reduction for every body area.',
    summary:
      'Diode laser energy targets hair follicles to reduce hair growth over a course of sessions. It can be used on all body areas.',
    quickFacts: {
      sessions: 'A course, spaced a few weeks apart',
      resultsVisible: 'Hair reduces gradually over the course',
    },
    limits:
      'It reduces hair; it does not promise permanent removal. Results depend on hair colour, skin type and hormones, and maintenance sessions may be needed.',
    suits: ['Unwanted hair on the face or body'],
    avoid: LASER,
    concernSlugs: ['unwanted-hair'],
    priceFactors: ['The body areas treated', 'The number of sessions'],
    metaTitle: 'Laser Hair Removal in Lahore & Karachi',
  },
  {
    name: 'Tattoo removal',
    slug: 'tattoo-removal',
    categorySlug: 'laser-treatments',
    contentStatus: 'ready',
    order: 13,
    promise: 'Laser treatment to fade unwanted tattoos.',
    summary:
      'Laser energy breaks tattoo ink into smaller particles that the body clears gradually over several sessions.',
    quickFacts: { sessions: 'Several, spaced weeks apart' },
    limits:
      'The number of sessions depends on ink colour, depth and age. Some colours fade less, and complete removal is not promised.',
    suits: ['Unwanted tattoos'],
    avoid: [...LASER, 'You tend to form keloid scars'],
    priceFactors: ['The size and colours of the tattoo', 'The number of sessions'],
    metaTitle: 'Laser Tattoo Removal in Lahore & Karachi',
  },
  {
    name: 'Mole removal',
    slug: 'mole-removal',
    categorySlug: 'laser-treatments',
    contentStatus: 'ready',
    order: 14,
    promise: 'Removal of harmless moles, after a doctor checks them.',
    summary:
      'A doctor examines the mole first and, if it is suitable, removes it with the method that fits its size and position.',
    limits:
      'A mole that has changed in size, shape or colour may need a specialist check before removal. A small mark can remain.',
    suits: ['Harmless moles you would like removed'],
    avoid: [
      'You are pregnant',
      'The mole has changed recently, bleeds or itches (it is checked first)',
      'You tend to form keloid scars',
    ],
    metaTitle: 'Mole Removal in Lahore & Karachi',
  },

  // Injectables
  {
    name: 'Face PRP',
    slug: 'face-prp',
    categorySlug: 'injectables',
    contentStatus: 'ready',
    order: 10,
    promise: 'Platelet-rich plasma from your own blood, for skin quality.',
    summary:
      'A small amount of your blood is drawn and processed to prepare platelet-rich plasma (PRP), which is applied to or injected into the face to support skin quality. It can be combined with mesotherapy in the same session.',
    quickFacts: {
      downtime: 'Some redness for a day or two',
      sessions: 'A course may be recommended',
    },
    limits: 'Results develop gradually and vary from person to person.',
    suits: ['Dull or tired-looking skin', 'Fine lines', 'Uneven texture'],
    avoid: PLASMA,
    concernSlugs: ['dull-and-dehydrated-skin', 'wrinkles-and-fine-lines'],
    priceFactors: ['PRP alone, or PRP with mesotherapy', 'The number of sessions'],
    metaTitle: 'Face PRP in Lahore & Karachi',
  },
  {
    name: 'Face mesotherapy',
    slug: 'mesotherapy',
    categorySlug: 'injectables',
    contentStatus: 'ready',
    order: 11,
    promise: 'Micro-injections of nourishing ingredients into the skin.',
    summary:
      'Mesotherapy places tiny amounts of skin-nourishing ingredients into the skin with very fine needles, to support hydration and glow. Your doctor chooses the formula for your skin. It can be combined with PRP.',
    quickFacts: {
      downtime: 'Small bumps or redness for a day or two',
      sessions: 'A course may be recommended',
    },
    limits: 'Results develop gradually and vary from person to person.',
    suits: ['Dehydrated or dull-looking skin'],
    avoid: INJECTABLE,
    concernSlugs: ['dull-and-dehydrated-skin'],
    priceFactors: ['Mesotherapy alone, or with PRP', 'The number of sessions'],
    metaTitle: 'Face Mesotherapy in Lahore & Karachi',
  },

  // Hair
  {
    name: 'Hair PRP',
    slug: 'hair-prp',
    categorySlug: 'hair',
    contentStatus: 'ready',
    order: 1,
    promise: 'Platelet-rich plasma from your own blood, for the scalp.',
    summary:
      'Platelet-rich plasma (PRP) is prepared from a small sample of your own blood and injected into the scalp to support hair health. It can be combined with biotin.',
    quickFacts: {
      sessions: 'A course, usually a few weeks apart',
      resultsVisible: 'Over several months',
    },
    limits:
      'Not everyone is a suitable candidate, and results vary. Your doctor checks the cause of hair loss first.',
    suits: ['Thinning hair', 'Early hair loss'],
    avoid: PLASMA,
    concernSlugs: ['hair-loss'],
    priceFactors: ['PRP alone, or PRP with biotin', 'The number of sessions'],
    metaTitle: 'Hair PRP in Lahore & Karachi',
  },
  {
    name: 'Hair stem cell treatment',
    slug: 'hair-stem-cell',
    categorySlug: 'hair',
    contentStatus: 'ready',
    order: 2,
    promise: 'A scalp treatment for thinning hair, planned by your doctor.',
    summary:
      'A scalp treatment for thinning hair, applied by the doctor in a course of sessions. It can be combined with PRGF (plasma rich in growth factors). Your doctor explains the product used and whether it suits you.',
    quickFacts: { sessions: 'A course, decided at consultation' },
    limits:
      'Results vary and are not promised. Your doctor checks the cause of hair loss before recommending it.',
    suits: ['Thinning hair'],
    avoid: PLASMA,
    concernSlugs: ['hair-loss'],
    priceFactors: ['The treatment alone, or with PRGF', 'The number of sessions'],
    metaTitle: 'Hair Stem Cell Treatment in Lahore & Karachi',
  },
  {
    name: 'Scalp PRGF',
    slug: 'scalp-prgf',
    categorySlug: 'hair',
    contentStatus: 'ready',
    order: 3,
    promise: 'Plasma rich in growth factors, from your own blood, for the scalp.',
    summary:
      'PRGF (plasma rich in growth factors) is prepared from a small sample of your own blood and injected into the scalp to support hair health.',
    quickFacts: { sessions: 'A course, decided at consultation' },
    limits: 'Not everyone is a suitable candidate, and results vary.',
    suits: ['Thinning hair', 'Early hair loss'],
    avoid: PLASMA,
    concernSlugs: ['hair-loss'],
    metaTitle: 'Scalp PRGF in Lahore & Karachi',
  },

  // Wellness & IV drips
  {
    name: 'Glutathione drip',
    slug: 'glutathione-drip',
    categorySlug: 'wellness',
    contentStatus: 'ready',
    order: 1,
    promise: 'A doctor-supervised IV drip with glutathione, an antioxidant.',
    summary:
      'Glutathione is an antioxidant the body makes itself. In this treatment it is given as an IV drip, under medical supervision, after a doctor has assessed you.',
    quickFacts: { sessionTime: 'Given as a drip while you rest' },
    limits:
      'We do not promise any change to your skin colour. Your doctor explains what to expect and whether it suits you.',
    suits: ['Adults assessed as suitable by the doctor'],
    avoid: DRIP,
    metaTitle: 'Glutathione Drip in Lahore & Karachi',
  },
  {
    name: 'Multivitamin drip',
    slug: 'multivitamin-drip',
    categorySlug: 'wellness',
    contentStatus: 'ready',
    order: 2,
    promise: 'A doctor-supervised IV drip of vitamins.',
    summary:
      'A blend of vitamins given as an IV drip, under medical supervision, after a doctor has assessed you.',
    quickFacts: { sessionTime: 'Given as a drip while you rest' },
    limits:
      'It does not replace a balanced diet or treatment for a medical condition. Results vary.',
    suits: ['Adults assessed as suitable by the doctor'],
    avoid: DRIP,
    metaTitle: 'Multivitamin Drip in Lahore & Karachi',
  },
  {
    name: 'Cupping',
    slug: 'cupping',
    categorySlug: 'wellness',
    contentStatus: 'ready',
    order: 3,
    promise: 'Traditional cupping, in a clinical setting.',
    summary:
      'Cups are placed on the skin to create gentle suction. It is done with single-use, sterile equipment, after a consultation.',
    quickFacts: { downtime: 'Round marks on the skin for a few days are normal' },
    limits: 'It is not a treatment for a medical condition.',
    suits: ['Adults assessed as suitable at consultation'],
    avoid: [
      'You are pregnant',
      'You have a bleeding disorder or take blood-thinning medicine',
      'You have broken skin or an infection in the area',
    ],
    metaTitle: 'Cupping in Lahore & Karachi',
  },
  {
    name: 'Diet plan',
    slug: 'diet-plan',
    categorySlug: 'wellness',
    contentStatus: 'ready',
    order: 4,
    promise: 'A personal eating plan, made after your consultation.',
    summary:
      'A diet plan made for you after a consultation about your goals, routine and health. It can support body treatments such as cavitation.',
    limits: 'It is not a crash diet. Results depend on following the plan and vary.',
    suits: ['People who want a structured eating plan alongside body treatments'],
    avoid: ['You have a medical condition that needs a specialist diet (tell your doctor)'],
    concernSlugs: ['stubborn-fat'],
    metaTitle: 'Diet Plan in Lahore & Karachi',
  },
]

export const treatments: TreatmentSeed[] = [...ready, ...menuTreatments, ...later]

// General answers use only confirmed facts (consultation policy, branches, the no-price decision).
export const clinicFaqs: FaqSeed[] = [
  {
    question: 'Is the consultation free at French Medical Aesthetics?',
    answer:
      'It depends on the branch. A consultation with AI skin analysis is free at DHA Phase 4 and MM Alam Road in Lahore and at Bahadurabad in Karachi. At Allama Iqbal Town a consultation fee applies.',
  },
  {
    question: 'How much do aesthetic treatments cost?',
    answer:
      'The price depends on your treatment plan, so it is given at your consultation once your doctor has assessed your skin. You can also ask for a quote on WhatsApp.',
  },
  {
    question: 'How do I book a consultation?',
    answer:
      'Message us on WhatsApp or use the booking form, and tell us your preferred branch and treatment. The branch team then confirms a time with you on WhatsApp.',
  },
  {
    question: 'Does every branch offer every treatment?',
    answer:
      'Yes. Every treatment is available at all four branches, three in Lahore and one in Karachi.',
  },
  {
    question: 'Who decides which treatment is right for me?',
    answer:
      'You decide with your doctor. Every treatment starts with an in-person medical assessment, where your doctor explains your options.',
  },
  {
    question: 'Will I see results after one session?',
    answer:
      'It depends on the treatment, and results vary from person to person. Your doctor explains what to expect, and how many sessions they recommend, at your consultation.',
  },
  {
    question: 'Can I send a photo before my visit?',
    answer:
      'Yes. Send us a photo on WhatsApp for a free assessment. Suitability is always confirmed at an in-person consultation.',
  },
  {
    question: 'Where are your clinics in Lahore and Karachi?',
    answer:
      'We have four branches: three in Lahore (DHA Phase 4, Allama Iqbal Town, and MM Alam Road, Gulberg III) and one in Karachi (Bahadurabad).',
  },
  {
    treatmentSlug: 'botox',
    question: 'How long does Botox take to work?',
    answer:
      'Usually 3 to 7 days. The effect starts to show in that time, with the full effect at 10 to 14 days. Results vary from person to person.',
  },
  {
    treatmentSlug: 'botox',
    question: 'How long does Botox last?',
    answer: 'Typically 3 to 4 months. The treatment can then be repeated.',
  },
].map((faq, i) => ({
  business: 'clinic' as const,
  status: 'confirmed' as const,
  order: i + 1,
  ...faq,
}))

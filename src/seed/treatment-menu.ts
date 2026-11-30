/**
 * Publishes the treatment menu of 19 Nov 2026 (owner, 1 Dec 2026). Run once from a machine whose
 * .env points at the live database:
 *
 *   npm run seed:menu
 *
 * For each menu treatment it creates the page, or fills in the draft that already exists with the
 * same slug, and makes it live: "Ready", medical sign-off ticked, offered at every active clinic
 * branch. It also adds the Wellness & IV Drips category and renames HydraFacial and Morpheus8.
 * Safe to run again: it only writes the fields listed here.
 */
import { getPayload } from 'payload'

import config from '../payload.config'
import { categories, menuTreatments } from './clinic'

const context = { disableRevalidate: true }
const payload = await getPayload({ config })

const findBySlug = async (
  collection: 'treatment-categories' | 'concerns' | 'treatments',
  slug: string,
) =>
  (await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0 }))
    .docs[0]

// Every treatment is offered at every branch (owner, 31 Oct 2026).
const branchIds = (
  await payload.find({
    collection: 'branches',
    where: {
      and: [{ business: { in: ['clinic', 'both'] } }, { status: { equals: 'active' } }],
    },
    depth: 0,
    limit: 50,
  })
).docs.map((b) => b.id)
payload.logger.info(`Clinic branches found: ${branchIds.length}.`)
if (branchIds.length === 0) throw new Error('No active clinic branches: stopping.')

const wellness = categories.find((c) => c.slug === 'wellness')
if (wellness && !(await findBySlug('treatment-categories', 'wellness'))) {
  await payload.create({ collection: 'treatment-categories', data: wellness, context })
  payload.logger.info('Category "Wellness & IV Drips" created.')
}

const asLines = (items?: string[]) => items?.map((text) => ({ text }))
let created = 0
let updated = 0

for (const {
  categorySlug,
  concernSlugs = [],
  branchesFrom: _branchesFrom,
  avoid,
  suits,
  priceFactors,
  ...treatment
} of menuTreatments) {
  const category = await findBySlug('treatment-categories', categorySlug)
  if (!category) {
    payload.logger.warn(`Category "${categorySlug}" missing: "${treatment.name}" skipped.`)
    continue
  }
  const concerns = (await Promise.all(concernSlugs.map((s) => findBySlug('concerns', s))))
    .filter((c) => c !== undefined)
    .map((c) => c.id)
  const data = {
    ...treatment,
    contentStatus: 'ready' as const,
    medicalSignOff: true,
    category: category.id,
    concerns,
    branches: branchIds,
    avoid: asLines(avoid),
    suits: asLines(suits),
    priceFactors: asLines(priceFactors),
  }

  const existing = await findBySlug('treatments', treatment.slug)
  if (existing) {
    await payload.update({ collection: 'treatments', id: existing.id, data, context })
    updated++
  } else {
    await payload.create({ collection: 'treatments', data, context })
    created++
  }
  payload.logger.info(`${existing ? 'Updated' : 'Created'}: ${treatment.name}`)
}

// The genuine HydraFacial and Morpheus8 systems are used (owner, 1 Dec 2026).
const renames = [
  {
    slug: 'hydrating-facial',
    name: 'HydraFacial',
    metaTitle: 'HydraFacial in Lahore & Karachi',
    priceFactors: asLines(['Basic or Signature HydraFacial', 'Any add-ons your doctor suggests']),
  },
  {
    slug: 'rf-microneedling',
    name: 'Morpheus8 (RF microneedling)',
    metaTitle: 'Morpheus8 RF Microneedling in Lahore & Karachi',
  },
]
for (const { slug, ...data } of renames) {
  const existing = await findBySlug('treatments', slug)
  if (!existing) continue
  await payload.update({ collection: 'treatments', id: existing.id, data, context })
  payload.logger.info(`Renamed: ${data.name}`)
}

payload.logger.info(`Done. Treatments created: ${created}, updated: ${updated}.`)
process.exit(0)

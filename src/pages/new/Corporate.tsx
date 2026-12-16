import { Presentation, Leaf, Briefcase, HardHat } from 'lucide-react'
import Section, { SectionHeading } from '../../components/Section'
import {
  ConceptNote,
  FocusCta,
  FocusHero,
  ImageGrid,
  Pillars,
  PrimaryLink,
  SecondaryLink,
} from '../../components/Focus'
import { AIRLINES, CONCEPT_NOTICE, CO_BRANDED, CUSTOM_SHAPES } from '../../data/focus'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

const USES = [
  {
    Icon: Presentation,
    title: 'Events and congresses',
    body: 'A giveaway designed to be kept: clip it to a bag and refill it long after the stand comes down.',
  },
  {
    Icon: Leaf,
    title: 'Sustainability',
    body: 'One reusable pouch in place of single-use bottles, at events, on board and in the office.',
  },
  {
    Icon: Briefcase,
    title: 'Staff travel',
    body: 'A travel-kit item for employees on the road, in your own brand colours.',
  },
  {
    Icon: HardHat,
    title: 'Field teams',
    body: 'Mining, energy and infrastructure crews working off-grid, away from reliable drinking water.',
  },
]

// Each fact restates the hero lede; none is a new claim.
const HERO_FACTS = [
  { value: 'Whole face', label: 'Your brand across the full pouch' },
  { value: 'Your shape', label: 'Custom-shaped pouches' },
  { value: 'Refillable', label: 'Designed to be refilled, not thrown away' },
]

export default function Corporate() {
  useDocumentMeta(
    'Corporate | Co-branded HYDRGEL water pouches',
    'Co-branded and custom-shaped HYDRGEL water purification pouches for events, airlines, staff travel and field teams. Patented cryogel technology.',
    '/corporate',
  )
  return (
    <main id="main">
      <FocusHero
        eyebrow="Corporate"
        title="Your brand on clean water"
        lede="A logo on a single-use bottle ends up in the bin. A HYDRGEL pouch is designed to be refilled, so your brand stays in use. It can carry your brand across the whole face or take your shape."
        image="/images/focus/corporate-expo.webp"
        alt="Concept: pouches printed with a placeholder brand handed out at a technology expo stand"
        imageNote={CONCEPT_NOTICE}
        tone="dark"
        accent="brand"
        facts={HERO_FACTS}
      >
        <PrimaryLink to="/contact" onDark>
          Discuss a partnership
        </PrimaryLink>
        <SecondaryLink to="#co-branded" onDark>
          See the concepts
        </SecondaryLink>
      </FocusHero>

      <Section tone="sunken">
        <SectionHeading eyebrow="Where it works" title="Four ways a brand puts it to use" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {USES.map(({ Icon, title, body }) => (
            <div key={title} className="bg-white rounded-2xl border border-gray-200 p-6">
              <Icon className="h-6 w-6 text-blue-600" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="co-branded">
        <SectionHeading
          eyebrow="Co-branded packs"
          title="The whole pouch in your colours"
          lede="Your identity takes the whole face of the pouch. HYDRGEL appears as a small mark in the corner."
        />
        <ImageGrid items={CO_BRANDED} />
        <ConceptNote />
      </Section>

      <Section tone="sunken">
        <SectionHeading
          eyebrow="Custom shapes"
          title="Or make the pouch your shape"
          lede="A flexible pouch does not have to be a rectangle. It can take the outline of a logo or a product."
        />
        <ImageGrid items={CUSTOM_SHAPES} />
        <ConceptNote />
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Airlines and travel retail"
          title="In your livery, on board and in store"
          lede="An amenity-kit item, an in-flight shop product or a duty-free line, finished in the airline’s own livery."
        />
        <ImageGrid items={AIRLINES} />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <img
            src="/images/focus/consumer-inflight.webp"
            alt="Concept: an in-flight shop magazine with a placeholder airline pouch on the cover"
            width={1376}
            height={768}
            loading="lazy"
            className="w-full rounded-2xl"
          />
          <img
            src="/images/focus/corporate-congress.webp"
            alt="Concept: pouches printed with a placeholder brand at a medical congress stand"
            width={1376}
            height={768}
            loading="lazy"
            className="w-full rounded-2xl"
          />
        </div>
        <ConceptNote />
      </Section>

      <Pillars compact title="Why partner with HYDRGEL" />

      <FocusCta
        title="Put your name on clean water"
        body="Tell us about the event, route or team you have in mind. We will come back with formats, timelines and minimum runs."
        cta="Discuss a partnership"
      />
    </main>
  )
}

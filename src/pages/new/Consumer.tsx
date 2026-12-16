import { Plane, Mountain, House } from 'lucide-react'
import Section, { SectionHeading } from '../../components/Section'
import {
  ConceptNote,
  EfficacyTable,
  FocusCta,
  FocusHero,
  HowItWorks,
  ImageGrid,
  Pillars,
  PrimaryLink,
  SecondaryLink,
} from '../../components/Focus'
import { REGIONAL_EDITIONS } from '../../data/focus'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

const USES = [
  {
    Icon: Plane,
    title: 'Travel',
    body: 'Refill from a hotel or airport tap instead of buying bottled water at every stop.',
  },
  {
    Icon: Mountain,
    title: 'Outdoors',
    body: 'Hiking, camping and festivals. Clip it to a bag and refill at the taps along the way.',
  },
  {
    Icon: House,
    title: 'Home preparedness',
    body: 'Keep a light, reusable pouch in the emergency kit for the day the supply is interrupted.',
  },
]

// Each fact restates the hero lede; none is a new claim.
const HERO_FACTS = [
  { value: '3 minutes', label: 'Fill from a tap, wait, drink' },
  { value: 'No power', label: 'No pump and nothing to charge' },
  { value: 'No cartridge', label: 'One reusable pouch, nothing to replace' },
]

export default function Consumer() {
  useDocumentMeta(
    'Consumer | HYDRGEL personal water purification pouch',
    'A reusable HYDRGEL pouch for travel, the outdoors and home emergency kits. Fill, wait 3 minutes, drink. No power, no pump, no cartridge.',
    '/consumer',
  )
  return (
    <main id="main">
      <FocusHero
        eyebrow="Consumer"
        title="Clean water wherever you travel"
        lede="Carry bottles, or trust the tap. A reusable HYDRGEL pouch is a third option: fill it from a tap, wait 3 minutes, drink. No power, no pump and no cartridge to replace."
        image="/images/focus/consumer-hero.webp"
        alt="Travellers in an airport carrying and drinking from HYDRGEL pouches"
        imageNote="Concept visual. The pouch is in development."
        tone="dark"
        accent="wherever"
        facts={HERO_FACTS}
      >
        <PrimaryLink to="/contact" onDark>
          Register interest
        </PrimaryLink>
        <SecondaryLink to="#how-it-works" onDark>
          How it works
        </SecondaryLink>
      </FocusHero>

      <Section tone="sunken">
        <SectionHeading eyebrow="Made for" title="Travel, trails and the emergency kit" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {USES.map(({ Icon, title, body }) => (
            <div key={title} className="bg-white rounded-2xl border border-gray-200 p-6">
              <Icon className="h-6 w-6 text-blue-600" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-600">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      <HowItWorks />

      <Pillars
        compact
        title="One pouch in place of a pump, a UV pen and spare cartridges"
        image={{
          src: '/images/focus/pouch-vs-kit.webp',
          alt: 'Concept: on one side a hand pump, a UV pen with batteries, spare cartridges and plastic bottles; on the other a single HYDRGEL pouch and its sachet',
          width: 1264,
          height: 848,
        }}
      />

      <Section>
        <SectionHeading
          eyebrow="Regional editions"
          title="One pouch, made local"
          lede="Six regional designs of the same pouch. The formulation can be adapted, so each edition could later be tuned to the water it is most likely to meet, subject to testing."
        />
        <ImageGrid items={REGIONAL_EDITIONS} cols={6} />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <img
            src="/images/focus/consumer-lineup.webp"
            alt="Concept: the regional HYDRGEL range lined up together"
            width={1600}
            height={893}
            loading="lazy"
            className="w-full rounded-2xl"
          />
          <img
            src="/images/focus/consumer-dutyfree.webp"
            alt="Concept: HYDRGEL pouches on a travel retail shelf"
            width={1600}
            height={893}
            loading="lazy"
            className="w-full rounded-2xl"
          />
        </div>
        <ConceptNote />
      </Section>

      <Section tone="sunken">
        <SectionHeading
          eyebrow="The evidence"
          title="Tested on bacteria: the lab results"
          lede="Lab-proven on bacteria. Further contaminants are in active testing."
        />
        <EfficacyTable />
      </Section>

      <FocusCta
        title="Be first to carry one"
        body="The consumer pouch is in development. Tell us where you would use it and we will let you know when it is available."
        cta="Register interest"
      />
    </main>
  )
}

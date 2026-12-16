import { Link } from 'react-router-dom'
import { Droplets, Container as ContainerIcon, ArrowRight, CheckCircle } from 'lucide-react'
import Section, { SectionHeading } from '../components/Section'
import { FocusHero } from '../components/Focus'
import Container from '../components/Container'
import ProcessDiagram from '../components/ProcessDiagram'
import BeliefBanner from '../components/BeliefBanner'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { CORPORATE } from '../data/investor'

const OFFERINGS = [
  {
    Icon: Droplets,
    phase: 'Phase one',
    title: 'HYDRGEL pouches',
    body: 'A pre-manufactured, lightweight pouch using cryogel technology to treat water in about three minutes. Designed for repeated use.',
    image: '/images/pack.jpg',
    alt: 'HYDRGEL personal water purification pouches',
  },
  {
    Icon: ContainerIcon,
    phase: 'Phase two',
    title: 'HYDRLAB',
    body: 'A container-based laboratory and production unit for disaster zones. It is designed to analyse local water threats and produce customised HYDRGEL pouches on site within hours.',
    image: '/images/manu.jpg',
    alt: 'HYDRLAB container-based mobile laboratory and production unit',
  },
]

const PRINCIPLES = [
  'Purification happens in the gel, not across a membrane, so the formulation can be adapted to local contamination instead of assuming a single threat.',
  'No power, no replacement filters, no maintenance. Nothing that a closed border or a failed grid can switch off.',
  'Ship grams, not litres. It is easier to move purification to people than to move water to them.',
]

export default function About() {
  useDocumentMeta(
    'About | HYDRGEL',
    'HYDRGEL is a Singapore water technology company addressing global water insecurity with a patented cryogel purification platform licensed from Nanyang Technological University.',
    '/about',
  )

  return (
    <>
      <main id="main">
        <FocusHero
          tone="dark"
          compact
          eyebrow="About HYDRGEL"
          title="Ending the world’s thirst"
          accent="thirst"
          lede="2.1 billion people lack access to safe drinking water (WHO/UNICEF, 2025), and floods, pollution and conflict keep cutting supply. HYDRGEL is a Singapore company building a patented cryogel pouch that treats water with no power and no replacement filters."
          image="/images/focus/hero-reveal.webp"
          alt="A HYDRGEL pouch standing in a pool of clear water"
        />

        <Section tone="sunken">
          <SectionHeading
            eyebrow="Origin"
            title="Born from a university, built by operators"
            lede="HYDRGEL came out of a venture-build between the Singapore Deep-Tech Alliance and Nanyang Technological University. The model pairs university research with founders who have taken technology to market before."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                k: 'The science',
                v: 'A cryogel purification platform developed at NTU’s Nanyang Environment and Water Research Institute, protected by US patent 10,939,677 B2.',
              },
              {
                k: 'The licence',
                v: 'An exclusive worldwide licence signed with NTUitive in November 2024, giving HYDRGEL global commercial rights to the platform.',
              },
              {
                k: 'The company',
                v: 'Incorporated in Singapore in June 2024 to take the technology from a laboratory result on bacteria into field pilots.',
              },
            ].map((x) => (
              <div key={x.k} className="bg-white border rounded-2xl p-6">
                <h3 className="font-semibold text-green-700 mb-2">{x.k}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{x.v}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="What we do" title="Two products, two phases" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OFFERINGS.map(({ Icon, phase, title, body, image, alt }) => (
              <div key={title} className="border rounded-2xl overflow-hidden flex flex-col">
                <img
                  src={image}
                  alt={alt}
                  loading="lazy"
                  className="w-full h-52 sm:h-60 object-cover"
                />
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <Icon className="h-6 w-6 text-blue-600" />
                    <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
                      {phase}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-green-700 mb-2">{title}</h3>
                  <p className="text-gray-600 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section tone="sunken">
          <SectionHeading eyebrow="How it works" title="A platform, not a filter" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <ul className="space-y-4">
                {PRINCIPLES.map((p) => (
                  <li key={p} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="ml-3 text-gray-700 leading-relaxed">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ProcessDiagram />
          </div>
        </Section>

        {/* White, not sunken: it now follows the sunken "How it works" section. */}
        <Section>
          <SectionHeading eyebrow="Corporate" title="Company facts" />
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORPORATE.map((f) => (
              <div key={f.label} className="bg-white rounded-2xl p-6 border">
                <dt className="text-xs uppercase tracking-wider text-gray-500">{f.label}</dt>
                <dd className="mt-2 text-gray-900 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <section className="bg-blue-600 text-white py-16 md:py-20">
          <Container>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-balance">
                  Meet the people behind it
                </h2>
                <p className="mt-2 text-blue-50">
                  The founders, and the NTU scientists who invented the platform.
                </p>
              </div>
              <Link
                to="/team"
                className="inline-flex items-center justify-center gap-2 font-display font-semibold bg-white text-blue-600 px-7 py-3 rounded-md hover:bg-gray-100 transition-colors flex-shrink-0"
              >
                See the team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Container>
        </section>
      </main>

      <BeliefBanner />
    </>
  )
}

/**
 * HYDRGEL news index.
 *
 * Every entry below is a real, externally verifiable event or publication.
 * `date` is the occurrence date of the event, or the publication date of the
 * linked primary source where the two differ. Summaries are written for this
 * site — no source text is reproduced. `source` always points at the primary
 * publisher (UN agency, regulator, journal, national water authority) rather
 * than at secondary coverage, wherever one exists.
 *
 * Selection is editorial: items were chosen for relevance to point-of-need
 * purification, emergency response and water-technology investment.
 */

export type Category = 'Crisis' | 'Policy' | 'Research' | 'Industry' | 'HYDRGEL'

export interface NewsItem {
  /**
   * Stable unique key, `YYYY-MM-DD-short-slug`. Used to look up the long-form
   * story in `stories.ts` and as the React list key. Dates alone are not safe
   * for this — two significant water events can fall on the same day.
   */
  id: string
  /** ISO 8601, YYYY-MM-DD. */
  date: string
  title: string
  summary: string
  category: Category
  region: string
  source: string
  url: string
}

export const CATEGORIES: Category[] = ['Crisis', 'Policy', 'Research', 'Industry', 'HYDRGEL']

/** Tailwind classes per category, used for the card accent and filter chips. */
export const CATEGORY_STYLES: Record<Category, { chip: string; tile: string }> = {
  Crisis: { chip: 'bg-red-100 text-red-700', tile: 'from-red-400 to-red-600' },
  Policy: { chip: 'bg-purple-100 text-purple-700', tile: 'from-purple-400 to-purple-600' },
  Research: { chip: 'bg-teal-100 text-teal-700', tile: 'from-teal-400 to-teal-600' },
  Industry: { chip: 'bg-slate-100 text-slate-700', tile: 'from-slate-400 to-slate-600' },
  HYDRGEL: { chip: 'bg-green-100 text-green-700', tile: 'from-green-400 to-green-600' },
}

export const NEWS: NewsItem[] = [
  // ---------------------------------------------------------------- 2024 ---
  {
    id: '2024-09-05-el-ni-o-drought-pushes',
    date: '2024-09-05',
    title: 'El Niño drought pushes six Southern African states into emergency',
    summary:
      'Botswana, Lesotho, Malawi, Namibia, Zambia and Zimbabwe all declared national disasters as an El Niño-driven drought cut rainfall to the lowest levels in four decades. More than 30 million people were affected, with collapsing water supply infrastructure feeding cholera and other waterborne disease outbreaks across the region.',
    category: 'Crisis',
    region: 'Southern Africa',
    source: 'UN OCHA',
    url: 'https://www.unocha.org/publications/report/mozambique/southern-africa-el-nino-regional-humanitarian-overview-september-2024',
  },
  {
    id: '2024-10-01-hurricane-helene-leaves-asheville-without',
    date: '2024-10-01',
    title: 'Hurricane Helene leaves Asheville without drinkable water for weeks',
    summary:
      'Helene washed out the transmission lines feeding Asheville from the North Fork reservoir, which supplies roughly 80 percent of the city. Turbidity rendered the reservoir unusable and residents went without potable tap water for close to two months — a stark illustration of how quickly a modern municipal system can fail.',
    category: 'Crisis',
    region: 'United States',
    source: 'Blue Ridge Public Radio',
    url: 'https://www.bpr.org/2024-10-01/water-supplies-are-dwindling-in-asheville-after-helenes-devastation',
  },
  {
    id: '2024-10-08-us-epa-finalises-rule-requiring',
    date: '2024-10-08',
    title: 'US EPA finalises rule requiring lead pipe replacement within ten years',
    summary:
      'The Lead and Copper Rule Improvements oblige drinking water systems across the United States to identify and replace lead service lines within a decade, tighten testing requirements and lower the action threshold for lead exposure. It is the most significant US drinking water regulation in a generation.',
    category: 'Policy',
    region: 'United States',
    source: 'US EPA',
    url: 'https://www.epa.gov/newsreleases/biden-harris-administration-issues-final-rule-requiring-replacement-lead-pipes-within',
  },
  {
    id: '2024-10-19-global-oral-cholera-vaccine-stockpile',
    date: '2024-10-19',
    title: 'Global oral cholera vaccine stockpile runs empty',
    summary:
      'WHO confirmed the emergency stockpile of oral cholera vaccine had been fully drawn down, with no doses available for allocation. Requests reached 61 million doses against a fraction of that in supply, forcing single-dose campaigns and shifting the burden of outbreak control onto water and sanitation measures.',
    category: 'Crisis',
    region: 'Global',
    source: 'Health Policy Watch',
    url: 'https://healthpolicy-watch.news/global-stockpile-is-empty-but-cholera-vaccines-are-being-shipped/',
  },
  {
    id: '2024-10-29-valencia-flash-floods-kill-237',
    date: '2024-10-29',
    title: 'Valencia flash floods kill 237 after a year of rain falls in eight hours',
    summary:
      'Chiva recorded close to 500 mm of rain in eight hours, turning streets into rivers across the Valencia region. The disaster killed 237 people and caused roughly €10.7 billion in damage, and became a reference case in Europe for how fast potable supply and sanitation collapse under extreme rainfall.',
    category: 'Crisis',
    region: 'Spain',
    source: 'NASA Earth Observatory',
    url: 'https://earthobservatory.nasa.gov/images/153533/valencia-floods',
  },
  {
    id: '2024-11-21-cop29-launches-baku-declaration-water',
    date: '2024-11-21',
    title: 'COP29 launches the Baku Declaration on Water for Climate Action',
    summary:
      'Governments and institutions endorsed a declaration tying water explicitly to climate mitigation and adaptation policy, calling for basin-level cooperation and for water measures to be written into national climate plans. Endorsements passed fifty national governments within weeks of launch.',
    category: 'Policy',
    region: 'Global',
    source: 'COP29 Presidency',
    url: 'https://cop29.az/en/pages/cop29-declaration-on-water-for-climate-action',
  },
  {
    id: '2024-11-30-hydrgel-signs-exclusive-worldwide-licence',
    date: '2024-11-30',
    title: 'HYDRGEL signs exclusive worldwide licence with NTUitive',
    summary:
      'HYDRGEL secured an exclusive worldwide licence from NTUitive, the innovation and enterprise company of Nanyang Technological University, covering the cryogel purification platform protected by US patent 10,939,677 B2. The agreement gives HYDRGEL global commercial rights to the underlying materials science.',
    category: 'HYDRGEL',
    region: 'Singapore',
    source: 'NTUitive',
    url: 'https://www.ntuitive.sg/',
  },
  {
    id: '2024-12-10-cholera-deaths-climb-half-outbreaks',
    date: '2024-12-10',
    title: 'Cholera deaths climb by half as outbreaks outpace response',
    summary:
      'WHO reporting showed cholera cases up around 5 percent year on year while deaths rose by roughly 50 percent, exceeding 6,000. The pattern pointed to late detection and degraded water and sanitation infrastructure in conflict-affected states rather than to any change in the pathogen itself.',
    category: 'Crisis',
    region: 'Global',
    source: 'World Health Organization',
    url: 'https://www.who.int/emergencies/disease-outbreak-news/item/2025-DON579',
  },

  // ---------------------------------------------------------------- 2025 ---
  {
    id: '2025-01-10-los-angeles-wildfires-trigger-first-ever',
    date: '2025-01-10',
    title: 'Los Angeles wildfires trigger first-ever "do not drink" notices',
    summary:
      'As fires swept Palisades and Altadena, utilities warned residents not to drink or boil tap water. Heat had partially melted plastic pipework and meters, releasing benzene and other contaminants into the distribution network. Pasadena issued a do-not-drink notice for the first time in more than a century of operation.',
    category: 'Crisis',
    region: 'United States',
    source: 'NPR',
    url: 'https://www.npr.org/sections/shots-health-news/2025/01/11/nx-s1-5254227/la-fires-palisades-water-advisories',
  },
  {
    id: '2025-02-11-water-technology-funding-hits-record',
    date: '2025-02-11',
    title: 'Water technology funding hits a record — and stays a rounding error',
    summary:
      'Global water tech investment reached roughly $1.12 billion across 2024, up about 29 percent year on year. The same analyses put water at just one to two percent of total climate tech funding, a striking mismatch against the scale of the problem it addresses.',
    category: 'Industry',
    region: 'Global',
    source: 'Net Zero Insights',
    url: 'https://netzeroinsights.com/resources/water-tech-startups-to-watch/',
  },
  {
    id: '2025-03-10-unicef-nine-ten-people-gaza',
    date: '2025-03-10',
    title: 'UNICEF: nine in ten people in Gaza cannot access safe drinking water',
    summary:
      'Power and fuel restrictions took desalination capacity offline across Gaza, leaving roughly half of families below the humanitarian minimum of six litres per person per day. UNICEF reported around 1.8 million people requiring water, sanitation and hygiene assistance, over half of them children.',
    category: 'Crisis',
    region: 'Gaza',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2025/03/1160961',
  },
  {
    id: '2025-03-20-g-nter-bl-schl-awarded',
    date: '2025-03-20',
    title: 'Günter Blöschl awarded the 2025 Stockholm Water Prize',
    summary:
      'The Austrian hydrologist was recognised for reshaping flood risk science, in particular for demonstrating how flood behaviour shifts under a changing climate and how that evidence should feed into water resource management and early warning design.',
    category: 'Research',
    region: 'Global',
    source: 'SIWI',
    url: 'https://siwi.org/news/hydrologist-gunter-bloschl-receives-stockholm-water-prize-2025',
  },
  {
    id: '2025-03-21-un-world-water-development-report',
    date: '2025-03-21',
    title: 'UN World Water Development Report 2025 focuses on mountains and glaciers',
    summary:
      'The annual UN flagship report examined the world\'s "water towers", warning that glacier and snowpack loss is destabilising supply for billions downstream. It reiterated that progress against every SDG 6 target is off track, some severely.',
    category: 'Research',
    region: 'Global',
    source: 'UN-Water',
    url: 'https://www.unwater.org/publications/un-world-water-development-report-2025',
  },
  {
    id: '2025-03-22-world-water-day-2025-marks',
    date: '2025-03-22',
    title: 'World Water Day 2025 marks glacier preservation',
    summary:
      'The UN observance centred on glacial meltwater as a foundation of drinking water, agriculture, industry and hydropower, and on what accelerating glacier retreat means for communities whose dry-season supply depends on it.',
    category: 'Policy',
    region: 'Global',
    source: 'UN-Water',
    url: 'https://www.unwater.org/our-work/world-water-day',
  },
  {
    id: '2025-03-28-myanmar-earthquake-cuts-water-sanitation',
    date: '2025-03-28',
    title: 'Myanmar earthquake cuts water and sanitation for millions',
    summary:
      'A major earthquake sequence struck central Myanmar, killing more than 3,600 people and damaging water and sanitation infrastructure across Mandalay and Sagaing. Displacement into informal sites without treated supply drove immediate waterborne disease risk.',
    category: 'Crisis',
    region: 'Myanmar',
    source: 'UN OCHA',
    url: 'https://www.unocha.org/myanmar',
  },
  {
    id: '2025-04-10-who-prequalifies-simplified-oral-cholera',
    date: '2025-04-10',
    title: 'WHO prequalifies a simplified oral cholera vaccine',
    summary:
      'A streamlined vaccine formulation cleared WHO prequalification, projected to lift annual supply from around 45 million doses toward roughly 90 million by 2026. Even at that level, supply trails demand — leaving safe water provision as the first line of outbreak control.',
    category: 'Policy',
    region: 'Global',
    source: 'World Health Organization',
    url: 'https://www.who.int/emergencies/disease-outbreak-news/item/2025-DON579',
  },
  {
    id: '2025-05-09-california-clears-all-wildfire-hit-water',
    date: '2025-05-09',
    title: 'California clears all wildfire-hit water systems to resume safe supply',
    summary:
      'Four months after the January fires, the State Water Resources Control Board confirmed all nine affected public water systems had been cleared, with the last do-not-drink advisory lifted in Altadena. The recovery required extensive flushing, pipe replacement and contaminant testing.',
    category: 'Crisis',
    region: 'United States',
    source: 'California State Water Resources Control Board',
    url: 'https://www.waterboards.ca.gov/losangeles/water_issues/programs/2025_post_fire/index.html',
  },
  {
    id: '2025-05-14-us-epa-moves-extend-pfas',
    date: '2025-05-14',
    title: 'US EPA moves to extend PFAS compliance deadline to 2031',
    summary:
      'EPA announced it would retain the 4 parts-per-trillion limits for PFOA and PFOS while pushing the compliance deadline from 2029 to 2031, and signalled it would revisit the standards set for several other PFAS compounds — injecting fresh uncertainty into utility treatment investment plans.',
    category: 'Policy',
    region: 'United States',
    source: 'US EPA',
    url: 'https://www.epa.gov/sdwa/proposed-pfoa-and-pfos-compliance-extension-rule',
  },
  {
    id: '2025-05-20-hydrogel-device-pulls-drinking-water',
    date: '2025-05-20',
    title: 'Hydrogel device pulls drinking water from air at 11 percent humidity',
    summary:
      'An international team optimised a cross-linked polyacrylamide hydrogel loaded with lithium chloride, extracting water from air far drier than previous devices could handle and reaching up to two litres per day. Field testing ran in the Atacama, among the driest inhabited places on Earth.',
    category: 'Research',
    region: 'Global',
    source: 'Tech Xplore',
    url: 'https://techxplore.com/news/2025-05-atmospheric-harvesting-optimization-hygroscopic-hydrogel.html',
  },
  {
    id: '2025-06-22-cholera-response-constrained-persistent-vaccine',
    date: '2025-06-22',
    title: 'Cholera response constrained by a persistent vaccine shortfall',
    summary:
      'Mid-2025 reporting showed the oral cholera vaccine stockpile still below its five-million-dose emergency threshold despite production gains. With vaccine rationed to single-dose reactive campaigns, safe water provision remained the primary tool available to responders.',
    category: 'Crisis',
    region: 'Global',
    source: 'World Health Organization',
    url: 'https://www.who.int/emergencies/disease-outbreak-news/item/2025-DON579',
  },
  {
    id: '2025-06-30-veolia-takes-full-ownership-water',
    date: '2025-06-30',
    title: 'Veolia takes full ownership of Water Technologies and Solutions',
    summary:
      'Veolia bought out CDPQ\'s 30 percent stake for $1.75 billion, consolidating control of a business generating close to €5 billion in annual revenue. The deal underlined how much strategic value incumbents now place on treatment technology rather than on operating concessions alone.',
    category: 'Industry',
    region: 'Global',
    source: 'Veolia',
    url: 'https://www.veolia.com/en/our-media/press-releases/veolia-acquires-cdpqs-30-stake-water-technologies-and-solutions-achieving',
  },
  {
    id: '2025-07-03-sudan-cholera-emergency-spreads-water',
    date: '2025-07-03',
    title: 'Sudan cholera emergency spreads as water treatment collapses',
    summary:
      'Destruction of treatment plants during the conflict forced communities onto contaminated sources, driving one of the largest cholera outbreaks of the decade. Access constraints and damaged WASH infrastructure left the response chronically behind the caseload.',
    category: 'Crisis',
    region: 'Sudan',
    source: 'UN OCHA',
    url: 'https://www.unocha.org/publications/report/sudan/sudan-cholera-operational-update-3-july-2025',
  },
  {
    id: '2025-07-04-texas-hill-country-flash-floods',
    date: '2025-07-04',
    title: 'Texas Hill Country flash floods kill 139',
    summary:
      'A mesoscale convective vortex carrying deep tropical moisture stalled over the Guadalupe basin. The river rose roughly 26 feet in 45 minutes, overwhelming camps and communities overnight. Damage was estimated at $1.1 billion, and 117 of the deaths occurred in Kerr County alone.',
    category: 'Crisis',
    region: 'United States',
    source: 'Texas Division of Emergency Management',
    url: 'https://tdem.texas.gov/disasters/july-flooding-25-0026',
  },
  {
    id: '2025-08-26-who-unicef-one-four-people',
    date: '2025-08-26',
    title: 'WHO and UNICEF: one in four people still lack safely managed drinking water',
    summary:
      'The Joint Monitoring Programme update put 2.1 billion people without safely managed drinking water, including 106 million drinking untreated surface water. A further 3.4 billion lack safely managed sanitation. Gains since 2015 are real but far short of the 2030 trajectory.',
    category: 'Research',
    region: 'Global',
    source: 'World Health Organization',
    url: 'https://www.who.int/news/item/26-08-2025-1-in-4-people-globally-still-lack-access-to-safe-drinking-water---who--unicef',
  },
  {
    id: '2025-08-27-world-water-week-convenes-stockholm',
    date: '2025-08-27',
    title: 'World Water Week convenes in Stockholm on water and change',
    summary:
      'The sector\'s principal annual gathering brought together utilities, financiers, researchers and humanitarian agencies. Point-of-use treatment and decentralised supply featured heavily, reflecting how often centralised systems failed during the preceding year of disasters.',
    category: 'Industry',
    region: 'Global',
    source: 'SIWI',
    url: 'https://siwi.org/about-world-water-week',
  },
  {
    id: '2025-09-13-cholera-fatalities-rise-sharply-against',
    date: '2025-09-13',
    title: 'Cholera fatalities rise sharply against a depleted vaccine supply',
    summary:
      'Reporting through 2025 showed cholera deaths climbing steeply year on year, concentrated in states where conflict or disaster had degraded water treatment. The pattern reinforced that outbreak control ultimately depends on water quality at the point of consumption.',
    category: 'Crisis',
    region: 'Global',
    source: 'World Health Organization',
    url: 'https://www.who.int/emergencies/disease-outbreak-news/item/2025-DON579',
  },
  {
    id: '2025-09-24-solar-desalination-prototype-produces-fresh',
    date: '2025-09-24',
    title: 'Solar desalination prototype produces fresh water without grid power',
    summary:
      'A UNIST team combined a perovskite-based photothermal material with a structural design that resists salt fouling, producing around 3.4 kg of fresh water per hour using sunlight alone. Salt accumulation has historically been the limiting factor in solar still durability.',
    category: 'Research',
    region: 'South Korea',
    source: 'Tech Xplore',
    url: 'https://techxplore.com/news/2025-09-solar-desalination-technology-sunlight-fresh.html',
  },
  {
    id: '2025-10-10-iranian-reservoirs-fall-record-lows',
    date: '2025-10-10',
    title: 'Iranian reservoirs fall to record lows after six years of drought',
    summary:
      'Key reservoirs supplying Tehran dropped to between 5 and 10 percent of capacity, with 19 dams running dry nationally. The 2025 water year delivered the lowest precipitation since records began in a country where arid and semi-arid terrain covers 85 percent of the land area.',
    category: 'Crisis',
    region: 'Iran',
    source: 'CSIS',
    url: 'https://www.csis.org/analysis/satellite-imagery-shows-tehrans-accelerating-water-crisis',
  },
  {
    id: '2025-10-13-sudan-passes-120-000-cholera',
    date: '2025-10-13',
    title: 'Sudan passes 120,000 cholera cases with fatality rate near three percent',
    summary:
      'Sudan\'s health ministry reported 120,496 cases and 3,368 deaths. The case fatality rate of 2.8 percent ran close to three times the emergency threshold, a signal of how far treatment access had degraded alongside the water system itself.',
    category: 'Crisis',
    region: 'Sudan',
    source: 'World Health Organization',
    url: 'https://www.who.int/emergencies/disease-outbreak-news/item/2025-DON579',
  },
  {
    id: '2025-11-22-iran-water-shortages-spread-across',
    date: '2025-11-22',
    title: 'Iran water shortages spread across major cities',
    summary:
      'Outages lasting up to three consecutive days were reported in several Iranian cities as storage continued to fall. Water reserves behind the Karaj dam had collapsed almost entirely against their level a year earlier, moving the crisis from agricultural to urban supply.',
    category: 'Crisis',
    region: 'Iran',
    source: 'Iran International',
    url: 'https://www.iranintl.com/en/202511227008',
  },
  {
    id: '2025-12-01-tehran-confronts-day-zero-officials',
    date: '2025-12-01',
    title: 'Tehran confronts "Day Zero" as officials float evacuation',
    summary:
      'Iran\'s president warned that the capital might have to be evacuated if consumption patterns held, after cautioning months earlier that reservoirs could empty by autumn. The Amir Kabir dam, commissioned in 1960, sat at its lowest level in six decades of operation.',
    category: 'Crisis',
    region: 'Iran',
    source: 'CNN',
    url: 'https://www.cnn.com/2025/12/01/climate/iran-water-crisis-evacuate-tehran',
  },
  {
    id: '2025-12-08-un-warns-new-era-water',
    date: '2025-12-08',
    title: 'UN warns of a new era of water scarcity as demand accelerates',
    summary:
      'UN assessment pointed to more than half the world\'s large lakes losing water since the early 1990s, over 30 percent of glacier mass gone in some regions since 1970, and roughly 410 million hectares of natural wetland destroyed over five decades.',
    category: 'Policy',
    region: 'Global',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2025/12/1166582',
  },
  {
    id: '2025-12-26-singapores-pub-opens-feasibility-study',
    date: '2025-12-26',
    title: 'Singapore\'s PUB opens feasibility study for a new desalination plant',
    summary:
      'PUB tendered a ten-month study covering design options and economic viability for an additional plant, including a dual-mode configuration able to switch between seawater and freshwater treatment as conditions require — the approach already proven at Marina East.',
    category: 'Industry',
    region: 'Singapore',
    source: 'PUB, Singapore\'s National Water Agency',
    url: 'https://www.pub.gov.sg/Resources/News-Room/PressReleases/2025/12/PUB-to-carry-out-feasibility-study-for-new-desalination-plant',
  },

  // ---------------------------------------------------------------- 2026 ---
  {
    id: '2026-01-26-dakar-hosts-high-level-preparations-2026',
    date: '2026-01-26',
    title: 'Dakar hosts high-level preparations for the 2026 UN Water Conference',
    summary:
      'Ministers and agencies met in Senegal to review SDG 6 progress and gaps ahead of the Abu Dhabi conference, and to shape the acceleration agenda. Senegal and the United Arab Emirates co-host the main event.',
    category: 'Policy',
    region: 'Global',
    source: 'The Water Diplomat',
    url: 'https://www.waterdiplomat.org/story/2025/12/high-level-preparatory-meeting-2026-un-water-conference',
  },
  {
    id: '2026-02-19-attribution-study-revisits-valencia-flood',
    date: '2026-02-19',
    title: 'Attribution study revisits the Valencia flood in a fossil-fuel-free counterfactual',
    summary:
      'Researchers modelled how the October 2024 Valencia disaster would have unfolded in a world without fossil fuel warming, sharpening the evidentiary link between emissions and the extreme rainfall events that now routinely take municipal water systems offline.',
    category: 'Research',
    region: 'Spain',
    source: 'Euronews',
    url: 'https://www.euronews.com/2026/02/19/valencias-deadly-flood-still-haunts-spain-would-it-have-happened-in-a-fossil-fuel-free-wor',
  },
  {
    id: '2026-03-05-xylem-completes-divestment-international-metering',
    date: '2026-03-05',
    title: 'Xylem completes divestment of its international metering business',
    summary:
      'AURELIUS acquired Xylem\'s international water and heat metering operations, closing in the first quarter. The move continued a broader repositioning among large incumbents toward treatment and digital water services and away from hardware commodity lines.',
    category: 'Industry',
    region: 'Global',
    source: 'Smart Water Magazine',
    url: 'https://smartwatermagazine.com/news/smart-water-magazine/aurelius-acquire-xylems-international-water-and-heat-metering-business',
  },
  {
    id: '2026-03-19-un-world-water-development-report',
    date: '2026-03-19',
    title: 'UN World Water Development Report 2026: Water for All People',
    summary:
      'Launched simultaneously in New York and Paris, the report frames safe and affordable water as a human right and a precondition for gender equality. It records 2.1 billion people still without safely managed drinking water and an estimated 250 million hours spent daily collecting it.',
    category: 'Research',
    region: 'Global',
    source: 'UNESCO',
    url: 'https://www.unesco.org/en/articles/united-nations-world-water-development-report-2026',
  },
  {
    id: '2026-03-22-world-water-day-2026-takes',
    date: '2026-03-22',
    title: 'World Water Day 2026 takes on water and gender',
    summary:
      'The observance ran under the slogan "Where water flows, equality grows", examining how water and sanitation access shapes health, education and economic participation for women and girls — and how far the collection burden still falls on them.',
    category: 'Policy',
    region: 'Global',
    source: 'UN-Water',
    url: 'https://www.unwater.org/our-work/world-water-day',
  },
  {
    id: '2026-03-24-kaveh-madani-named-2026-stockholm',
    date: '2026-03-24',
    title: 'Kaveh Madani named 2026 Stockholm Water Prize laureate',
    summary:
      'The director of UNU-INWEH was recognised for advancing water governance and for reframing how water crises are diagnosed and managed — work that has consistently argued mismanagement, not only scarcity, drives most water emergencies.',
    category: 'Research',
    region: 'Global',
    source: 'SIWI',
    url: 'https://siwi.org/prizes/',
  },
  {
    id: '2026-04-14-managed-aquifer-recharge-mapped-global',
    date: '2026-04-14',
    title: 'Managed aquifer recharge mapped as a global scarcity buffer',
    summary:
      'A Nature Water study assessed where deliberately recharging aquifers could offset scarcity, finding meaningful potential in regions where irrigation-driven groundwater overexploitation is accelerating and threatening both water and food security.',
    category: 'Research',
    region: 'Global',
    source: 'Nature Water',
    url: 'https://www.nature.com/articles/s44221-026-00672-3',
  },
  {
    id: '2026-05-15-machine-learning-maps-put-180',
    date: '2026-05-15',
    title: 'Machine learning maps put 180–220 million at risk from manganese in groundwater',
    summary:
      'Global hazard modelling identified populations exposed to naturally occurring manganese contamination in groundwater at a scale not previously quantified, strengthening the case for treatment that adapts to local contaminant profiles rather than assuming a single threat.',
    category: 'Research',
    region: 'Global',
    source: 'Nature Water',
    url: 'https://www.nature.com/natwater/articles?year=2026',
  },
  {
    id: '2026-05-29-coastal-groundwater-decline-threatens-supply',
    date: '2026-05-29',
    title: 'Coastal groundwater decline threatens supply for half the world\'s drinking water',
    summary:
      'Analysis of global monitoring sites found more than 10 percent showing significant long-term depletion, leaving them exposed to saltwater intrusion. Some coastal sites recorded falls exceeding 50 centimetres a year between 1990 and 2024.',
    category: 'Research',
    region: 'Global',
    source: 'EurekAlert / Nature Water',
    url: 'https://www.eurekalert.org/news-releases/1124102',
  },
  {
    id: '2026-05-30-solar-desalination-device-produces-fresh',
    date: '2026-05-30',
    title: 'Solar desalination device produces fresh water without brine waste',
    summary:
      'A University of Rochester team used laser-etched superwicking black metal to desalinate seawater while capturing salts and minerals as solids rather than discharging concentrated brine — addressing the disposal problem that constrains conventional desalination siting.',
    category: 'Research',
    region: 'United States',
    source: 'ScienceDaily',
    url: 'https://www.sciencedaily.com/releases/2026/05/260530053418.htm',
  },
  {
    id: '2026-06-01-thin-snowpack-shrinking-glaciers-raise',
    date: '2026-06-01',
    title: 'Thin snowpack and shrinking glaciers raise Alpine drought alarm',
    summary:
      'Low winter snow reserves and a dry spring left Alpine catchments short of the natural storage that normally releases meltwater through summer, putting downstream supply across several European basins on a precarious footing before the season began.',
    category: 'Crisis',
    region: 'Europe',
    source: 'The Ski Guru',
    url: 'https://www.the-ski-guru.com/2026/06/01/alps-drought-2026-water-reserves/',
  },
  {
    id: '2026-06-04-dushanbe-conference-presses-transboundary-water',
    date: '2026-06-04',
    title: 'Dushanbe conference presses transboundary water cooperation',
    summary:
      'The fourth Dushanbe Water Conference advanced the water action agenda ahead of Abu Dhabi, with particular focus on shared basins and glacier-fed systems where upstream change propagates directly into downstream drinking water security.',
    category: 'Policy',
    region: 'Central Asia',
    source: 'UAE Ministry of Foreign Affairs',
    url: 'https://www.mofa.gov.ae/en/MediaHub/News/2026/6/4/UAE-Global-Water-Dialogue',
  },
  {
    id: '2026-06-23-un-launches-disclosure-initiative-ai',
    date: '2026-06-23',
    title: 'UN launches disclosure initiative on AI data centre water use',
    summary:
      'The Secretary-General opened a global effort to make data centre water consumption transparent, after disclosures showed steep year-on-year growth and reporting found around two-thirds of US facilities built since 2022 sited in high water-stress areas.',
    category: 'Policy',
    region: 'Global',
    source: 'Axis Intelligence',
    url: 'https://axis-intelligence.com/ai-data-center-water-usage-statistics/',
  },
  {
    id: '2026-06-26-uae-steps-up-water-diplomacy',
    date: '2026-06-26',
    title: 'UAE steps up water diplomacy ahead of the Abu Dhabi conference',
    summary:
      'With the UN 2026 Water Conference scheduled for Abu Dhabi in December, the host advanced a diplomatic programme aimed at building consensus on scarcity, governance and financing before delegations convene.',
    category: 'Policy',
    region: 'Middle East',
    source: 'UAE Ministry of Foreign Affairs',
    url: 'https://www.mofa.gov.ae/en/missions/beirut/media-hub/embassy-news/26-6-2026-1',
  },
  {
    id: '2026-07-16-texas-hill-country-floods-again',
    date: '2026-07-16',
    title: 'Texas Hill Country floods again, a year after the Guadalupe disaster',
    summary:
      'The same catchments that flooded catastrophically in July 2025 were hit again, testing warning systems and emergency water provision that had been rebuilt in the interim and renewing scrutiny of floodplain development across the region.',
    category: 'Crisis',
    region: 'United States',
    source: 'Forbes',
    url: 'https://www.forbes.com/sites/marshallshepherd/2026/07/16/the-texas-hill-country-is-flooding-again---and-its-bad/',
  },
  {
    id: '2026-07-23-attribution-study-finds-climate-change',
    date: '2026-07-23',
    title: 'Attribution study finds climate change deepening European drought',
    summary:
      'World Weather Attribution concluded the highly evaporative conditions across Europe in April–June 2026 were made vastly more likely by warming. The driver was less a rainfall deficit than a warmer atmosphere pulling moisture out of soils.',
    category: 'Research',
    region: 'Europe',
    source: 'World Weather Attribution',
    url: 'https://www.worldweatherattribution.org/increasingly-hot-europe-faces-more-severe-droughts-and-growing-challenges-for-water-and-land-management/',
  },
  {
    id: '2026-07-24-european-drought-forces-irrigation-curbs',
    date: '2026-07-24',
    title: 'European drought forces irrigation curbs and island emergencies',
    summary:
      'France warned of its smallest maize crop in half a century, Romania restricted irrigation abstraction, the Netherlands declared a water shortage and seven Greek islands declared drought emergencies. Danube levels fell to record seasonal lows.',
    category: 'Crisis',
    region: 'Europe',
    source: 'Phys.org',
    url: 'https://phys.org/news/2026-07-climate-europe-drought-severe.html',
  },
  {
    id: '2026-08-19-sudan-displacement-climbs-floods-power',
    date: '2026-08-19',
    title: 'Sudan displacement climbs as floods and power loss halt water pumping',
    summary:
      'IOM reported at least 200,000 more people displaced across Kordofan since late 2025, with drone strikes on El Obeid\'s main electrical transformer causing outages that stopped water pumping. Seasonal flooding destroyed or damaged nearly 1,350 shelters in Tawila\'s camps in North Darfur, and more than 4.5 million returnees face areas where services no longer function.',
    category: 'Crisis',
    region: 'Sudan',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/08/1168165',
  },
  {
    id: '2026-08-25-machine-learning-cuts-chlorination',
    date: '2026-08-25',
    title: 'Machine learning cuts chlorination by-products while holding disinfection margin',
    summary:
      'Nature Water published DISoptimizer, a framework that sets chlorine dose from the water in front of a plant rather than holding a fixed dose. Trained on experimental datasets and externally validated, it cut formation of the four trihalomethanes grouped as THM4 by 5 to 35 percent against fixed dosing while maintaining residual chlorine margins.',
    category: 'Research',
    region: 'Global',
    source: 'Nature Water',
    url: 'https://www.nature.com/articles/s44221-026-00702-0',
  },
  {
    id: '2026-08-24-fracking-linked-salinity-radium',
    date: '2026-08-24',
    title: 'Fracking-linked salinity may be mobilising radium into Pennsylvania well water',
    summary:
      'A Penn State team sampled 91 private wells and springs in southwestern Pennsylvania and found elevated salt concentrations nearer gas extraction sites, alongside raised radium. Salinity appears to displace the radioactive element from surrounding rock into groundwater, though the researchers stress other environmental factors could also explain the pattern.',
    category: 'Research',
    region: 'United States',
    source: 'Phys.org',
    url: 'https://phys.org/news/2026-08-natural-gas-drilling-salt-boosting.html',
  },
  {
    id: '2026-08-28-himalayan-glacial-flood-nepal',
    date: '2026-08-28',
    title: 'Himalayan glacial flood kills hundreds on the Nepal–Tibet border',
    summary:
      'A glacier collapse and the landslide that followed sent catastrophic flooding down the border between Nepal and the Tibet autonomous region of China. Nepal confirmed 538 dead with around 1,000 still missing, and some 560 remained unaccounted for on the Chinese side. WHO warned that displacement and disrupted water and sanitation services raise infectious disease risk.',
    category: 'Crisis',
    region: 'Nepal',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/08/1168221',
  },
  {
    id: '2026-08-31-grand-canyon-flash-flood',
    date: '2026-08-31',
    title: 'Grand Canyon flash flood kills one and cuts the park\'s sole water pipeline',
    summary:
      'A flash flood driven by rain on the Kaibab Plateau swept the Bright Angel Canyon and Phantom Ranch area, killing at least one person and leaving around 15 missing. It also damaged the Transcanyon Waterline, the single pipe carrying both drinking water and fire suppression supply across the park, forcing restrictions and a ban on open fires.',
    category: 'Crisis',
    region: 'United States',
    source: 'Phys.org',
    url: 'https://phys.org/news/2026-08-grand-canyon-dead.html',
  },
  {
    id: '2026-09-01-plasmon-catalysis-breaks-pfas',
    date: '2026-09-01',
    title: 'Plasmon catalysis breaks PFAS apart in water at room temperature',
    summary:
      'Nature Water reported UV-driven plasmonic catalysis that destroys PFOA and PFOS in water at room temperature, releasing fluoride at stoichiometric or near-stoichiometric levels. Quantum-sized palladium and platinum nanocatalysts on aminated mesoporous silica drove a stepwise reductive pathway in which short-chain oxidised by-products did not measurably accumulate under the conditions studied.',
    category: 'Research',
    region: 'Global',
    source: 'Nature Water',
    url: 'https://www.nature.com/articles/s44221-026-00690-1',
  },
  {
    id: '2026-09-03-wmo-forecasts-very-strong-el-nino',
    date: '2026-09-03',
    title: 'WMO forecasts a very strong El Niño persisting into 2027',
    summary:
      'The World Meteorological Organization put the likelihood of El Niño persisting through February 2027 at close to 100 per cent, the most unequivocal forecast it has issued for the pattern. Weekly Niño 3.4 readings reached 2.6 degrees above normal, and subsurface Pacific temperatures ran more than eight degrees warm in places.',
    category: 'Research',
    region: 'Global',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/09/1168265',
  },
  {
    id: '2026-09-03-nepal-floods-children-safe-water',
    date: '2026-09-03',
    title: 'UNICEF: 22,000 children in Nepal\'s flood districts need safe water',
    summary:
      'More than a week after the Bhotekoshi-Trishuli basin flooded, UNICEF reported at least 22,000 children urgently needing safe drinking water, sanitation and hygiene support. Water systems were damaged across the affected districts and sanitation facilities destroyed. Supplies for around 19,000 people — largely jerrycans, buckets and water treatment solution — reached Rasuwa and Nuwakot.',
    category: 'Crisis',
    region: 'Nepal',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/09/1168269',
  },
  {
    id: '2026-09-08-nepal-glacier-heat-before-collapse',
    date: '2026-09-08',
    title: 'Record heat preceded the Nepal glacier collapse, temperature analysis finds',
    summary:
      'Berkeley Earth chief scientist Robert Rohde reconstructed conditions at the 5,200-metre collapse site and estimated average temperatures around 5 degrees Celsius between 21 and 26 August, above anything in more than 55 years of records for those dates. Researchers caution that no direct link to the collapse has been established.',
    category: 'Research',
    region: 'Nepal',
    source: 'Phys.org',
    url: 'https://phys.org/news/2026-09-nepal-glacier-exceptional-collapse-deadly.html',
  },
  {
    id: '2026-09-10-himalayan-glacial-lakes-growing',
    date: '2026-09-10',
    title: 'Satellite survey finds Himalayan glacial lakes multiplying and expanding',
    summary:
      'A Landsat and Sentinel-2 study of the Alaknanda Basin in the northern Indian Himalayas identified 57 glacial lakes newly formed between 1994 and 2023, bringing the basin total to 131. The combined area of 24 established lakes grew by 67 percent over the same period, with one expanding by 261 percent.',
    category: 'Research',
    region: 'India',
    source: 'Phys.org',
    url: 'https://phys.org/news/2026-09-himalayan-glacial-lakes-downstream.html',
  },
  {
    id: '2026-09-08-no-constitutional-right-clean-water',
    date: '2026-09-08',
    title: 'US appeals court rules the constitution guarantees no right to clean water',
    summary:
      'The fifth circuit upheld the dismissal of a 2022 suit brought by Jackson, Mississippi residents over lead and other contaminants in their drinking water, holding that the federal constitution guarantees neither freedom from contaminated water nor accurate information from officials. It pointed residents toward tort claims and the ballot box instead.',
    category: 'Policy',
    region: 'United States',
    source: 'The Guardian',
    url: 'https://www.theguardian.com/us-news/2026/sep/08/mississippi-clean-water-case-constitutional-right',
  },
  {
    id: '2026-09-10-puerto-rico-water-protests',
    date: '2026-09-10',
    title: 'Protests mount in Puerto Rico as drought and leaking aqueducts cut water service',
    summary:
      'Water levels in Puerto Rico\'s key dams fell this summer below the thresholds needed to supply about half a million residents, prompting the governor to declare a state of emergency. In San Juan, where service had already been intermittent for more than a year, a residents\' coalition has drawn thousands to protests demanding reliable supply.',
    category: 'Crisis',
    region: 'Puerto Rico',
    source: 'The Guardian',
    url: 'https://www.theguardian.com/us-news/ng-interactive/2026/sep/10/puerto-rico-water-access',
  },
  {
    id: '2026-09-17-wmo-global-water-resources-2025',
    date: '2026-09-17',
    title: 'WMO finds 2025 among the driest years for the world\'s rivers in 35 years',
    summary:
      'The World Meteorological Organization\'s State of Global Water Resources report recorded below-normal discharge across 36 percent of the world\'s river basin area in 2025, the seventh straight year in which normal-flow rivers were a clear minority. Nearly two-thirds of monitored groundwater wells sat outside their normal range.',
    category: 'Research',
    region: 'Global',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/09/1168350',
  },
  {
    id: '2026-09-18-mps-urge-end-to-thames-water-talks',
    date: '2026-09-18',
    title: 'MPs urge ministers to break off Thames Water talks with hedge fund creditors',
    summary:
      'A cross-party Commons committee told ministers to walk away from negotiations with the roughly 100 hedge funds and distressed-debt investors effectively running Thames Water, and to consider emergency legislation to stabilise the company. It carries £20bn of debt and supplies 16 million customers. The committee said Ofwat should withdraw from the talks too.',
    category: 'Policy',
    region: 'United Kingdom',
    source: 'The Guardian',
    url: 'https://www.theguardian.com/environment/2026/sep/18/mps-urge-ministers-thames-water-talks-hedge-funds-special-administration-regime',
  },
  {
    id: '2026-09-22-who-unicef-schools-drinking-water',
    date: '2026-09-22',
    title: 'WHO and UNICEF find 429 million children without drinking water at school',
    summary:
      'A WHO and UNICEF review of water, sanitation and hygiene in schools between 2015 and 2025 found basic drinking water coverage rose from 67 to 78 per cent, but 429 million school-age children still had no drinking water service at school in 2025. Reaching universal access by 2030 would need a fourfold acceleration.',
    category: 'Research',
    region: 'Global',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/09/1168393',
  },
  {
    id: '2026-09-22-lake-powell-record-low',
    date: '2026-09-22',
    title: 'Lake Powell falls to its lowest recorded level after a winter snow drought',
    summary:
      'Lake Powell, the second-largest reservoir in the United States, fell to the lowest level in its recorded history in late August and early September 2026 after the Upper Colorado Basin received unusually little snow. Lake Mead reached record lows in August. Federal managers had begun emergency measures in April to keep Powell above the elevation its hydropower generation requires.',
    category: 'Crisis',
    region: 'United States',
    source: 'ScienceDaily / NASA Earth Observatory',
    url: 'https://www.sciencedaily.com/releases/2026/09/260922005701.htm',
  },
  {
    id: '2026-09-26-bangkok-declares-flood-disaster',
    date: '2026-09-26',
    title: 'Bangkok declares a flood disaster across all 50 districts as its canals fill',
    summary:
      'Bangkok declared a flood disaster across all 50 of its districts on 26 September after almost 48 hours of rain left canals full and roads submerged. Around 980 people moved into temporary shelters and 36 bedridden residents were taken to hospital. The city\'s pumping stations were already running at full capacity.',
    category: 'Crisis',
    region: 'Thailand',
    source: 'Phys.org',
    url: 'https://phys.org/news/2026-09-canals-full-roads-submerged-bangkok.html',
  },
  {
    id: '2026-09-29-yemen-escalation-cholera-risk',
    date: '2026-09-29',
    title: 'Yemen escalation raises cholera risk as WHO supply lines run dry',
    summary:
      'Renewed fighting in southwest Yemen has uprooted more than 180,000 people, and WHO warns that unsafe water and poor sanitation at crowded displacement sites are raising the risk of a wider cholera outbreak. Several lifesaving supply lines at the agency\'s warehouse in Aden are already at zero stock.',
    category: 'Crisis',
    region: 'Yemen',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/09/1168480',
  },  {
    id: '2026-10-01-legionnaires-cases-second-highest-rate',
    date: '2026-10-01',
    title: 'Legionnaires\' disease cases reach their second-highest recorded rate in the US',
    summary:
      'Provisional CDC data put the US Legionnaires\' disease case rate at 2.9 for every 100,000 people in 2025, the second highest on record after 2018. The bacterium multiplies in warm, stagnant building plumbing rather than at the treatment works, and New York City has had three large outbreaks since July 2025, the deadliest killing 11 people.',
    category: 'Crisis',
    region: 'United States',
    source: 'Circle of Blue',
    url: 'https://www.circleofblue.org/2026/health/legionnaires-disease-cases-surge-again-cdc-data-shows/',
  },
  {
    id: '2026-10-01-colorado-river-rules-take-effect',
    date: '2026-10-01',
    title: 'New Colorado River rules take effect, cutting three states by about a fifth',
    summary:
      'Federal rules for sharing the Colorado River took effect on 1 October 2026, replacing a framework 20 years old and requiring Arizona, California and Nevada to take about 20 per cent less water. How the cuts will be absorbed is unresolved: Nevada has sued the federal government, and Arizona has set aside $9 million for litigation of its own.',
    category: 'Policy',
    region: 'United States',
    source: 'NPR',
    url: 'https://www.npr.org/2026/10/01/nx-s1-5980083/new-rules-for-sharing-the-colorado-river-start-today',
  },
  {
    id: '2026-10-06-unicef-el-nino-347-million-children',
    date: '2026-10-06',
    title: 'UNICEF warns 347 million children face El Niño flood and drought extremes',
    summary:
      'A new UNICEF analysis puts more than 347 million children in nearly 100 countries and territories in the path of unusually wet or unusually dry conditions between October and December. The Niño 3.4 index in September exceeded readings from every previous El Niño, including 1997 and 2015. Papua New Guinea already reports water shortages and crop losses.',
    category: 'Crisis',
    region: 'Global',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/10/1168537',
  },
  {
    id: '2026-10-06-us-water-bills-up-62-percent',
    date: '2026-10-06',
    title: 'US drinking water bills rose 62 per cent in a decade, study finds',
    summary:
      'A Food & Water Watch analysis of 2025 billing data from the 500 largest US community water systems found drinking water bills up 62 per cent in a decade, 1.6 times the rate of overall inflation. Bills exceeded the study\'s affordability threshold for the poorest fifth of households in 93 per cent of those systems.',
    category: 'Research',
    region: 'United States',
    source: 'The Guardian',
    url: 'https://www.theguardian.com/us-news/2026/oct/06/households-drinking-water-cost-study',
  },
  {
    id: '2026-10-12-china-wastewater-reuse-limit',
    date: '2026-10-12',
    title: 'Centralised wastewater reuse hits its economic limit across most of China',
    summary:
      'A Nature Water study built on an inventory of 10,826 Chinese wastewater treatment plants finds that reclaimed water reuse both pays for itself and eases local water stress only in areas holding about 0.45 billion people. The authors conclude that hybrid centralised–decentralised systems could meet national targets at 25 to 37 per cent lower cost.',
    category: 'Research',
    region: 'China',
    source: 'Nature Water',
    url: 'https://www.nature.com/articles/s44221-026-00727-5',
  },
  {
    id: '2026-11-13-gaza-winter-flooding-appeal',
    date: '2026-11-13',
    title: 'UN and partners say Gaza\'s deadly winter flooding was preventable, and appeal for supplies',
    summary:
      'After a deadly weekend rainstorm, the UN Humanitarian Country Team in the occupied Palestinian territory appealed for immediate entry of winter supplies, including water-pumping equipment and repairs to water and wastewater networks. It said more than 150,000 tents sit outside Gaza awaiting dispatch while funding falls short.',
    category: 'Crisis',
    region: 'Gaza',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/11/1168799',
  },
  {
    id: '2026-11-19-fiji-tonga-el-nino-drought-emergencies',
    date: '2026-11-19',
    title: 'Fiji and Tonga declare El Niño drought emergencies as water runs short',
    summary:
      'Fiji has declared a nationwide disaster and Tonga a 27-day state of emergency as El Niño drought reaches crisis levels in the South Pacific. Fiji\'s government gains powers to ration water, order evacuations and redirect public funds, while trucks resupply parched villages.',
    category: 'Crisis',
    region: 'South Pacific',
    source: 'Phys.org (AFP)',
    url: 'https://phys.org/news/2026-11-pacific-island-nations-declare-el.html',
  },
  {
    id: '2026-11-19-thailand-floods-expose-prachinburi-waste-pollution',
    date: '2026-11-19',
    title: 'Thai floods expose waste pollution in Prachinburi as residents distrust their water',
    summary:
      'Flooding in September and October spread oily, foul-smelling water across farmland in Thailand\'s Prachinburi province. Authorities found unusually high petroleum hydrocarbons and toxic aluminium near a landfill, closed it, and ordered inspections of 3,000 waste plants nationwide, 300 of which had already breached rules.',
    category: 'Crisis',
    region: 'Thailand',
    source: 'Phys.org (AFP)',
    url: 'https://phys.org/news/2026-11-thai-expose-pollution-garbage-dump.html',
  },
  {
    id: '2026-11-12-ofwat-tightens-water-bonus-ban',
    date: '2026-11-12',
    title: 'Ofwat moves to tighten the water bonus ban as firms use "retention payments"',
    summary:
      'Ofwat said nine water companies in England and Wales were barred from paying bonuses for 2025-26, seven over pollution. It will speed up a review of the rules after warning that fixed "retention payments" and large base-pay rises risk looking like a way around the ban.',
    category: 'Policy',
    region: 'United Kingdom',
    source: 'The Guardian',
    url: 'https://www.theguardian.com/business/2026/nov/12/water-industry-bonus-ban-tightened-ofwat',
  },
  {
    id: '2026-11-19-tiger-worm-toilets-sanitation',
    date: '2026-11-19',
    title: 'Tiger worm toilets keep users satisfied after ten years, Imperial researchers report',
    summary:
      'Marking World Toilet Day, an Imperial College London researcher described worm-based latrines that slow pit filling and cut manual emptying. A new paper from the group found user satisfaction remained high after ten years, while the WHO figure of 3.5 billion people without safely managed sanitation frames the need.',
    category: 'Research',
    region: 'Global',
    source: 'Phys.org (Imperial College London)',
    url: 'https://phys.org/news/2026-11-tiger-worms-tackle-global-sanitation.html',
  },
  {
    id: '2026-11-23-oxfam-gaza-environmental-contamination',
    date: '2026-11-23',
    title: 'Oxfam report finds contamination indicators across more than 99% of Gaza',
    summary:
      'A report by Oxfam and the Conflict and Environment Observatory, based on satellite and open-source data, says almost all of Gaza shows signs of possible contamination in air, soil and water. With all six wastewater treatment plants out of operation, untreated sewage is reaching groundwater and the sea.',
    category: 'Crisis',
    region: 'Gaza',
    source: 'BBC News',
    url: 'https://www.bbc.co.uk/news/articles/c8r4gzzxvxl3o?at_medium=RSS&at_campaign=rss',
  },
  {
    id: '2026-11-23-nova-scotia-drought-risk-groundwater',
    date: '2026-11-23',
    title: 'Growing drought risk found in water-rich Nova Scotia',
    summary:
      'A Dalhousie-led study of 17 years of well, climate and streamflow records finds Nova Scotia drying, with the strongest signal in autumn and a sharper shift since 2016. Nearly half of residents rely on groundwater, and shallow dug wells are the most exposed.',
    category: 'Research',
    region: 'Nova Scotia, Canada',
    source: 'Phys.org (Dalhousie University)',
    url: 'https://phys.org/news/2026-11-drought-revealed-waterrich-nova-scotia.html',
  },
  {
    id: '2026-11-26-global-surface-water-decline-2023-24',
    date: '2026-11-26',
    title: 'Global rivers and lakes shrank sharply in 2023 and 2024, international study finds',
    summary:
      'A study led by the Chinese Academy of Sciences found river flows about 5.7% below normal and lake and reservoir storage down 9.5% across 2023 and 2024, the largest synchronised fall in surface water since at least 1991. South America was hit hardest, even where floods struck.',
    category: 'Research',
    region: 'Global, South America',
    source: 'The Guardian',
    url: 'https://www.theguardian.com/environment/2026/nov/26/water-levels-fall-rivers-lakes-reservoirs-global-study',
  },
  {
    id: '2026-11-30-peru-ecuador-el-nino-floods',
    date: '2026-11-30',
    title: 'El Niño downpours flood cities in Peru and Ecuador, with sewers bursting in Manta',
    summary:
      'Heavy rain linked to an exceptionally strong El Niño flooded Piura in Peru and Manta in Ecuador. Some 2,000 families are affected in Piura, while Ecuador reports 34 deaths and 47,000 people affected. Both countries are among several in Latin America that have declared national emergencies.',
    category: 'Crisis',
    region: 'Peru, Ecuador',
    source: 'Phys.org (AFP)',
    url: 'https://phys.org/news/2026-11-el-niolinked-deluges-cities-peru.html',
  },
  {
    id: '2026-11-29-un-water-conference-abu-dhabi-preview',
    date: '2026-11-29',
    title: 'UN Water Conference opens in Abu Dhabi on 8 December with no SDG 6 target on track',
    summary:
      'UN News sets out why governments, experts and NGOs meet in Abu Dhabi from 8 to 10 December. An estimated 2.1 billion people lack safely managed drinking water, and none of the SDG 6 targets is on track. At the current pace, about two billion will still lack it in 2030.',
    category: 'Policy',
    region: 'Global',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/11/1168890',
  },
  {
    id: '2026-11-30-intermittent-supply-unpredictability-child-diarrhoea-india',
    date: '2026-11-30',
    title: 'Missed delivery days, not late hours, tied to child diarrhoea in Indian city',
    summary:
      'A Nature Water analysis of nearly 2,000 households in Hubli–Dharwad, India, found children under five had 47% greater odds of diarrhoea when piped water arrived on the wrong day. Delays of hours made no clear difference, and predictable intermittent supply looked similar to continuous supply.',
    category: 'Research',
    region: 'India',
    source: 'Nature Water',
    url: 'https://www.nature.com/articles/s44221-026-00744-4',
  },
  {
    id: '2026-12-07-unu-global-burden-water-insecurity',
    date: '2026-12-07',
    title: 'First global survey-based estimate finds 909 million people water insecure',
    summary:
      'A report released at the UN Water Conference in Abu Dhabi estimates that 909 million people aged 15 or older, or 14.7 per cent, face water problems that disrupt daily life. It is the first global estimate built on people\'s own reported experiences, and prevalence was eight times higher in the lowest-income group.',
    category: 'Research',
    region: 'Global',
    source: 'Phys.org (Northwestern University)',
    url: 'https://phys.org/news/2026-12-billion-struggle.html',
  },
  {
    id: '2026-12-09-paraguay-storm-800000-without-drinking-water',
    date: '2026-12-09',
    title: 'Paraguay storm kills 11 and leaves 800,000 around Asunción without drinking water',
    summary:
      'A severe thunderstorm killed at least 11 people in Paraguay and cut power to 80 per cent of the Asunción metropolitan area. The state electricity utility says about 800,000 people in the capital lack drinking water. President Pedro Alliana declared a 30-day emergency covering Asunción and five departments.',
    category: 'Crisis',
    region: 'Paraguay',
    source: 'Al Jazeera',
    url: 'https://www.aljazeera.com/news/2026/12/9/thunderstorm-leaves-11-dead-and-800000-without-drinking-water-in-paraguay?traffic_source=rss',
  },
  {
    id: '2026-12-10-un-water-conference-closes-abu-dhabi',
    date: '2026-12-10',
    title: 'UN Water Conference closes in Abu Dhabi with billions in pledges and a call for delivery',
    summary:
      'The UN Water Conference in Abu Dhabi closed on 10 December with financing and partnerships announced, including $43.2 billion from the UAE for water and sanitation projects. Speakers said SDG 6 needs about $1 trillion a year, and that the test now is turning pledges into results.',
    category: 'Policy',
    region: 'Global',
    source: 'UN News',
    url: 'https://news.un.org/en/story/2026/12/1168977',
  },
]

/**
 * Newest first.
 *
 * Date alone is not a total order — two significant water events can fall on
 * the same day, and the newsroom routine appends items that often share a date
 * with one already published. A plain stable sort would leave the newer of the
 * pair behind the older, so a fresh entry could land mid-page and read as
 * missing. The index tie-break makes the later position in `NEWS` win, which
 * matches the convention that new items are appended to the end of the array.
 */
export const NEWS_SORTED = [...NEWS]
  .map((n, i) => ({ n, i }))
  .sort((a, b) => b.n.date.localeCompare(a.n.date) || b.i - a.i)
  .map(({ n }) => n)

export const YEARS = [...new Set(NEWS.map((n) => n.date.slice(0, 4)))].sort().reverse()

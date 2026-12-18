/**
 * Who publishes SMS App, as the schema.org graph every docs page carries in its head (docusaurus.config.ts
 * `headTags`).
 *
 * 🔴 Person and Organization are copied from `projects-finalization-record/ecosystem/owner-profile.json`
 * (lastUpdated 2026-11-27), so every Zaions site names the same person with the same `@id`. The plans are the live
 * `plans` rows the app's pricing page reads (Free $0, Pro $9.99 a month, Family $8 per seat a month with three
 * seats at least; read 2026-12-18). A price change there must land here in the same task: the contract
 * (`plugins/seo-contract.mts`) checks these offers against the plan table in `docs/reference/quotas-and-limits.md`.
 */
export const SITE_URL = 'https://smsapp-docs.aoneahsan.com';
export const APP_URL = 'https://smsapp.aoneahsan.com';
export const PERSON_ID = 'https://aoneahsan.com/#person';
export const ORGANIZATION_ID = 'https://zaions.com/#organization';
export const SOFTWARE_ID = `${APP_URL}/#software`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** The owner's profiles, verbatim from owner-profile.json `person.sameAs`. */
export const PERSON_SAME_AS = [
  'https://aoneahsan.com',
  'https://zaions.com',
  'https://github.com/aoneahsan',
  'https://www.linkedin.com/in/aoneahsan',
  'https://www.npmjs.com/~aoneahsan',
  'https://www.upwork.com/freelancers/aoneahsan',
  'https://orcid.org/0009-0006-2311-8687',
] as const;

/** Metadata keywords from owner-profile.json. Never rendered as body text. */
export const OWNER_KEYWORDS =
  'ahsan, ahsan mahmood, a1, aone, aoneahsan, a1ahsan, zaions, aoneahsan.com, zaions.com, ahsan projects, zaions projects, zaions products, ahsan products';

/** The live plans, in the pricing page's order. `perSeat` plans are priced per seat a month. */
export const PLANS = [
  { name: 'Free', priceUsd: '0', perSeat: false },
  { name: 'Pro', priceUsd: '9.99', perSeat: false },
  { name: 'Family', priceUsd: '8', perSeat: true },
] as const;

/** One plan as a schema.org Offer; paid plans carry their monthly unit price. */
function planOffer(plan: (typeof PLANS)[number]): Record<string, unknown> {
  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    name: `${plan.name} plan`,
    price: plan.priceUsd,
    priceCurrency: 'USD',
    url: `${APP_URL}/pricing`,
  };
  if (plan.priceUsd === '0') return offer;
  return {
    ...offer,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: plan.priceUsd,
      priceCurrency: 'USD',
      unitCode: 'MON',
      ...(plan.perSeat ? { referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'seat' } } : {}),
    },
  };
}

/**
 * The Person, Organization, SoftwareApplication and WebSite nodes.
 *
 * @returns one `@graph` document for the page head
 */
export function publisherGraph(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Ahsan Mahmood',
        alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
        url: 'https://aoneahsan.com',
        jobTitle: 'Founder and developer, Zaions',
        worksFor: { '@id': ORGANIZATION_ID },
        sameAs: [...PERSON_SAME_AS],
      },
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: 'Zaions',
        alternateName: ['Zaions products', 'Zaions projects'],
        url: 'https://zaions.com',
        logo: 'https://zaions.com/assets/logos/zaions-mark.png',
        founder: { '@id': PERSON_ID },
        sameAs: ['https://zaions.com', 'https://github.com/aoneahsan'],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': SOFTWARE_ID,
        name: 'SMS App',
        alternateName: ['SMSApp', 'SMS Mobile App'],
        url: `${APP_URL}/`,
        description:
          'Prepare an SMS job in a web dashboard, review who will get it, and send it from your own Android phone through its SIM. Ordinary Pakistani mobile numbers only.',
        applicationCategory: 'CommunicationApplication',
        operatingSystem: 'Android (sender), web (dashboard)',
        softwareRequirements: 'An Android phone with an SMS-capable SIM',
        featureList: [
          'Sends from your own Android phone and SIM, with no cloud SMS gateway',
          'Recipients from a completed contact sync or a CSV file up to 5 MiB',
          'Ordinary Pakistani mobile numbers only; everything else is rejected with a reason',
          'Nothing sends until you review the job and release it',
          'A dual-SIM phone rotates across its SIMs every 50 sends',
        ],
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORGANIZATION_ID },
        sameAs: [`${SITE_URL}/`],
        offers: PLANS.map(planOffer),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: 'SMS App documentation',
        url: `${SITE_URL}/`,
        inLanguage: 'en-US',
        about: { '@id': SOFTWARE_ID },
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}

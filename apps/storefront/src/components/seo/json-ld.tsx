export const SITE_URL = new URL(
   process.env.NEXT_PUBLIC_URL || 'https://greendeskstudio.dev'
).origin

type JsonValue =
   | string
   | number
   | boolean
   | null
   | JsonValue[]
   | { [key: string]: JsonValue }

export function JsonLd({ data }: { data: JsonValue }) {
   return (
      <script
         type="application/ld+json"
         dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
   )
}

export function breadcrumbList(
   items: { name: string; path: string }[]
): JsonValue {
   return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
         '@type': 'ListItem',
         position: i + 1,
         name: item.name,
         item: `${SITE_URL}${item.path}`,
      })),
   }
}

export function organization(): JsonValue {
   return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'GreenDeskStudio',
      url: SITE_URL,
      logo: `${SITE_URL}/opengraph-image`,
      description:
         'A class prototype catalogue of sustainable desk accessories. Transactions are disabled.',
   }
}

export function webSite(): JsonValue {
   return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'GreenDeskStudio',
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
   }
}

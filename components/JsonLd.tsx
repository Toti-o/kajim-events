import { site } from "@/lib/site";

export function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://kajimevents.com/#business",
    name: site.name,
    alternateName: site.shortName,
    description:
      "Premier creative production and events company in Nairobi: podcast studio, videography, photography, live streaming, documentaries, and full event production.",
    image: "https://kajimevents.com/logo.png",
    logo: "https://kajimevents.com/logo.png",
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Muthaiga North Rd",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -1.2355,
      longitude: 36.8333,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday",
        "Friday", "Saturday", "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: [
      site.socials.instagram,
      site.socials.facebook,
      site.socials.tiktok,
      site.socials.youtube,
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.score,
      reviewCount: site.rating.count,
      bestRating: 5,
    },
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: "https://kajimevents.com",
    logo: "https://kajimevents.com/logo.png",
    founder: {
      "@type": "Person",
      name: site.founder,
    },
    sameAs: [
      site.socials.instagram,
      site.socials.facebook,
      site.socials.tiktok,
      site.socials.youtube,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
    </>
  );
}
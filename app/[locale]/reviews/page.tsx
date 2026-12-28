import { getTranslations, setRequestLocale } from "next-intl/server";
import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";

const reviews = [
  {
    name: "Grace Titus",
    role: "Google Local Guide",
    text: "Kajim Events HQ at Countryside Villa, Muthaiga is a perfect creative hub! The space is professional, well-organized, and designed for high-quality productions. From documentaries to podcasts and event coverage, the setup is world-class with professional lighting, cameras, and editing support. The team is very welcoming, creative, and reliable — they truly bring visions to life. Highly recommend for anyone looking for full media production, photography, or video production!",
  },
  {
    name: "James Maina",
    role: "Client",
    text: "I had a great experience at their Muthaiga office. From the security at the entrance, all the way to the reception by their very professional staff, it was awesome all the way. They have very modern equipment and my session was just splendid.",
  },
  {
    name: "David Kiburu",
    role: "Client",
    text: "Excellent and professional services. I highly recommend them!",
  },
  {
    name: "Jackson Njoroge",
    role: "Client",
    text: "You closely observe excellence in all you do. Congrats.",
  },
  {
    name: "Joan Lynn",
    role: "Client",
    text: "Top notch services 👌",
  },
  {
    name: "Waiyego Ivy",
    role: "Client",
    text: "Best in the game.",
  },
];

export default async function ReviewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.reviews" });

  return (
    <>
      <PageHero
        eyebrow="5.0★ · 20 Google reviews"
        title={t("title")}
        subtitle={t("subtitle")}
        height="md"
        poster="/studio/3.jpg"
        video="/hero-reviews.mp4"
      />

      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={(i % 4) * 0.05}>
              <div className="border border-white/10 bg-[#0a0a0a] p-8">
                <div className="flex gap-1 text-[#c89b3c]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#f5f0e8]">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-semibold text-white">{r.name}</p>
                  <p className="text-xs text-[#a3a19a]">{r.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
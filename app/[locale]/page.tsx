import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Star, Clock, Phone } from "lucide-react";
import { Link } from "@/lib/navigation";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { Marquee } from "@/components/Marquee";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "hero" });
  const ts = await getTranslations({ locale, namespace: "services" });
  const tst = await getTranslations({ locale, namespace: "studio" });
  const tw = await getTranslations({ locale, namespace: "work" });
  const tr = await getTranslations({ locale, namespace: "reviews" });
  const tc = await getTranslations({ locale, namespace: "contact" });

  return (
    <>
      {/* HERO: video background */}
      <section className="relative flex min-h-[75vh] items-end overflow-hidden border-b border-white/10 sm:min-h-[85vh]">
        <video
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/studio/1.jpg"
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/25" />

        <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-20 pt-36 lg:px-10 lg:pb-24">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#c89b3c]">
              {t("eyebrow")}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-4xl font-[family-name:var(--font-display)] text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-tight text-white">
              {t("headline")}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#a3a19a] lg:text-xl">
              {t("subline")}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#c89b3c] px-7 py-4 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-[#f5a623]"
              >
                {t("ctaBook")}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 border border-white/30 bg-black/30 px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur transition hover:border-[#c89b3c] hover:text-[#c89b3c]"
              >
                {t("ctaWork")}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-12 flex flex-wrap items-center gap-6 text-xs uppercase tracking-widest text-[#a3a19a]">
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-[#c89b3c] text-[#c89b3c]" />
                {t("trustRating")}
              </span>
              <span>{t("trustReviews")}</span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#c89b3c]" />
                {t("trustHours")}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Counters */}
      <section className="border-b border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-6 py-12 sm:grid-cols-4 lg:px-10">
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#c89b3c]">
              <Counter to={5} decimals={1} suffix="★" />
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-[#a3a19a]">
              Google rating
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#c89b3c]">
              <Counter to={20} />
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-[#a3a19a]">
              Reviews
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#c89b3c]">
              <Counter to={24} suffix="h" />
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-[#a3a19a]">
              Open daily
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#c89b3c]">
              <Counter to={10} />
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-[#a3a19a]">
              Services
            </p>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "Podcast studio",
          "Cinematic video",
          "Photography",
          "Live streaming",
          "Documentaries",
          "Event production",
          "Open 24 hours",
        ]}
      />

      {/* SERVICES PREVIEW */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.35em] text-[#c89b3c]">
                01 · {ts("title")}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-white lg:text-5xl">
                One roof. Every story.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-[#a3a19a]">
                {ts("subtitle")}
              </p>
              <Link
                href="/services"
                className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#c89b3c] hover:underline"
              >
                {ts("viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
              {[
                { key: "podcast" },
                { key: "video" },
                { key: "photography" },
                { key: "events" },
              ].map((s, i) => (
                <Reveal key={s.key} delay={i * 0.1}>
                  <div className="h-full bg-[#0a0a0a] p-8">
                    <p className="font-[family-name:var(--font-display)] text-sm text-[#c89b3c]">
                      0{i + 1}
                    </p>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                      {ts(`${s.key}.name`)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#a3a19a]">
                      {ts(`${s.key}.desc`)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO TEASER */}
      <section className="border-y border-white/10 bg-[#0f0f0f]">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.35em] text-[#c89b3c]">
                02 · {tst("eyebrow")}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-white lg:text-5xl">
                {tst("title")}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-[#a3a19a]">
                {tst("body")}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <blockquote className="mt-8 border-l-2 border-[#c89b3c] pl-5">
                <p className="text-base italic leading-relaxed text-white">
                  &ldquo;{tst("quote")}&rdquo;
                </p>
                <footer className="mt-3 text-xs uppercase tracking-widest text-[#c89b3c]">
                  {tst("quoteAuthor")}
                </footer>
              </blockquote>
            </Reveal>
            <Reveal delay={0.4}>
              <Link
                href="/studio"
                className="mt-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#c89b3c] hover:underline"
              >
                {tst("cta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="aspect-[4/5] overflow-hidden border border-white/10 bg-[#111]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/studio/1.jpg"
                alt="Kajim Events podcast studio"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* WORK PREVIEW */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.35em] text-[#c89b3c]">
                03 · {tw("title")}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-white lg:text-5xl">
                From the studio and the field.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#c89b3c] hover:underline"
            >
              {tw("cta")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div
              key={n}
              className="aspect-[4/5] overflow-hidden border border-white/10 bg-[#111]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/work/${n}.jpg`}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS STRIP */}
      <section className="border-y border-white/10 bg-[#0f0f0f]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#c89b3c]">
              04 · {tr("title")}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-white lg:text-5xl">
              {tr("title")}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                name: "Grace Titus",
                text: "The space is professional, well-organized, and designed for high-quality productions. World-class with professional lighting, cameras, and editing support.",
              },
              {
                name: "James Maina",
                text: "From the security at the entrance to the reception by their very professional staff. Modern equipment and a splendid session.",
              },
              {
                name: "David Kiburu",
                text: "Excellent and professional services. Highly recommend them.",
              },
            ].map((r, i) => (
              <Reveal key={r.name} delay={i * 0.1}>
                <div className="border border-white/10 bg-[#0a0a0a] p-8">
                  <div className="flex gap-1 text-[#c89b3c]">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#f5f0e8]">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <p className="mt-6 text-xs uppercase tracking-widest text-[#c89b3c]">
                    {r.name}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <Link
              href="/reviews"
              className="mt-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#c89b3c] hover:underline"
            >
              {tr("cta")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
        <div className="border border-[#c89b3c]/40 bg-gradient-to-br from-[#141008] to-[#0a0a0a] p-10 sm:p-16">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#c89b3c]">
              05 · {tc("title")}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-white lg:text-5xl">
              {tc("title")}
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-xl text-base text-[#a3a19a]">
              {tc("subtitle")}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-sm bg-[#c89b3c] px-7 py-4 text-xs font-bold uppercase tracking-widest text-black hover:bg-[#f5a623]"
              >
                {t("ctaBook")}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${site.phoneRaw}`}
                className="inline-flex items-center gap-2 border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white hover:border-[#c89b3c]"
              >
                <Phone className="h-4 w-4" />
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
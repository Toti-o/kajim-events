import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.services" });
  const ts = await getTranslations({ locale, namespace: "services" });

  return (
    <>
      <PageHero
        eyebrow="Kajim Events LTD"
        title={t("title")}
        subtitle={t("subtitle")}
        height="md"
        poster="/work/1.jpg"
        video="/hero-services.mp4"
      />

      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
          {site.services.map((s, i) => (
            <Reveal key={s.key} delay={(i % 4) * 0.05}>
              <div className="h-full bg-[#0a0a0a] p-8">
                <p className="font-[family-name:var(--font-display)] text-sm text-[#c89b3c]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                  {ts(`${s.key}.name`)}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#a3a19a]">
                  {ts(`${s.key}.desc`)}
                </p>
                <a
                  href={`${site.whatsapp}?text=${encodeURIComponent(
                    `Hi Kajim Events LTD, I'd like to book ${ts(`${s.key}.name`)}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#c89b3c] hover:underline"
                >
                  {ts("bookThis")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
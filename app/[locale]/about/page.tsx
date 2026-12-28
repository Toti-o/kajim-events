import { getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });
  const tp = await getTranslations({ locale, namespace: "pages.about" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={tp("subtitle")}
        height="md"
        poster="/studio/2.jpg"
        video="/hero-about.mp4"
      />

      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-[#a3a19a]">
                {t("body")}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10 border-l-2 border-[#c89b3c] pl-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#c89b3c]">
                  {t("founderLabel")}
                </p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white">
                  {t("founderName")}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal>
              <div className="border border-white/10 bg-[#0f0f0f] p-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#c89b3c]">
                  Location
                </p>
                <p className="mt-2 text-base text-white">{site.address}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="border border-white/10 bg-[#0f0f0f] p-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#c89b3c]">
                  Hours
                </p>
                <p className="mt-2 text-base text-white">{site.hours}</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="border border-white/10 bg-[#0f0f0f] p-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#c89b3c]">
                  Phone
                </p>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="mt-2 block text-base text-white hover:text-[#c89b3c]"
                >
                  {site.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
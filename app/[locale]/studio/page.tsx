import { getTranslations, setRequestLocale } from "next-intl/server";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";

export default async function StudioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.studio" });
  const tst = await getTranslations({ locale, namespace: "studio" });

  return (
    <>
      <PageHero
        eyebrow={tst("eyebrow")}
        title={tst("title")}
        subtitle={t("subtitle")}
        height="lg"
        poster="/studio/1.jpg"
        video="/hero-studio.mp4"
      />

      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <div>
          <Reveal>
            <p className="text-base leading-relaxed text-[#a3a19a] lg:text-lg">
              {tst("body")}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-3">
              {["1", "2", "3", "4", "5"].map((n) => (
                <li key={n} className="flex items-start gap-3 text-[#f5f0e8]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#c89b3c]" />
                  <span>{tst(`features.${n}`)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-sm bg-[#c89b3c] px-7 py-4 text-xs font-bold uppercase tracking-widest text-black hover:bg-[#f5a623]"
            >
              {tst("cta")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Reveal key={n} delay={(n % 4) * 0.05}>
              <div className="aspect-[4/5] overflow-hidden border border-white/10 bg-[#111]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/studio/${n}.jpg`}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
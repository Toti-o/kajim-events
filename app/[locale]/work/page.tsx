import { getTranslations, setRequestLocale } from "next-intl/server";
import { WorkGrid } from "@/components/WorkGrid";
import { PageHero } from "@/components/PageHero";

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.work" });
  const tw = await getTranslations({ locale, namespace: "work" });

  return (
    <>
      <PageHero
        eyebrow="Kajim Events LTD"
        title={t("title")}
        subtitle={tw("subtitle")}
        height="md"
        poster="/work/4.jpg"
        video="/hero-work.mp4"
      />

      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <WorkGrid />

        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="aspect-video overflow-hidden border border-white/10 bg-black"
            >
              <video
                src={`/work/video-${n}.mp4`}
                poster={`/work/${n}.jpg`}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <>
      <PageHero
        eyebrow="Kajim Events LTD"
        title={t("title")}
        subtitle={t("subtitle")}
        height="sm"
        poster="/work/10.jpg"
        video="/hero-contact.mp4"
      />

      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 lg:grid-cols-5 lg:px-10">
        <div className="space-y-6 lg:col-span-2">
          <Reveal>
            <div className="border border-white/10 bg-[#0f0f0f] p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c89b3c]">
                {t("phone")}
              </p>
              <a
                href={`tel:${site.phoneRaw}`}
                className="mt-2 flex items-center gap-2 text-xl font-bold text-white hover:text-[#c89b3c]"
              >
                <Phone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="border border-white/10 bg-[#0f0f0f] p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c89b3c]">
                {t("email")}
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 flex items-center gap-2 text-base text-white hover:text-[#c89b3c]"
              >
                <Mail className="h-4 w-4" />
                {site.email}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-white/10 bg-[#0f0f0f] p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c89b3c]">
                {t("address")}
              </p>
              <p className="mt-2 flex items-start gap-2 text-base text-white">
                <MapPin className="mt-0.5 h-4 w-4 text-[#c89b3c]" />
                {site.address}
              </p>
              <p className="mt-2 flex items-center gap-2 text-base text-white">
                <Clock className="h-4 w-4 text-[#c89b3c]" />
                {site.hours}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <iframe
              title="Kajim Events LTD map"
              src="https://www.google.com/maps?q=Muthaiga+North+Rd,+Nairobi,+Kenya&output=embed"
              className="h-64 w-full border border-white/10"
              loading="lazy"
            />
          </Reveal>
        </div>

        <div className="lg:col-span-3">
          <Reveal delay={0.15}>
            <div className="border border-white/10 bg-[#0a0a0a] p-8">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                {t("formTitle")}
              </h2>
              <p className="mt-2 text-sm text-[#a3a19a]">{t("formSubtitle")}</p>
              <div className="mt-6">
                <BookingForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
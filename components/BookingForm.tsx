"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { site } from "@/lib/site";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email().optional().or(z.literal("")),
  eventType: z.string().min(1),
  date: z.string().optional(),
  location: z.string().optional(),
  guests: z.string().optional(),
  message: z.string().min(5),
});

type FormValues = z.infer<typeof schema>;

const eventTypes = [
  "podcast",
  "video",
  "photography",
  "documentary",
  "corporate",
  "funeral",
  "music",
  "event",
  "other",
] as const;

const inputClass =
  "border-white/15 bg-[#0f0f0f] text-white placeholder:text-white/30";

export function BookingForm() {
  const t = useTranslations("form");
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      eventType: "",
      date: "",
      location: "",
      guests: "",
      message: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    const lines = [
      "New booking request: Kajim Events LTD",
      "",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email || "-"}`,
      `Event type: ${t(`types.${data.eventType as (typeof eventTypes)[number]}`)}`,
      `Date: ${data.date || "-"}`,
      `Location: ${data.location || "-"}`,
      `Guests: ${data.guests || "-"}`,
      `Project: ${data.message}`,
    ];
    const text = encodeURIComponent(lines.join("\n"));
    window.open(`${site.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs uppercase tracking-widest text-[#a3a19a]">
            {t("name")}
          </label>
          <Input {...register("name")} placeholder={t("name")} className={inputClass} />
          {errors.name && (
            <p className="mt-1 text-xs text-red-400">{t("errors.name")}</p>
          )}
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase tracking-widest text-[#a3a19a]">
            {t("phone")}
          </label>
          <Input {...register("phone")} placeholder="+254..." type="tel" className={inputClass} />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-400">{t("errors.phone")}</p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs uppercase tracking-widest text-[#a3a19a]">
          {t("email")}
        </label>
        <Input {...register("email")} placeholder="you@example.com" type="email" className={inputClass} />
      </div>

      <div>
        <label className="mb-1 block text-xs uppercase tracking-widest text-[#a3a19a]">
          {t("eventType")}
        </label>
        <Select onValueChange={(v) => setValue("eventType", String(v), { shouldValidate: true })}>
          <SelectTrigger className="border-white/15 bg-[#0f0f0f] text-white">
            <SelectValue placeholder={t("eventTypePlaceholder")} />
          </SelectTrigger>
          <SelectContent className="border border-white/15 bg-[#0f0f0f] text-white">
            {eventTypes.map((type) => (
              <SelectItem
                key={type}
                value={type}
                className="focus:bg-[#c89b3c]/20 focus:text-[#c89b3c]"
              >
                {t(`types.${type}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.eventType && (
          <p className="mt-1 text-xs text-red-400">{t("errors.eventType")}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs uppercase tracking-widest text-[#a3a19a]">
            {t("date")}
          </label>
          <Input {...register("date")} type="date" className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase tracking-widest text-[#a3a19a]">
            {t("location")}
          </label>
          <Input {...register("location")} placeholder="Nairobi" className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-xs uppercase tracking-widest text-[#a3a19a]">
            {t("guests")}
          </label>
          <Input {...register("guests")} placeholder="e.g. 80" className={inputClass} />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs uppercase tracking-widest text-[#a3a19a]">
          {t("message")}
        </label>
        <Textarea
          {...register("message")}
          rows={4}
          placeholder={t("messagePlaceholder")}
          className={inputClass}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">{t("errors.message")}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full rounded-sm bg-[#c89b3c] py-6 text-xs font-bold uppercase tracking-widest text-black hover:bg-[#f5a623]"
      >
        {t("submit")}
      </Button>

      <p className="text-center text-xs text-[#a3a19a]">
        {t("orCall")}{" "}
        <a href={`tel:${site.phoneRaw}`} className="text-[#c89b3c] hover:underline">
          {site.phone}
        </a>
      </p>

      {sent && (
        <p className="text-center text-xs text-[#c89b3c]">{t("sent")}</p>
      )}
    </form>
  );
}
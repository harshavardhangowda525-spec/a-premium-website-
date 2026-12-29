"use client";
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { MaskedHeading, Reveal, glide } from "@/components/motion";
import { ButtonLink, SubmitButton } from "@/components/ui/Button";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { CONCERN_EVENT, bookingMessage, formatDate, timePreferences, todayISO, validateBooking, whatsappLink, type BookingDetails, type BookingErrors } from "@/lib/booking";

const steps = [
  { title: "Share your details", text: "Fill in the form. It takes about a minute." },
  { title: "Send it on WhatsApp", text: "Your message is written for you. Just press send." },
  { title: "Wait for the clinic's reply", text: "Your visit is booked once the clinic confirms the time." },
];
const concerns = [...services.map((s) => s.title), "Tooth pain", "Not sure yet"];

const field = "peer w-full rounded-2xl border bg-ivory px-4 pt-7 pb-2.5 text-navy transition-[border-color,box-shadow,background-color] duration-300 focus:border-teal-deep focus:bg-white focus:shadow-[0_0_0_4px_rgb(22_166_161/0.16)] focus:outline-none";
const tone = (error?: string) => (error ? "border-error" : "border-navy/20 hover:border-navy/40");
const labelBase = "pointer-events-none absolute left-4 origin-left transition-all duration-300 ease-glide";
const labelUp = "top-2.5 text-xs font-bold text-teal-deep";
/** Label rests inside an empty text field and floats up on focus or once filled. */
const labelFloat = `${labelBase} ${labelUp} peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-base peer-placeholder-shown:font-medium peer-placeholder-shown:text-charcoal peer-focus:top-2.5 peer-focus:text-xs peer-focus:font-bold peer-focus:text-teal-deep`;

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <m.p id={id} className="overflow-hidden text-sm font-semibold text-error" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: glide }}>
          <span className="block pt-1.5 pl-1">{message}</span>
        </m.p>
      )}
    </AnimatePresence>
  );
}

export function Booking({ concern = "", heading = "Let's find a time for you." }: { concern?: string; heading?: string }) {
  const [details, setDetails] = useState<BookingDetails>({ name: "", phone: "", date: "", time: "", concern, message: "" });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [minDate, setMinDate] = useState<string>();
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setMinDate(todayISO());
    const onConcern = (e: Event) => {
      setSent(null);
      setDetails((d) => ({ ...d, concern: (e as CustomEvent<string>).detail }));
    };
    window.addEventListener(CONCERN_EVENT, onConcern);
    return () => window.removeEventListener(CONCERN_EVENT, onConcern);
  }, []);
  useEffect(() => {
    if (!sent) return;
    // The form fades out first, so wait for the confirmation to mount.
    const t = setTimeout(() => {
      done.current?.focus({ preventScroll: true });
      done.current?.scrollIntoView({ block: "center" });
    }, 400);
    return () => clearTimeout(t);
  }, [sent]);

  const set = (key: keyof BookingDetails, value: string) => {
    const next = { ...details, [key]: value };
    setDetails(next);
    if (tried) setErrors(validateBooking(next));
  };
  const props = (key: keyof BookingDetails) => ({
    id: `booking-${key}`,
    name: key,
    value: details[key],
    onChange: (e: { target: { value: string } }) => set(key, e.target.value),
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `booking-${key}-error` : undefined,
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateBooking(details);
    setErrors(found);
    setTried(true);
    const first = (["name", "phone", "date", "time", "concern"] as const).find((k) => found[k]);
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    const url = whatsappLink(bookingMessage(details));
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(url);
  };

  const wrap = (key: keyof BookingDetails, node: ReactNode, className = "") => (
    <div className={className}>
      <div className="relative">{node}</div>
      <FieldError id={`booking-${key}-error`} message={errors[key]} />
    </div>
  );

  return (
    <section id="book" className="grain section-y relative scroll-mt-0 overflow-hidden bg-navy text-white">
      <div aria-hidden className="absolute -bottom-1/3 -left-1/5 size-[55rem] rounded-full bg-[radial-gradient(circle,rgb(22_166_161/0.32),transparent_65%)]" />
      <div className="shell relative z-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pr-8">
          <MaskedHeading text={heading} className="text-title" />
          <Reveal><p className="mt-6 max-w-md text-lead leading-relaxed text-white/85">Tell us what you need and when suits you. Your request goes straight to the clinic's WhatsApp.</p></Reveal>
          <ol className="mt-10">
            {steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.08} y={20}>
                  <div className="relative grid grid-cols-[2.75rem_1fr] gap-4 pb-8">
                    {i < steps.length - 1 && <span aria-hidden className="absolute top-11 bottom-0 left-[1.35rem] w-px bg-white/20" />}
                    <span aria-hidden className="grid size-11 place-items-center rounded-full border border-champagne/60 font-bold text-champagne">{i + 1}</span>
                    <div><h3 className="pt-0.5 text-lg">{s.title}</h3><p className="mt-1 text-white/80">{s.text}</p></div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal><p className="text-white/80">Prefer to talk? <a href={site.phone.href} className="inline-flex items-center gap-2 py-2 font-bold whitespace-nowrap text-white underline decoration-champagne/60 underline-offset-4 hover:decoration-champagne"><PhoneIcon className="size-4" />{site.phone.display}</a></p></Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="rounded-[2rem] bg-white p-5 text-charcoal shadow-float sm:p-8 lg:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <m.div key="sent" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease: glide }} className="py-4">
                  <svg viewBox="0 0 88 88" aria-hidden className="size-20" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <m.circle cx="44" cy="44" r="40" stroke="var(--color-teal)" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: glide }} />
                    <m.path d="M24 46c8 18 32 18 40 0" stroke="var(--color-navy)" strokeWidth="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: glide, delay: 0.5 }} />
                  </svg>
                  <h3 ref={done} tabIndex={-1} className="mt-6 text-3xl tracking-[-0.04em] text-navy outline-none">Your request is ready to send</h3>
                  <p className="mt-3 max-w-lg leading-relaxed">Press send in WhatsApp to deliver it. <strong className="text-navy">Your appointment is not confirmed yet.</strong> The clinic will reply to confirm the time.</p>
                  <dl className="mt-6 divide-y divide-navy/10 rounded-2xl bg-ivory px-5">
                    {[["Patient", details.name], ["Preferred date", formatDate(details.date)], ["Preferred time", details.time], ["Concern", details.concern]].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-6 py-3"><dt>{k}</dt><dd className="min-w-0 text-right font-bold break-words text-navy">{v}</dd></div>
                    ))}
                  </dl>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href={sent} variant="navy"><WhatsAppIcon /> Open WhatsApp again</ButtonLink>
                    <button type="button" onClick={() => setSent(null)} className="min-h-13 rounded-full px-6 font-bold text-navy hover:bg-navy/5">Edit details</button>
                  </div>
                </m.div>
              ) : (
                <m.form key="form" ref={form} noValidate onSubmit={submit} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }} className="grid gap-4 sm:grid-cols-2">
                  <h3 className="text-2xl tracking-[-0.03em] text-navy sm:col-span-2">Request an appointment</h3>
                  {wrap("name", <><input {...props("name")} type="text" autoComplete="name" placeholder=" " maxLength={80} className={`${field} ${tone(errors.name)}`} /><label htmlFor="booking-name" className={labelFloat}>Patient name</label></>)}
                  {wrap("phone", <><input {...props("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder=" " maxLength={18} className={`${field} ${tone(errors.phone)}`} /><label htmlFor="booking-phone" className={labelFloat}>Phone number</label></>)}
                  {wrap("date", <><input {...props("date")} type="date" min={minDate} className={`${field} min-h-16 appearance-none ${tone(errors.date)}`} /><label htmlFor="booking-date" className={`${labelBase} ${labelUp}`}>Preferred date</label></>)}
                  {wrap("concern", <>
                    <select {...props("concern")} className={`${field} min-h-16 appearance-none truncate pr-10 ${tone(errors.concern)}`}>
                      <option value="" disabled>Choose one</option>
                      {concerns.map((c) => <option key={c}>{c}</option>)}
                    </select>
                    <label htmlFor="booking-concern" className={`${labelBase} ${labelUp}`}>Dental concern</label>
                    <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-navy" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m5 8 5 5 5-5" /></svg>
                  </>)}
                  <fieldset className="sm:col-span-2" aria-describedby={errors.time ? "booking-time-error" : undefined}>
                    <legend className="mb-2 pl-1 text-sm font-bold text-navy">Preferred time</legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {timePreferences.map((t) => (
                        <label key={t} className={`relative flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border font-semibold transition-colors duration-300 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal ${details.time === t ? "border-navy bg-navy text-white" : `text-navy ${tone(errors.time)}`}`}>
                          <input type="radio" name="time" value={t} checked={details.time === t} onChange={() => set("time", t)} className="sr-only" />
                          {details.time === t && <CheckIcon />}{t}
                        </label>
                      ))}
                    </div>
                    <FieldError id="booking-time-error" message={errors.time} />
                  </fieldset>
                  {wrap("message", <><textarea {...props("message")} rows={3} placeholder=" " maxLength={600} className={`${field} block resize-y ${tone()}`} /><label htmlFor="booking-message" className={labelFloat}>Additional message (optional)</label></>, "sm:col-span-2")}
                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
                    <SubmitButton variant="navy" className="w-full sm:w-auto"><WhatsAppIcon /> Continue on WhatsApp</SubmitButton>
                    <p className="text-sm leading-snug">This is a request. The clinic confirms your appointment by reply.</p>
                  </div>
                </m.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

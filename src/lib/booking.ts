import { site } from "@/content/site";

export type BookingDetails = {
  name: string;
  phone: string;
  date: string;
  time: string;
  concern: string;
  message: string;
};
export type BookingErrors = Partial<Record<keyof BookingDetails, string>>;

export const timePreferences = ["Morning", "Afternoon", "Evening", "Any time"];

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const generalEnquiryLink = whatsappLink(
  "Hello HappyDent, I would like to ask about a dental appointment.",
);

/** Today as YYYY-MM-DD in the visitor's own time zone. */
export function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

/** Accepts 10-digit Indian mobiles, with or without +91 / 91 / 0. */
export const isIndianMobile = (value: string) =>
  /^(?:\+?91|0)?[6-9]\d{9}$/.test(value.replace(/[\s()-]/g, ""));

export function validateBooking(d: BookingDetails): BookingErrors {
  const e: BookingErrors = {};
  if (d.name.trim().length < 2) e.name = "Please enter the patient's name.";
  if (!isIndianMobile(d.phone)) e.phone = "Enter a 10-digit mobile number, such as 98765 43210.";
  if (!d.date) e.date = "Choose a preferred date.";
  else if (d.date < todayISO()) e.date = "Choose today or a later date.";
  if (!d.time) e.time = "Choose a time of day.";
  if (!d.concern) e.concern = "Choose a concern. “Not sure yet” is fine.";
  return e;
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

export function bookingMessage(d: BookingDetails) {
  return [
    "Hello HappyDent, I would like to request an appointment.",
    "",
    `Patient name: ${d.name.trim()}`,
    `Phone: ${d.phone.trim()}`,
    `Preferred date: ${formatDate(d.date)}`,
    `Preferred time: ${d.time}`,
    `Dental concern: ${d.concern}`,
    ...(d.message.trim() ? [`Message: ${d.message.trim()}`] : []),
    "",
    "Please let me know if this time is available.",
  ].join("\n");
}

/** Lets the hero card pre-select a concern in the booking form. */
export const CONCERN_EVENT = "happydent:concern";

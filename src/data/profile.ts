import { FileDown, Mail, MessageCircle, Phone } from "lucide-react";
import type { ContactLink, LockNotification } from "@/lib/types";

export const profile = {
  name: "Pejay Paronable",
  initials: "PP",
  role: "Full Stack Developer",
  tagline: "React Native apps & Next.js web",
  site: "https://pejay.is-a.dev", // absolute base for share links and images
  email: "pjparonable@gmail.com",
  phone: "+966544773176",
  phoneDisplay: "+966 54 477 3176",
  whatsapp: "https://wa.me/966544773176",
  timezone: "Asia/Riyadh",
  available: true,
  photo: "/profile.jpg",
  cv: "/cv.pdf",
  cvFileName: "Pejay-Paronable-CV.pdf",
  stats: { apps: "12", projects: "40+", years: "5+", rating: "4.8★" },
  socials: { github: "", linkedin: "", x: "" }, // TODO: fill in
};

export const contacts: ContactLink[] = [
  { label: profile.email, hint: "Email", href: `mailto:${profile.email}`, icon: Mail },
  {
    label: "WhatsApp",
    hint: profile.phoneDisplay,
    href: profile.whatsapp,
    icon: MessageCircle,
    external: true,
  },
  { label: "Call", hint: profile.phoneDisplay, href: `tel:${profile.phone}`, icon: Phone },
  {
    label: "CV",
    hint: "PDF download",
    href: profile.cv,
    icon: FileDown,
    download: profile.cvFileName,
  },
];

// Lock screen in the Contact section: an enquiry and a reply, nothing more.
export const lockNotifications: LockNotification[] = [
  {
    app: "Mail",
    emoji: "✉️",
    color: "#3a7bfd",
    time: "now",
    text: "Project enquiry: “We need an iOS and Android app. Free for a call?”",
  },
  {
    app: "WhatsApp",
    emoji: "💬",
    color: "#25d366",
    time: "now",
    text: `${profile.name.split(" ")[0]}: Happy to. What time works for you?`,
  },
];

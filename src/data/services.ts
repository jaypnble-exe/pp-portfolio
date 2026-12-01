import { Bell, CreditCard, Database, Globe, Smartphone, Store } from "lucide-react";
import type { Service } from "@/lib/types";

// What a client gets, one line each. Order: the two main deliverables first.
export const services: Service[] = [
  {
    title: "iOS and Android apps",
    subtitle: "One React Native codebase, both platforms.",
    icon: Smartphone,
  },
  {
    title: "Websites and web apps",
    subtitle: "Next.js, from storefronts to multi-client SaaS.",
    icon: Globe,
  },
  {
    title: "Backend, sign-in and data",
    subtitle: "Accounts, permissions and APIs on Supabase.",
    icon: Database,
  },
  {
    title: "Payments and subscriptions",
    subtitle: "Gateways and recurring plans in your app.",
    icon: CreditCard,
  },
  {
    title: "Notifications and media",
    subtitle: "Push, in-app and email; uploads and images.",
    icon: Bell,
  },
  {
    title: "App Store and Google Play releases",
    subtitle: "Production builds taken through review.",
    icon: Store,
  },
];

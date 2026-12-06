import type { Faq } from "../lib/schema";

export type HubId =
  | "databases-and-office"
  | "legacy-applications-and-code"
  | "operating-systems-and-servers"
  | "industrial-and-shop-floor"
  | "networks-and-infrastructure";

export type Hub = {
  slug: HubId;
  name: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  body: string[];
};

export type SystemPage = {
  slug: string;
  hub: HubId;
  name: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  symptoms: string[];
  problems: string[];
  whatWeDo: string[];
  remote: string;
  onSite: string;
  faqs: Faq[];
  related: string[];
  services: string[];
};

export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  body: string[];
  includes: string[];
  remote: string;
  onSite: string;
  faqs: Faq[];
  systems: string[];
  bookHash: string;
};

export type LocationPage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  body: string[];
  faqs: Faq[];
  systems: string[];
  nearby: string[];
};

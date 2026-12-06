import type { Hub, HubId, SystemPage } from "../types";
import { hubs } from "./hubs";
import { officeSystems } from "./office";
import { applicationSystems } from "./apps";
import { operatingSystems } from "./os";
import { industrialSystems } from "./industrial";
import { networkSystems } from "./networks";

export { hubs };

export const systems: SystemPage[] = [
  ...officeSystems,
  ...applicationSystems,
  ...operatingSystems,
  ...industrialSystems,
  ...networkSystems,
];

const seen = new Set<string>();
for (const item of [...hubs, ...systems]) {
  if (seen.has(item.slug)) {
    throw new Error(`Duplicate system slug: ${item.slug}`);
  }
  seen.add(item.slug);
}

export const getHub = (slug: string): Hub | undefined => hubs.find((hub) => hub.slug === slug);

export const getSystem = (slug: string): SystemPage | undefined =>
  systems.find((system) => system.slug === slug);

export const systemsInHub = (hub: HubId): SystemPage[] => systems.filter((system) => system.hub === hub);

export const relatedSystems = (slugs: string[]): SystemPage[] =>
  slugs.map((slug) => getSystem(slug)).filter((system): system is SystemPage => Boolean(system));

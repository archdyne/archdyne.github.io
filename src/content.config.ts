import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const homepageCollection = defineCollection({
  loader: glob({ pattern: "**/-*.{md,mdx}", base: "src/content/homepage" }),
  schema: z.object({
    banner: z.object({
      badge: z.string().optional(),
      title: z.string(),
      content: z.string(),
      image: z.string().optional(),
      button_primary: z.object({ enable: z.boolean(), label: z.string(), link: z.string() }),
      button_secondary: z.object({ enable: z.boolean(), label: z.string(), link: z.string() }),
    }),
    main_features: z.object({
      enable: z.boolean(), badge: z.string().optional(), title: z.string(), content: z.string(), items: z.array(z.string()),
    }),
    value_props: z.object({
      enable: z.boolean(), badge: z.string().optional(), title: z.string(), content: z.string(),
      items: z.array(z.object({ logo: z.string(), title: z.string(), list: z.array(z.string()).optional() })),
    }),
    partners: z.object({ badge: z.string().optional(), title: z.string() }).optional(),
    smart_platform: z.object({
      badge: z.string().optional(), title: z.string(), content: z.string(),
      cards: z.array(z.object({ title: z.string(), logo: z.string() })),
    }).optional(),
    our_features: z.object({
      enable: z.boolean(), badge: z.string().optional(), title: z.string(), content: z.string(),
      items: z.array(z.object({ logo: z.string(), title: z.string(), is_starred: z.boolean() })),
    }),
    testimonial_quote: z.object({ enable: z.boolean(), badge: z.string().optional(), title: z.string(), quote: z.string() }),
    single_testimonial: z.object({
      enable: z.boolean(), stats: z.array(z.object({ value: z.string(), label: z.string() })),
      testimonial: z.object({ quote: z.string(), avatar: z.string(), name: z.string(), company: z.string() }),
    }),
    growth_process: z.object({
      enable: z.boolean(), badge: z.string().optional(), title: z.string(),
      items: z.array(z.object({ logo: z.string(), title: z.string(), content: z.string() })),
      button: z.object({ enable: z.boolean(), label: z.string(), link: z.string() }),
    }),
    integrations: z.object({ enable: z.boolean(), badge: z.string().optional(), title: z.string(), items: z.array(z.object({ image: z.string(), alt: z.string() })) }).optional(),
    lead_generation: z.object({
      enable: z.boolean(), badge: z.string().optional(), title: z.string(), subtitle: z.string(), content: z.string(), list: z.array(z.string()), image: z.string(),
      button: z.object({ enable: z.boolean(), label: z.string(), link: z.string() }),
    }),
    pricing: z.object({ enable: z.boolean(), title: z.string(), content: z.string() }),
  }),
});

export const collections = { homepage: homepageCollection };

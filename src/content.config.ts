import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const homepageCollection = defineCollection({
  loader: glob({ pattern: "**/-*.{md,mdx}", base: "src/content/homepage" }),
  schema: z.object({
    banner: z.object({ badge: z.string(), title: z.string(), subline: z.string(), content: z.string(), button_primary: z.object({ enable: z.boolean(), label: z.string(), link: z.string() }), button_secondary: z.object({ enable: z.boolean(), label: z.string(), link: z.string() }) }),
    about: z.object({ enable: z.boolean(), title: z.string(), paragraphs: z.array(z.string()), cards: z.array(z.string()) }),
    skills: z.object({ enable: z.boolean(), title: z.string(), content: z.string(), items: z.array(z.object({ title: z.string(), list: z.array(z.string()) })) }),
    experience: z.object({ enable: z.boolean(), title: z.string(), content: z.string(), items: z.array(z.object({ role: z.string(), company: z.string(), location: z.string(), period: z.string(), bullets: z.array(z.string()) })) }),
    projects: z.object({ enable: z.boolean(), title: z.string(), content: z.string(), items: z.array(z.object({ title: z.string(), category: z.string(), problem: z.string(), details: z.string(), tags: z.array(z.string()), visual: z.string() })) }),
    devops: z.object({ enable: z.boolean(), title: z.string(), content: z.string(), items: z.array(z.string()), milestone: z.string() }),
    strengths: z.object({ enable: z.boolean(), title: z.string(), content: z.string(), items: z.array(z.string()) }),
    education: z.object({ enable: z.boolean(), items: z.array(z.object({ title: z.string(), organization: z.string(), period: z.string() })) }),
    contact: z.object({ enable: z.boolean(), title: z.string(), text: z.string(), email: z.string(), linkedin: z.string(), github: z.string(), location: z.string() }),
  }),
});

export const collections = { homepage: homepageCollection };

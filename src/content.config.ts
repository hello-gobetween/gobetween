import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

const stat = z.object({
  figure: z.string(),
  figureLead: z.string().optional(),
  figureJoin: z.string().optional(),
  figureTail: z.string().optional(),
  detail: z.string(),
  sourceLabel: z.string(),
  sourceHref: z.string(),
});

const question = z.object({
  number: z.string(),
  title: z.string(),
  detail: z.string(),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    eyebrow: z.string().optional(),
    heading: z.string().optional(),
    lead: z.string().optional(),
    offerLine: z.string().optional(),
    intro: z.union([z.string(), z.array(z.string())]).optional(),
    lede: z.string().optional(),
    effective: z.string().optional(),
    body: z.string().optional(),
    homeButton: z.string().optional(),
    searchlightButton: z.string().optional(),
    pdfButton: z.string().optional(),
    cartoon: z.string().optional(),
    cartoonAlt: z.string().optional(),
    cartoonWidth: z.number().optional(),
    cartoonHeight: z.number().optional(),
    cartoonStory: z.string().optional(),
    cartoonStoryAlt: z.string().optional(),
    cartoonStoryWidth: z.number().optional(),
    cartoonStoryHeight: z.number().optional(),
    cartoonKicker: z.string().optional(),
    cartoonHeading: z.string().optional(),
    cartoonBody: z.string().optional(),
    cartoonClose: z.string().optional(),
    cartoonNote: z.string().optional(),
    insideHeading: z.string().optional(),
    inside: z.array(z.string()).optional(),
    insideNote: z.string().optional(),
    pictureHeading: z.string().optional(),
    pictureIntro: z.string().optional(),
    websiteATitle: z.string().optional(),
    websiteA: z.array(z.string()).optional(),
    websiteBTitle: z.string().optional(),
    websiteB: z.array(z.string()).optional(),
    roundupHeading: z.string().optional(),
    roundupBody: z.string().optional(),
    roundupSearchlight: z.string().optional(),
    newsletterHeading: z.string().optional(),
    newsletterIntro: z.string().optional(),
    newsletterButton: z.string().optional(),
    formHeading: z.string().optional(),
    formIntro: z.string().optional(),
    formButton: z.string().optional(),
    getHeading: z.string().optional(),
    gets: z.array(z.string()).optional(),
    getNote: z.string().optional(),
    detailsHeading: z.string().optional(),
    searchlightPrompt: z.string().optional(),
    steps: z
      .array(
        z.object({
          title: z.string(),
          detail: z.string(),
        }),
      )
      .optional(),
    pricingEyebrow: z.string().optional(),
    pricingHeading: z.string().optional(),
    pricingNote: z.string().optional(),
    pricing: z
      .array(
        z.object({
          offer: z.string(),
          price: z.string(),
          detail: z.string(),
        }),
      )
      .optional(),
    specialHeading: z.string().optional(),
    specialBody: z.string().optional(),
    specialButton: z.string().optional(),
    fitEyebrow: z.string().optional(),
    fitHeading: z.string().optional(),
    builtHeading: z.string().optional(),
    built: z.array(z.string()).optional(),
    notHeading: z.string().optional(),
    notFor: z.array(z.string()).optional(),
    questionsEyebrow: z.string().optional(),
    questionsHeading: z.string().optional(),
    questionsIntro: z.string().optional(),
    catchLabel: z.string().optional(),
    answerLabel: z.string().optional(),
    questions: z
      .array(
        z.object({
          question: z.string(),
          catch: z.string(),
          answer: z.string(),
        }),
      )
      .optional(),
    faqEyebrow: z.string().optional(),
    faqHeading: z.string().optional(),
    faqs: z
      .array(
        z.object({
          title: z.string(),
          detail: z.string(),
        }),
      )
      .optional(),
    hero: z
      .object({
        eyebrow: z.string(),
        headline: z.string(),
        headlineEmphasis: z.string(),
        subhead: z.string(),
        cartoon: z.string(),
        cartoonAlt: z.string(),
        cartoonWidth: z.number(),
        cartoonHeight: z.number(),
      })
      .optional(),
    letter: z
      .object({
        eyebrow: z.string(),
        salute: z.string(),
        opening: z.array(z.string()),
        stats: z.array(stat),
        afterStats: z.string(),
        pullQuote: z.string(),
        questionsIntro: z.string(),
        questions: z.array(question),
        closing: z.array(z.string()),
        signoff: z.string(),
        signoffName: z.string(),
      })
      .optional(),
    searchlight: z
      .object({
        eyebrow: z.string(),
        heading: z.string(),
        intro: z.string(),
        button: z.string(),
        note: z.string(),
      })
      .optional(),
    guide: z
      .object({
        eyebrow: z.string(),
        heading: z.string(),
        intro: z.string(),
        cartoon: z.string(),
        cartoonAlt: z.string(),
        cartoonWidth: z.number(),
        cartoonHeight: z.number(),
        button: z.string(),
        note: z.string(),
        guideLink: z.string(),
        pdfLink: z.string(),
      })
      .optional(),
  }),
});

export const collections = { articles, pages };

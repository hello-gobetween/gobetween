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

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    eyebrow: z.string().optional(),
    heading: z.string().optional(),
    lead: z.string().optional(),
    offerLine: z.string().optional(),
    heroPrimaryButton: z.string().optional(),
    heroSecondaryButton: z.string().optional(),
    heroFacts: z.string().optional(),
    heroTrust: z.string().optional(),
    stepsEyebrow: z.string().optional(),
    closingHeading: z.string().optional(),
    closingBody: z.string().optional(),
    closingButton: z.string().optional(),
    closingFacts: z.string().optional(),
    statsKicker: z.string().optional(),
    familiar: z
      .object({
        kicker: z.string(),
        heading: z.string(),
        paragraphs: z.array(z.string()),
      })
      .optional(),
    validators: z
      .object({
        heading: z.string(),
        ticks: z.array(z.string()),
      })
      .optional(),
    help: z
      .object({
        kicker: z.string(),
        heading: z.string(),
        lede: z.string(),
        offers: z.array(
          z.object({
            label: z.string(),
            title: z.string(),
            body: z.string(),
            callout: z.string().optional(),
            notes: z.array(z.string()).optional(),
            price: z.string().optional(),
            linkLabel: z.string(),
            href: z.string(),
            tone: z.string().optional(),
          }),
        ),
        footerPrompt: z.string(),
        footerLink: z.string(),
      })
      .optional(),
    howItWorks: z
      .object({
        kicker: z.string(),
        heading: z.string(),
        steps: z.array(
          z.object({
            title: z.string(),
            detail: z.string(),
          }),
        ),
      })
      .optional(),
    notReady: z
      .object({
        kicker: z.string(),
        heading: z.string(),
      })
      .optional(),
    closing: z
      .object({
        heading: z.string(),
        body: z.string(),
        button: z.string(),
        facts: z.string(),
      })
      .optional(),
    intro: z.union([z.string(), z.array(z.string())]).optional(),
    lede: z.string().optional(),
    effective: z.string().optional(),
    body: z.string().optional(),
    homeButton: z.string().optional(),
    searchlightButton: z.string().optional(),
    searchlightHeading: z.string().optional(),
    searchlightBody: z.string().optional(),
    pdfButton: z.string().optional(),
    show_hero_cartoon: z.boolean().optional(),
    show_searchlight_form: z.boolean().optional(),
    show_stats_section: z.boolean().optional(),
    show_testimonials: z.boolean().optional(),
    show_newsletter_section: z.boolean().optional(),
    show_guide_section: z.boolean().optional(),
    stats: z
      .array(
        z.object({
          figure: z.string(),
          figureLead: z.string().optional(),
          figureJoin: z.string().optional(),
          figureTail: z.string().optional(),
          detail: z.string(),
          sourceLabel: z.string(),
          sourceHref: z.string(),
        }),
      )
      .optional(),
    testimonials: z
      .array(
        z.object({
          quote: z.string(),
          author: z.string(),
          business: z.string(),
          town: z.string(),
        }),
      )
      .optional(),
    guidePrompt: z.string().optional(),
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
    issueHeading: z.string().optional(),
    issueTopics: z.array(z.string()).optional(),
    startHeading: z.string().optional(),
    guideHeading: z.string().optional(),
    guideBody: z.string().optional(),
    guideLinkLabel: z.string().optional(),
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
    formNote: z.string().optional(),
    trustStrip: z.string().optional(),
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
          linkLabel: z.string().optional(),
          href: z.string().optional(),
        }),
      )
      .optional(),
    specialHeading: z.string().optional(),
    specialBody: z.string().optional(),
    specialButton: z.string().optional(),
    specialSearchlightButton: z.string().optional(),
    sampleReportButton: z.string().optional(),
    banner: z.string().optional(),
    business: z.string().optional(),
    shortName: z.string().optional(),
    previewKicker: z.string().optional(),
    previewTitle: z.string().optional(),
    previewRows: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      )
      .optional(),
    summaryHeading: z.string().optional(),
    summary: z
      .array(
        z.object({
          checked: z.string(),
          detail: z.string().optional(),
          finding: z.string(),
        }),
      )
      .optional(),
    promptsHeading: z.string().optional(),
    promptsNote: z.string().optional(),
    prompts: z
      .array(
        z.object({
          question: z.string(),
          result: z.string(),
          whyLabel: z.string().optional(),
          why: z.string(),
        }),
      )
      .optional(),
    tagline: z.string().optional(),
    checkedLine: z.string().optional(),
    pdfHref: z.string().optional(),
    workingHeading: z.string().optional(),
    working: z.array(z.string()).optional(),
    competitorsHeading: z.string().optional(),
    competitorNote: z.string().optional(),
    competitors: z
      .array(
        z.object({
          name: z.string(),
          gbpServices: z.string(),
          treatments: z.string(),
          nearbyTowns: z.string(),
          aiAnswers: z.string(),
        }),
      )
      .optional(),
    gapSteps: z.array(z.string()).optional(),
    gapLeaveAlone: z.string().optional(),
    helpHeading: z.string().optional(),
    helpIntro: z.string().optional(),
    helpOffers: z
      .array(
        z.object({
          offer: z.string(),
          price: z.string(),
          detail: z.string(),
        }),
      )
      .optional(),
    specialNote: z.string().optional(),
    explanationHeading: z.string().optional(),
    explanation: z.array(z.string()).optional(),
    stepsHeading: z.string().optional(),
    gapHeading: z.string().optional(),
    gapTitle: z.string().optional(),
    gapDetail: z.string().optional(),
    ctaHeading: z.string().optional(),
    ctaBody: z.string().optional(),
    ctaButton: z.string().optional(),
    ctaHref: z.string().optional(),
    ctaNote: z.string().optional(),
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
        cartoon: z.string().optional(),
        cartoonAlt: z.string().optional(),
        cartoonWidth: z.number().optional(),
        cartoonHeight: z.number().optional(),
        cartoonCaption: z.string().optional(),
        ctaButton: z.string().optional(),
        helpButton: z.string().optional(),
        sampleReportButton: z.string().optional(),
        trustStrip: z.string().optional(),
      })
      .optional(),
    searchlight: z
      .object({
        eyebrow: z.string(),
        heading: z.string(),
        intro: z.string(),
        plusTitle: z.string().optional(),
        plusDetail: z.string().optional(),
        formHeading: z.string().optional(),
        formIntro: z.string().optional(),
        button: z.string(),
        note: z.string(),
        sampleReportButton: z.string().optional(),
        privacy: z.string().optional(),
        thanksHeading: z.string().optional(),
        thanksBody: z.string().optional(),
        thanksButton: z.string().optional(),
        closing: z.string().optional(),
        questions: z
          .array(
            z.object({
              title: z.string(),
              detail: z.string(),
            }),
          )
          .optional(),
      })
      .optional(),
    newsletter: z
      .object({
        eyebrow: z.string(),
        heading: z.string(),
        intro: z.string(),
        cartoon: z.string().optional(),
        cartoonAlt: z.string().optional(),
        cartoonWidth: z.number().optional(),
        cartoonHeight: z.number().optional(),
        button: z.string(),
        note: z.string().optional(),
      })
      .optional(),
    aiGuide: z
      .object({
        eyebrow: z.string(),
        heading: z.string(),
        intro: z.string(),
        cartoon: z.string().optional(),
        cartoonAlt: z.string().optional(),
        cartoonWidth: z.number().optional(),
        cartoonHeight: z.number().optional(),
        linkLabel: z.string(),
      })
      .optional(),
  }),
});

export const collections = { articles, pages };

import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage:
    process.env.NODE_ENV === 'production'
      ? {
          kind: 'github',
          repo: 'mzen77/howtomakemoney-com',
        }
      : { kind: 'local' },

  singletons: {
    siteSettings: singleton({
      label: 'Site Settings',
      path: 'src/content/site-settings',
      format: { data: 'json' },
      schema: {
        siteName: fields.text({ label: 'Site Name', validation: { isRequired: true } }),
        siteUrl: fields.text({ label: 'Site URL', validation: { isRequired: true } }),
        defaultTitle: fields.text({ label: 'Default Title', validation: { isRequired: true } }),
        defaultDescription: fields.text({ label: 'Default Description', multiline: true, validation: { isRequired: true } }),
        primaryCtaLabel: fields.text({ label: 'Primary CTA Label', validation: { isRequired: true } }),
        secondaryCtaLabel: fields.text({ label: 'Secondary CTA Label', validation: { isRequired: true } }),
        newsletterHeading: fields.text({ label: 'Newsletter Heading', validation: { isRequired: true } }),
        newsletterDescription: fields.text({ label: 'Newsletter Description', multiline: true, validation: { isRequired: true } }),
        newsletterConsentLabel: fields.text({ label: 'Newsletter Consent Label', validation: { isRequired: true } }),
        contactEmail: fields.text({ label: 'Contact Email', validation: { isRequired: true } }),
        footerTagline: fields.text({ label: 'Footer Tagline' }),
        footerNav: fields.array(
          fields.object({
            label: fields.text({ label: 'Label', validation: { isRequired: true } }),
            href: fields.text({ label: 'URL', validation: { isRequired: true } }),
          }),
          {
            label: 'Footer Navigation',
            itemLabel: (props) => props.fields.label.value,
          }
        ),
      },
    }),

    homepage: singleton({
      label: 'Homepage',
      path: 'src/content/homepage',
      format: { data: 'json' },
      schema: {
        heroEyebrow: fields.text({ label: 'Hero Eyebrow' }),
        heroTitle: fields.text({ label: 'Hero Title', validation: { isRequired: true } }),
        heroDescription: fields.text({ label: 'Hero Description', multiline: true, validation: { isRequired: true } }),
        heroPrimaryCta: fields.text({ label: 'Hero Primary CTA', validation: { isRequired: true } }),
        heroSecondaryCta: fields.text({ label: 'Hero Secondary CTA', validation: { isRequired: true } }),
        problemHeading: fields.text({ label: 'Problem Heading', validation: { isRequired: true } }),
        problemBody: fields.text({ label: 'Problem Body', multiline: true, validation: { isRequired: true } }),
        solutionHeading: fields.text({ label: 'Solution Heading', validation: { isRequired: true } }),
        solutionBody: fields.text({ label: 'Solution Body', multiline: true, validation: { isRequired: true } }),
        criteriaHeading: fields.text({ label: 'Criteria Heading', validation: { isRequired: true } }),
        criteriaItems: fields.array(
          fields.object({
            title: fields.text({ label: 'Title', validation: { isRequired: true } }),
            description: fields.text({ label: 'Description', multiline: true, validation: { isRequired: true } }),
            icon: fields.select({
              label: 'Icon',
              options: [
                { label: 'Clock', value: 'clock' },
                { label: 'Wallet', value: 'wallet' },
                { label: 'Star', value: 'star' },
                { label: 'Map', value: 'map' },
                { label: 'Shield', value: 'shield' },
                { label: 'Target', value: 'target' },
                { label: 'Laptop', value: 'laptop' },
                { label: 'Shop', value: 'shop' },
              ],
              defaultValue: 'clock',
            }),
          }),
          {
            label: 'Criteria Items',
            itemLabel: (props) => props.fields.title.value,
          }
        ),
        roadmapHeading: fields.text({ label: 'Roadmap Heading', validation: { isRequired: true } }),
        roadmapSteps: fields.array(
          fields.object({
            stepLabel: fields.text({ label: 'Step Label', validation: { isRequired: true } }),
            title: fields.text({ label: 'Title', validation: { isRequired: true } }),
            description: fields.text({ label: 'Description', multiline: true, validation: { isRequired: true } }),
          }),
          {
            label: 'Roadmap Steps',
            itemLabel: (props) => props.fields.stepLabel.value,
          }
        ),
        featuredGuideHeading: fields.text({ label: 'Featured Guide Heading', validation: { isRequired: true } }),
        featuredGuideSlugs: fields.array(
          fields.relationship({ label: 'Guide', collection: 'guides' }),
          {
            label: 'Featured Guide Slugs',
            itemLabel: (props) => props.value ?? 'Select a guide',
          }
        ),
        categoryHeading: fields.text({ label: 'Category Heading', validation: { isRequired: true } }),
        featuredCategorySlugs: fields.array(
          fields.relationship({ label: 'Category', collection: 'categories' }),
          {
            label: 'Featured Category Slugs',
            itemLabel: (props) => props.value ?? 'Select a category',
          }
        ),
      },
    }),

    methodologyPage: singleton({
      label: 'Methodology Page',
      path: 'src/content/methodology-page',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Title', validation: { isRequired: true } }),
        intro: fields.text({ label: 'Intro', multiline: true, validation: { isRequired: true } }),
        criteria: fields.array(
          fields.object({
            name: fields.text({ label: 'Name', validation: { isRequired: true } }),
            description: fields.text({ label: 'Description', multiline: true, validation: { isRequired: true } }),
            weightNote: fields.text({ label: 'Weight Note', validation: { isRequired: true } }),
          }),
          {
            label: 'Criteria',
            itemLabel: (props) => props.fields.name.value,
          }
        ),
        matchingExplanation: fields.text({ label: 'Matching Explanation', multiline: true, validation: { isRequired: true } }),
        disclaimer: fields.text({ label: 'Disclaimer', multiline: true, validation: { isRequired: true } }),
      },
    }),

    aboutPage: singleton({
      label: 'About Page',
      path: 'src/content/about-page',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Title', validation: { isRequired: true } }),
        body: fields.text({ label: 'Body', multiline: true, validation: { isRequired: true } }),
      },
    }),

    contactPage: singleton({
      label: 'Contact Page',
      path: 'src/content/contact-page',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Title', validation: { isRequired: true } }),
        intro: fields.text({ label: 'Intro', multiline: true, validation: { isRequired: true } }),
        formSuccessMessage: fields.text({ label: 'Form Success Message', validation: { isRequired: true } }),
        formErrorMessage: fields.text({ label: 'Form Error Message', validation: { isRequired: true } }),
      },
    }),

    privacyPolicy: singleton({
      label: 'Privacy Policy',
      path: 'src/content/privacy-policy',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Title', validation: { isRequired: true } }),
        body: fields.text({ label: 'Body (Markdown)', multiline: true, validation: { isRequired: true } }),
      },
    }),

    termsPage: singleton({
      label: 'Terms Page',
      path: 'src/content/terms-page',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Title', validation: { isRequired: true } }),
        body: fields.text({ label: 'Body (Markdown)', multiline: true, validation: { isRequired: true } }),
      },
    }),
  },

  collections: {
    categories: collection({
      label: 'Categories',
      slugField: 'title',
      path: 'src/content/categories/*',
      format: { contentField: 'introBody' },
      entryLayout: 'content',
      schema: {
        title: fields.text({ label: 'Title', validation: { isRequired: true } }),
        description: fields.text({ label: 'Description', multiline: true, validation: { isRequired: true } }),
        shortLabel: fields.text({ label: 'Short Label', validation: { isRequired: true } }),
        icon: fields.select({
          label: 'Icon',
          options: [
            { label: 'Laptop', value: 'laptop' },
            { label: 'Shop', value: 'shop' },
            { label: 'Clock', value: 'clock' },
            { label: 'Wallet', value: 'wallet' },
            { label: 'Star', value: 'star' },
            { label: 'Map', value: 'map' },
            { label: 'Shield', value: 'shield' },
            { label: 'Target', value: 'target' },
          ],
          defaultValue: 'laptop',
        }),
        introBody: fields.markdoc({
          label: 'Intro Body',
          options: {
            dividers: true,
            links: true,
            images: true,
            headings: [2, 3, 4],
          },
        }),
        featured: fields.checkbox({ label: 'Featured', defaultValue: false }),
        sortOrder: fields.number({ label: 'Sort Order', validation: { isRequired: true } }),
        seoTitle: fields.text({ label: 'SEO Title', validation: { isRequired: true } }),
        seoDescription: fields.text({ label: 'SEO Description', multiline: true, validation: { isRequired: true } }),
      },
    }),

    methods: collection({
      label: 'Methods',
      slugField: 'title',
      path: 'src/content/methods/*',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Title', validation: { isRequired: true } }),
        summary: fields.text({ label: 'Summary', multiline: true, validation: { isRequired: true } }),
        category: fields.relationship({ label: 'Category', collection: 'categories', validation: { isRequired: true } }),
        format: fields.select({
          label: 'Format',
          options: [
            { label: 'Online', value: 'online' },
            { label: 'Offline', value: 'offline' },
            { label: 'Hybrid', value: 'hybrid' },
          ],
          defaultValue: 'online',
        }),
        timeToFirstIncome: fields.select({
          label: 'Time to First Income',
          options: [
            { label: 'Same Week', value: 'same_week' },
            { label: 'Within Month', value: 'within_month' },
            { label: '1-3 Months', value: 'one_to_three_months' },
            { label: 'Longer Term', value: 'longer_term' },
          ],
          defaultValue: 'within_month',
        }),
        startupCost: fields.select({
          label: 'Startup Cost',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Under $100', value: 'under_100' },
            { label: '$100-$500', value: '100_to_500' },
            { label: '$500+', value: '500_plus' },
          ],
          defaultValue: 'none',
        }),
        skillLevel: fields.select({
          label: 'Skill Level',
          options: [
            { label: 'Beginner', value: 'beginner' },
            { label: 'Intermediate', value: 'intermediate' },
            { label: 'Advanced', value: 'advanced' },
          ],
          defaultValue: 'beginner',
        }),
        locationFlexibility: fields.select({
          label: 'Location Flexibility',
          options: [
            { label: 'Anywhere', value: 'anywhere' },
            { label: 'Urban Biased', value: 'urban_biased' },
            { label: 'Local Market Needed', value: 'local_market_needed' },
          ],
          defaultValue: 'anywhere',
        }),
        physicalDemand: fields.select({
          label: 'Physical Demand',
          options: [
            { label: 'Low', value: 'low' },
            { label: 'Moderate', value: 'moderate' },
            { label: 'High', value: 'high' },
          ],
          defaultValue: 'low',
        }),
        riskLevel: fields.select({
          label: 'Risk Level',
          options: [
            { label: 'Low', value: 'low' },
            { label: 'Medium', value: 'medium' },
            { label: 'High', value: 'high' },
          ],
          defaultValue: 'low',
        }),
        incomeType: fields.select({
          label: 'Income Type',
          options: [
            { label: 'Side Income', value: 'side_income' },
            { label: 'Part Time', value: 'part_time' },
            { label: 'Full Time Path', value: 'full_time_path' },
          ],
          defaultValue: 'side_income',
        }),
        bestFor: fields.array(
          fields.text({ label: 'Best For' }),
          { label: 'Best For', itemLabel: (props) => props.value }
        ),
        notIdealFor: fields.array(
          fields.text({ label: 'Not Ideal For' }),
          { label: 'Not Ideal For', itemLabel: (props) => props.value }
        ),
        whyItWorks: fields.text({ label: 'Why It Works', multiline: true, validation: { isRequired: true } }),
        gettingStarted: fields.text({ label: 'Getting Started', multiline: true, validation: { isRequired: true } }),
        affiliateNote: fields.text({ label: 'Affiliate Note' }),
        relatedGuide: fields.relationship({ label: 'Related Guide', collection: 'guides', validation: { isRequired: true } }),
        featured: fields.checkbox({ label: 'Featured', defaultValue: false }),
      },
    }),

    guides: collection({
      label: 'Guides',
      slugField: 'title',
      path: 'src/content/guides/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      schema: {
        title: fields.text({ label: 'Title', validation: { isRequired: true } }),
        excerpt: fields.text({ label: 'Excerpt', multiline: true, validation: { isRequired: true } }),
        category: fields.relationship({ label: 'Category', collection: 'categories', validation: { isRequired: true } }),
        heroKicker: fields.text({ label: 'Hero Kicker' }),
        publishDate: fields.date({ label: 'Publish Date', validation: { isRequired: true } }),
        readTime: fields.number({ label: 'Read Time (minutes)', validation: { isRequired: true } }),
        featured: fields.checkbox({ label: 'Featured', defaultValue: false }),
        assessmentRelevant: fields.checkbox({ label: 'Assessment Relevant', defaultValue: false }),
        coverImage: fields.image({ label: 'Cover Image', directory: 'public/images/guides', publicPath: '/images/guides/' }),
        seoTitle: fields.text({ label: 'SEO Title', validation: { isRequired: true } }),
        seoDescription: fields.text({ label: 'SEO Description', multiline: true, validation: { isRequired: true } }),
        body: fields.markdoc({
          label: 'Body',
          options: {
            dividers: true,
            links: true,
            images: true,
            headings: [2, 3, 4],
          },
        }),
        relatedMethods: fields.array(
          fields.relationship({ label: 'Method', collection: 'methods' }),
          {
            label: 'Related Methods',
            itemLabel: (props) => props.value ?? 'Select a method',
          }
        ),
        keyTakeaways: fields.array(
          fields.text({ label: 'Takeaway' }),
          { label: 'Key Takeaways', itemLabel: (props) => props.value }
        ),
      },
    }),

    newsletterOffers: collection({
      label: 'Newsletter Offers',
      slugField: 'title',
      path: 'src/content/newsletter-offers/*',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Title', validation: { isRequired: true } }),
        description: fields.text({ label: 'Description', multiline: true, validation: { isRequired: true } }),
        deliveryType: fields.select({
          label: 'Delivery Type',
          options: [
            { label: 'Email Series', value: 'email_series' },
            { label: 'PDF', value: 'pdf' },
          ],
          defaultValue: 'email_series',
        }),
        priceLabel: fields.text({ label: 'Price Label', validation: { isRequired: true } }),
        audienceNote: fields.text({ label: 'Audience Note', multiline: true, validation: { isRequired: true } }),
        active: fields.checkbox({ label: 'Active', defaultValue: true }),
      },
    }),
  },
});

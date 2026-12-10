import { BsLayoutTextWindow } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  icon: BsLayoutTextWindow,
  fields: [
    defineField({
      name: 'eyebrowText',
      title: 'Eyebrow Text',
      type: 'internationalizedArrayString',
      description: 'This is the small text that appears above the title',
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'internationalizedArrayString',
      description: 'This is the H1 title of the homepage',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'overviewCard',
      title: 'Overview Cards',
      type: 'array',
      of: [{ type: 'overviewCard' }],
    }),
    defineField({
      name: 'popularPosts',
      title: 'Popular Posts',
      type: 'array',
      description: 'Select up to 2 posts to feature on the homepage',
      of: [
        {
          type: 'reference',
          to: [{ type: 'post' }],
          options: {
            disableNew: true,
          },
        },
      ],
      validation: (Rule) => Rule.max(2),
    }),
    defineField({
      name: 'featuredExamples',
      title: 'Featured Examples',
      type: 'array',
      description: 'Select up to 5 examples to feature on the homepage',
      of: [
        {
          type: 'reference',
          to: [{ type: 'example' }],
          options: {
            disableNew: true,
          },
        },
      ],
      validation: (Rule) => Rule.max(5),
    }),
    defineField({
      name: 'featuredIntegrations',
      title: 'Featured Integrations',
      type: 'array',
      description: 'Select up to 5 integrations to feature on the homepage',
      of: [
        {
          type: 'reference',
          to: [{ type: 'integration' }],
          options: {
            disableNew: true,
          },
        },
      ],
      validation: (Rule) => Rule.max(5),
    }),
    defineField({
      type: 'internationalizedArraySeo',
      name: 'SEO',
      title: 'SEO',
    }),
    defineField({
      name: 'landingPage',
      type: 'boolean',
      initialValue: true,
      hidden: true,
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Homepage',
      };
    },
  },
});

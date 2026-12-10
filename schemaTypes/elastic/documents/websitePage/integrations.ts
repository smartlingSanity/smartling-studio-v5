import { defineField, defineType } from 'sanity';
import { BsLayoutTextWindow } from 'react-icons/bs';

export default defineType({
  name: 'integrationsLanding',
  title: 'Integrations Landing Page',
  type: 'document',
  icon: BsLayoutTextWindow,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'internationalizedArrayString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pageInfo',
      title: 'Page Info',
      type: 'internationalizedArrayPageInfo',
    }),
    defineField({
      name: 'integrations',
      title: 'Integrations',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'integration' }],
        },
      ],
      validation: (Rule) => Rule.required().unique(),
    }),
    defineField({
      name: 'SEO',
      title: 'SEO',
      type: 'internationalizedArraySeo',
    }),
    defineField({
      name: 'landingPage',
      type: 'boolean',
      initialValue: true,
      hidden: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        title: title?.find((item) => item.language === 'en')?.value || '',
      };
    },
  },
});

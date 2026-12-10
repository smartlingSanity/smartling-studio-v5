import { BsLayoutTextWindow } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'tutorialsLanding',
  title: 'Tutorials Landing',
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
      name: 'overviewCard',
      title: 'Overview Cards',
      type: 'array',
      of: [{ type: 'overviewCard' }],
    }),
    defineField({
      type: 'seo',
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

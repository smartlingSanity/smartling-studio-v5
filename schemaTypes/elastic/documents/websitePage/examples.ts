import { defineField, defineType } from 'sanity';
import { BsLayoutTextWindow } from 'react-icons/bs';

export default defineType({
  name: 'examplesLanding',
  title: 'Examples Landing Page',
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
      name: 'examplesGroups',
      title: 'Example Groups',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'examplesGroup',
          fields: [
            defineField({
              name: 'title',
              type: 'internationalizedArrayString',
              title: 'Group Title',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'exampleLinks',
              title: 'Examples',
              type: 'array',
              of: [
                {
                  type: 'reference',
                  to: { type: 'example' },
                  options: {
                    disableNew: true,
                  },
                },
              ],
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
        },
      ],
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

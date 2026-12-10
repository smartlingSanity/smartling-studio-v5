import { BsTranslate } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'BlogPageTranslations',
  title: 'Blog Page Translations',
  type: 'document',
  icon: BsTranslate,
  fields: [
    defineField({
      name: 'translations',
      title: 'Translations',
      type: 'object',
      fields: [
        defineField({
          name: 'blog',
          title: 'Blog',
          type: 'object',
          fields: [
            defineField({
              name: 'all',
              title: '"All" category pill',
              type: 'internationalizedArrayString',
            }),
            defineField({
              name: 'categoryNavigation',
              title: 'Category navigation aria-label',
              type: 'internationalizedArrayString',
            }),
            defineField({
              name: 'pagination',
              title: 'Pagination',
              type: 'object',
              fields: [
                defineField({
                  name: 'navigation',
                  title: 'Navigation aria-label',
                  type: 'internationalizedArrayString',
                }),
                defineField({
                  name: 'previous',
                  title: 'Previous page aria-label',
                  type: 'internationalizedArrayString',
                }),
                defineField({
                  name: 'goToPage',
                  title: 'Go to page aria-label',
                  type: 'internationalizedArrayString',
                  description: 'Use {page} as a variable for the page number.',
                }),
                defineField({
                  name: 'next',
                  title: 'Next page aria-label',
                  type: 'internationalizedArrayString',
                }),
                defineField({
                  name: 'itemsInfo',
                  title: 'Items info text',
                  type: 'internationalizedArrayString',
                  description:
                    'Example: "Showing items 1 to 10 of 50". Use {start}, {end}, and {total} as variables.',
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {},
});

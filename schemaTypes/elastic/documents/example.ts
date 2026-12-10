import { BsBoxArrowInUpRight } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'example',
  title: 'Example',
  type: 'document',
  icon: BsBoxArrowInUpRight,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'internationalizedArrayString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'link',
      title: 'Link to Example',
      type: 'url',
      validation: (Rule) =>
        Rule.uri({
          scheme: ['http', 'https'],
        }),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: { type: 'category' },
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
});

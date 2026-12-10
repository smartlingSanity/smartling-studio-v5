import { BsBox } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'categoryCTA',
  title: 'Category CTA',
  type: 'document',
  icon: BsBox,
  fields: [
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
      validation: (Rule) => Rule.max(1),
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'internationalizedArrayContentSimple',
    }),
  ],
  preview: {
    select: {
      category: 'category.0.title',
    },
    prepare({ category }) {
      return {
        title: category || 'No category',
      };
    },
  },
});

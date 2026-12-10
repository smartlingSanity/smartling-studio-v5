import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'contentBlock',
  title: 'Body',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'Quote', value: 'blockquote' },
      ],
    },
    {
      type: 'image',
    },
    {
      type: 'code',
      options: {
        theme: 'github',
        language: 'javascript',
      },
    },
    defineField({
      name: 'table',
      title: 'Table',
      type: 'table',
    }),
  ],
  description: 'Add and format rich text content.',
});

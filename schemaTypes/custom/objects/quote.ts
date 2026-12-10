import { defineField } from 'sanity'

export const quote = defineField({
  name: 'quote',
  title: 'Quote',
  type: 'object',
  fields: [
    {
      name: 'quoteAuthor',
      title: 'Quote Author',
      type: 'string',
    },
    {
      name: 'authorTitle',
      title: 'Author Title',
      type: 'string',
    },
    {
      name: 'orientation',
      title: 'Orientation',
      description: 'Choose vertical or horizontal',
      type: 'string',
      options: {
        list: [
          { title: 'Vertical', value: 'vertical' },
          { title: 'Horizontal (default)', value: 'horizontal' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
    },
  ],
  preview: {
    select: {
      title: 'authorTitle',
      subtitle: 'quoteAuthor',
    },
  },
})

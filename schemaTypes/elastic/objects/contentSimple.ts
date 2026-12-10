import { defineArrayMember, defineField, defineType } from 'sanity';

export default defineType({
  name: 'contentSimple',
  title: 'Content',
  type: 'array',
  of: [
    defineArrayMember({
      title: 'Block',
      type: 'block',
      styles: [{ title: 'Body', value: 'normal' }],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Code', value: 'code' },
        ],
      },
    }),
    defineField({
      name: 'code',
      title: 'Code Block',
      type: 'code',
    }),
    defineField({
      name: 'table',
      title: 'Table',
      type: 'table',
    }),
  ],
});

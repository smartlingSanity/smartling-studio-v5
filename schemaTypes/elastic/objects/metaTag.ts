import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'metaTag',
  title: 'Meta Tag',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'string',
    }),
  ],
});

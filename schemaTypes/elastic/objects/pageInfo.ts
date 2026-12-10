import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'pageInfo',
  title: 'Page Info',
  type: 'object',
  fields: [
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'string',
      description: 'Optional subheading seen under page title',
    }),
    defineField({
      name: 'pageDescription',
      title: 'Page Description',
      type: 'contentSimple',
      description: 'Optional intro paragraph above page content',
    }),
  ],
});

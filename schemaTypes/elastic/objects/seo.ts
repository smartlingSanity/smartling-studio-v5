import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  description: 'These settings will override the default inputs for this page',
  fields: [
    defineField({
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      initialValue: (document) => document?.title || '',
    }),
    defineField({
      name: 'description',
      title: 'SEO Description',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'SEO Image',
      type: 'image',
    }),
    defineField({
      name: 'canonicalTag',
      title: 'Canonical Tag',
      type: 'string',
    }),
    defineField({
      name: 'noIndex',
      title: 'Do not index',
      type: 'boolean',
      description: 'Prevent search engines from indexing this page',
    }),
    defineField({
      name: 'metaTag',
      type: 'metaTag',
    }),
  ],
});

import { BsColumnsGap } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'integration',
  title: 'Integration',
  type: 'document',
  icon: BsColumnsGap,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'menuTitle',
      title: 'Menu Title',
      type: 'string',
      description:
        'For a custom title to appear in the table of contents, declare a short one here or leave it blank for the title to be used.',
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'internationalizedArrayContentSimple',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'internationalizedArrayContent',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Integration Type',
      type: 'string',
      options: {
        list: [
          { title: 'Model Providers', value: 'modelProviders' },
          {
            title: 'RAG Development Frameworks',
            value: 'developmentFrameworks',
          },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'internationalizedArraySeo',
      name: 'SEO',
      title: 'SEO',
    }),
  ],
});

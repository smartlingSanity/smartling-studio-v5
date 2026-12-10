import { defineField, defineType } from 'sanity';

type DocumentType = {
  customUrl?: string;
  documentLink?: { _ref: string };
};

export default defineType({
  name: 'overviewCard',
  title: 'Overview Card',
  type: 'object',
  fieldsets: [
    {
      name: 'linkOptions',
      title: 'Apply either a custom URL or link to another document',
      options: { collapsible: false },
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'internationalizedArrayString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'image',
      description:
        'This icon appears next to the title of the tutorial. Please refer to this link for possible icons to download and upload: https://icons.getbootstrap.com/',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'internationalizedArrayText',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'customUrl',
      type: 'string',
      title: 'Custom URL',
      fieldset: 'linkOptions',
      description: 'Can be "/page" or "https://example.com"',
      validation: (Rule) =>
        Rule.custom((customUrl, { parent }) =>
          customUrl || (parent as DocumentType)?.documentLink
            ? true
            : 'Either a custom URL or link to a document must be filled out.',
        ),
    }),
    defineField({
      name: 'documentLink',
      title: 'Link to other documents',
      type: 'reference',
      fieldset: 'linkOptions',
      to: [{ type: 'tutorial' }, { type: 'integration' }],
      options: {
        disableNew: true,
      },
      validation: (Rule) =>
        Rule.custom((documentLink, { parent }) =>
          documentLink || (parent as DocumentType)?.customUrl
            ? true
            : 'Either a custom URL or link to a document must be filled out.',
        ),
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

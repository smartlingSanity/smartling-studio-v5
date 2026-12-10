import { BsJournalText } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'chapter',
  title: 'Chapter',
  type: 'document',
  icon: BsJournalText,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'internationalizedArrayString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Generate from the title or create your own',
      options: {
        source: 'title',
        isUnique: async () => {
          // This function always returns true, allowing duplicate slugs for tutorials
          return true;
        },
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'parent',
      title: 'Parent',
      type: 'reference',
      to: [{ type: 'tutorial' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleOnly',
      title: 'Display as title only',
      type: 'boolean',
      description:
        'Select true to only display this chapter as a heading with no content',
    }),
    defineField({
      name: 'menuTitle',
      title: 'Menu Title',
      type: 'internationalizedArrayString',
      description:
        'For a custom title to appear in the table of contents, please declare a short one here or leave it blank to use the title.',
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'internationalizedArrayContent',
    }),
    defineField({
      name: 'pages',
      title: 'Pages',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'page' }], weak: false }],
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

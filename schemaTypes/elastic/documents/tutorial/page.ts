import { BsJournalText } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';
interface LocalizedField {
  _key: string;
  language: string;
  _type: string;
  value: string;
}

export default defineType({
  name: 'page',
  title: 'Page',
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
      options: {
        source: (doc) => {
          const englishTitle = (doc.title as LocalizedField[])?.find(
            (lang) => lang.language === 'en',
          )?.value;
          return englishTitle || '';
        },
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
      to: [{ type: 'chapter' }],
      validation: (Rule) => Rule.required(),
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

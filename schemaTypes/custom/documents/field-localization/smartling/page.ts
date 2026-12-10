import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

export const pageType = defineField({
  name: 'page_internationalized_object',
  title: 'Page (smartling fields: object)',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'localeSlug',
      options: {source: 'title'},
    }),
    defineField({
      name: 'body',
      type: 'localeBlockContent',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title.en,
      }
    },
  },
})

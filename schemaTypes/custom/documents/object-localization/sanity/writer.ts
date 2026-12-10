import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

export const writerType = defineField({
  name: 'writer',
  title: 'Writer (document)',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'writer_name',
      title: 'Writer Name',
      type: 'string',
      components: {},
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'writer_name',
    },
  },
})

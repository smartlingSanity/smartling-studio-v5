import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

export const leafLevelTwoSanityFieldsArrayType = defineField({
  name: 'leaf_level_2_sanity_fields_array',
  title: 'Leaf: level 2 (sanity fields: array)',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'internationalizedArrayString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      type: 'internationalizedArrayText',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})

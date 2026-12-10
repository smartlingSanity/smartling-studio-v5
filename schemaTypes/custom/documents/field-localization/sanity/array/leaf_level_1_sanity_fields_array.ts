import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

export const leafLevelOneSanityFieldsArrayType = defineField({
  name: 'leaf_level_1_sanity_fields_array',
  title: 'Leaf: level 1 (sanity fields: array)',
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
    defineField({
      title: 'Leaf: level 2 (single reference)',
      name: 'leaf_level_2_reference_field_single_sanity_fields_array',
      type: 'reference',
      to: [{type: 'leaf_level_2_sanity_fields_array'}]
    }),
    defineField({
      title: 'Leaf: level 2 (array of references)',
      name: 'leaf_level_2_reference_field_array_sanity_fields_array',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [
            {type: 'leaf_level_2_sanity_fields_array'},
          ]
        }
      ]
    }),
    defineField({
      title: 'Leaf: level 2 (array of types)',
      name: 'leaf_level_2_type_field_array_sanity_fields_array',
      type: 'array',
      of: [{type: 'leaf_level_2_sanity_fields_array'}]
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})

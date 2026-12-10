import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

export const rootSanityFieldsArrayType = defineField({
  name: 'root_sanity_fields_array',
  title: 'Root (sanity fields: array)',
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
      title: 'Leaf: level 1 (single reference)',
      name: 'leaf_level_1_reference_field_single_sanity_fields_array',
      type: 'reference',
      to: [{type: 'leaf_level_1_sanity_fields_array'}]
    }),
    defineField({
      title: 'Leaf: level 1 (array of references)',
      name: 'leaf_level_1_reference_field_array_sanity_fields_array',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [
            {type: 'leaf_level_1_sanity_fields_array'},
          ]
        }
      ]
    }),
    defineField({
      title: 'Leaf: level 1 (array of types)',
      name: 'leaf_level_1_type_field_array_sanity_fields_array',
      type: 'array',
      of: [{type: 'leaf_level_1_sanity_fields_array'}]
    }),
    defineField({
      name: 'portableText_block',
      type: 'portableText',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})

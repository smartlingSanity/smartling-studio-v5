import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

export const demoType = defineField({
  name: 'demo_page',
  title: 'Demo (sanity objects)',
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
      name: 'string_field',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'text_field',
      type: 'text',
    }),
    defineField({
      name: 'number_field',
      type: 'number',
    }),
    defineField({
      name: 'boolean_field',
      type: 'boolean',
    }),
    defineField({
      name: 'date_field',
      type: 'date',
    }),
    defineField({
      name: 'datetime_field',
      type: 'datetime',
    }),
    defineField({
      name: 'reference_field',
      type: 'reference',
      to: [{type: 'root_page'}]
    }),
    defineField({
      name: 'array_of_references',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [
            {type: 'leaf_level_1_page'},
          ]
        }
      ]
    }),
    defineField({
      name: 'array_of_types',
      type: 'array',
      of: [{type: 'leaf_level_2_page'}]
    }),
    defineField({
      name: 'image_field',
      type: 'image',
    }),
    defineField({
      name: 'slug_field',
      type: 'slug',
    }),
    defineField({
      name: 'geopoint_field',
      type: 'geopoint',
    }),
    defineField({
      name: 'blockContent_field',
      type: 'blockContent',
    }),
    defineField({
      name: 'self_reference',
      type: 'array',
      of: [{type: 'demo_page'}]
    }),
  ],
  preview: {
    select: {
      title: 'string_field',
    },
  },
})

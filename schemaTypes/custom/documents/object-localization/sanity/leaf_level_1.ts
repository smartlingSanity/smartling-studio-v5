import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

export const leafLevelOneType = defineField({
  name: 'leaf_level_1_page',
  title: 'Leaf: level 1 (sanity objects)',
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
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      type: 'text',
    }),
    defineField({
      title: 'Leaf: level 2 (single reference)',
      name: 'leaf_level_2_reference_field_single',
      type: 'reference',
      to: [{type: 'leaf_level_2_page'}]
    }),
    defineField({
      title: 'Leaf: level 2 (array of references)',
      name: 'leaf_level_2_reference_field_array',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [
            {type: 'leaf_level_2_page'},
          ]
        }
      ]
    }),
    defineField({
      title: 'Leaf: level 2 (array of types)',
      name: 'leaf_level_2_type_field_array',
      type: 'array',
      of: [{type: 'leaf_level_2_page'}]
    }),
    defineField({
      name: 'content_block',
      type: 'contentBlock',
    }),
    defineField({
      "name": "bio",
      "title": "Bio",
      "type": "array",
      "of": [
        {
          "title": "Block",
          "type": "block",
          "styles": [
            {
              "title": "Normal",
              "value": "normal"
            }
          ],
          "lists": []
        }
      ],
      "description": "description"
    }),
    defineField({
      title: 'Root (sanity objects)',
      name: 'root_reference_from_leaf_level_1_field_single',
      type: 'reference',
      to: [{type: 'root_page'}]
    }),
    defineField({
      name: 'writer',
      title: 'Writer',
      type: 'reference',
      to: [{type: 'writer'}]
    })
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})

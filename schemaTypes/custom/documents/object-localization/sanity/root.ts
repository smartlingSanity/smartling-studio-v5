import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

export const rootType = defineField({
  name: 'root_page',
  title: 'Root (sanity objects)',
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
      title: 'Leaf: level 1 (single reference)',
      name: 'leaf_level_1_reference_field_single',
      type: 'reference',
      to: [{type: 'leaf_level_1_page'}]
    }),
    defineField({
      title: 'Leaf: level 1 (array of references)',
      name: 'leaf_level_1_reference_field_array',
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
      title: 'Leaf: level 1 (array of types)',
      name: 'leaf_level_1_type_field_array',
      type: 'array',
      of: [{type: 'leaf_level_1_page'}]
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
        },
        defineField({
          name: 'table',
          title: 'Table',
          type: 'table',
        }),
      ],
      "description": "description"
    }),
    defineField({
      name: 'portableText_block',
      type: 'portableText',
    }),
    defineField({
      name: 'examplesGroups',
      title: 'Example Groups',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'examplesGroup',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
              title: 'Group Title',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'exampleLinks',
              title: 'Examples',
              type: 'array',
              of: [
                {
                  type: 'reference',
                  to: { type: 'leaf_level_1_page' },
                  options: {
                    disableNew: true,
                  },
                },
              ],
            }),
          ],
        },
      ],
    }),
    // define field author of type=object with fields
    defineField({
      name: 'writer',
      title: 'Writer',
      type: 'object',
      fields: [
        defineField({
          name: 'id',
          title: '@id (optional)',
          description: 'In schema markup, the @id is used to provide a unique identifier for an item, helping search engines understand and link related information on the web.',
          type: 'string'
        }),
        defineField({
          name: 'name',
          title: 'Name',
          type: 'string',
          components: {}
        })
      ]
    })
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})

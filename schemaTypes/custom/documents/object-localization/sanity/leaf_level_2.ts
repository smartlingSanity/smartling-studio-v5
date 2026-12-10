import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

export const leafLevelTwoType = defineField({
  name: 'leaf_level_2_page',
  title: 'Leaf: level 2 (sanity objects)',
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
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})

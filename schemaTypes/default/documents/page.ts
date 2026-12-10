import {DocumentIcon} from '@sanity/icons'
import {defineField} from 'sanity'

import { GROUPS } from '../../../constants'

export const pageType = defineField({
  name: 'page_internationalized_array',
  title: 'Page (sanity fields: array)',
  type: 'document',
  icon: DocumentIcon,
  groups: GROUPS,
  fields: [
    defineField({
      name: 'title',
      group: 'editorial',
      type: 'internationalizedArrayString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'product',
      group: 'editorial',
      type: 'product',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'productVariant_array',
      group: 'editorial',
      type: 'array',
      of: [{type: 'productVariant'},],
    }),
    defineField({
      name: 'slug',
      group: 'editorial',
      type: 'internationalizedArraySlug',
      options: {source: 'title'},
    }),
    defineField({
      name: 'colorTheme',
      type: 'reference',
      to: [{type: 'colorTheme'}],
      group: 'theme',
    }),
    defineField({
      name: 'showHero',
      type: 'boolean',
      description: 'If disabled, page title will be displayed instead',
      initialValue: false,
      group: 'editorial',
    }),
    defineField({
      name: 'hero',
      type: 'internationalizedArrayHero',
      hidden: ({document}) => !document?.showHero,
      group: 'editorial',
    }),
    defineField({
      name: 'body',
      type: 'internationalizedArrayPortableText',
      group: 'editorial',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {
      seoImage: 'seo.image',
      title: 'title',
    },
    prepare({seoImage, title}) {
      return {
        media: seoImage ?? DocumentIcon,
        title: title[0].value,
      }
    },
  },
})

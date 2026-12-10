import { defineField } from 'sanity'
import supportedLanguages from './supportedLanguages'
import { validateSlug } from '../../../../../../utils/validateSlug'

export const localeSlug = defineField({
  name: 'localeSlug',
  type: 'object',
  fieldsets: [
    {
      title: 'Translations',
      name: 'translations',
      options: { collapsible: true, collapsed: true }
    }
  ],
  fields: supportedLanguages.map(lang => ({
    title: lang.title,
    name: lang.id,
    validation: validateSlug,
    type: 'slug',
    fieldset: lang.isDefault ? null : 'translations'
  })) as Array<any>
})

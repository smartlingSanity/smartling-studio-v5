import {defineConfig} from 'sanity'
import {DefaultDocumentNodeResolver, structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {colorInput} from '@sanity/color-input'
import {imageHotspotArrayPlugin} from 'sanity-plugin-hotspot-array'
import {media, mediaAssetSource} from 'sanity-plugin-media'
import {internationalizedArray} from 'sanity-plugin-internationalized-array'
import { documentInternationalization } from '@sanity/document-internationalization'
import {codeInput} from '@sanity/code-input'
import { smartlingPlugin } from 'sanity-plugin-smartling'
import {TranslationsTab, defaultDocumentLevelConfig} from 'sanity-plugin-studio-smartling'
import {schemaTypes} from './schemaTypes/default'
import {structure} from './structure'
import {customDocumentActions} from './plugins/customDocumentActions'
import Navbar from './components/studio/Navbar'
import * as elastic from './schemaTypes/elastic'
import * as custom from './schemaTypes/custom'

const supportedLanguages = [
  {id: 'en', title: 'English'},
  {id: 'fr', title: 'French'},
  {id: 'de', title: 'German'},
];

export const smartlingDefaultDocumentNode: DefaultDocumentNodeResolver = (S, {schemaType}) => {
  if (['root_page', 'leaf_level_1_page', 'leaf_level_2_page', 'demo_page'].includes(schemaType)) {
    return S.document().views([
      S.view.form(),
      S.view.component(TranslationsTab).title('Smartling').options(defaultDocumentLevelConfig)
    ])
  }
  return S.document()
}

export default defineConfig({
  name: 'default',
  title: 'smartling-studio-v5-e-commerce',
  projectId: 'gq25bnm3',
  dataset: 'studio-v5',
  plugins: [
    codeInput(),
    structureTool({
      structure,
      defaultDocumentNode: smartlingDefaultDocumentNode,
    }),
    colorInput(),
    imageHotspotArrayPlugin(),
    customDocumentActions(),
    media(),
    visionTool(),
    smartlingPlugin({
      languages: supportedLanguages,
      defaultLanguage: 'en',
    }),
    internationalizedArray({
      languages: supportedLanguages,
      defaultLanguages: ['en'],
      fieldTypes: [
        'string',
        'portableText',
        'slug',
        'hero',
        // Elastic.
        'content',
        'contentSimple',
        'seo',
        'text',
        'pageInfo',
        'overviewCard',
      ],
    }),
    documentInternationalization({
      supportedLanguages,
      schemaTypes: ['root_page', 'leaf_level_1_page', 'leaf_level_2_page', 'demo_page'],
      bulkPublish: true,
    })
  ],
  schema: {
    types: [...schemaTypes, ...elastic.schemaTypes, ...custom.schemaTypes]
  },
  form: {
    file: {
      assetSources: (previousAssetSources) => {
        return previousAssetSources.filter((assetSource) => assetSource !== mediaAssetSource)
      },
    },
    image: {
      assetSources: (previousAssetSources) => {
        return previousAssetSources.filter((assetSource) => assetSource === mediaAssetSource)
      },
    },
  },
  studio: {
    components: {
      navbar: Navbar,
    },
  },
})

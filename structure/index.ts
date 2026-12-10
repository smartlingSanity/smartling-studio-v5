import {ListItemBuilder, StructureResolver} from 'sanity/structure';
import { DocumentsIcon } from '@sanity/icons';
import * as elastic from '../schemaTypes/elastic';
import homeStructure from './homeStructure';
import collectionStructure from './collectionStructure';
import productStructure from './productStructure';
import colorThemeStructure from './colorThemeStructure';
import settingsStructure from './settingStructure';

/**
 * Structure overrides
 *
 * Sanity Studio automatically lists document types out of the box.
 * With this custom structure we achieve things like showing the `home`
 * and `settings` document types as singletons, and grouping product details
 * and variants for easy editorial access.
 *
 * You can customize this even further as your schema types progress.
 * To learn more about structure builder, visit our docs:
 * https://www.sanity.io/docs/overview-structure-builder
 */

// If you add document types to structure manually, you can add them to this function to prevent duplicates in the root pane
const hiddenDocTypes = (listItem: ListItemBuilder) => {
  const id = listItem.getId()

  if (!id) {
    return false
  }

  return ![
    'BlogPageTranslations',
    'collection',
    'colorTheme',
    'home',
    'media.tag',
    'page_internationalized_array',
    'page_internationalized_object',
    'product',
    'productVariant',
    'settings',
  ].includes(id)
}

export const structure: StructureResolver = (S, context) => {
  return S.list()
    .title('Content')
    .items([
      S.listItem().title('Page (smartling fields: object)').icon(DocumentsIcon).schemaType('page_internationalized_object').child(S.documentTypeList('page_internationalized_object')),
      S.divider(),
      S.listItem().title('Page (sanity fields: array)').icon(DocumentsIcon).schemaType('page_internationalized_array').child(S.documentTypeList('page_internationalized_array')),
      S.divider(),
      S.listItem().title('Blog Page Translations').icon(DocumentsIcon).schemaType('BlogPageTranslations').child(S.documentTypeList('BlogPageTranslations')),
      S.divider(),
      S.listItem().title('Root (sanity fields: array)').icon(DocumentsIcon).schemaType('root_sanity_fields_array').child(S.documentTypeList('root_sanity_fields_array')),
      S.listItem().title('Leaf level 1 (sanity fields: array)').icon(DocumentsIcon).schemaType('leaf_level_1_sanity_fields_array').child(S.documentTypeList('leaf_level_1_sanity_fields_array')),
      S.listItem().title('Leaf level 2 (sanity fields: array)').icon(DocumentsIcon).schemaType('leaf_level_2_sanity_fields_array').child(S.documentTypeList('leaf_level_2_sanity_fields_array')),
      S.divider(),
      S.listItem().title('Root (sanity objects)').icon(DocumentsIcon).schemaType('root_page').child(S.documentTypeList('root_page')),
      S.listItem().title('Leaf level 1 (sanity objects)').icon(DocumentsIcon).schemaType('leaf_level_1_page').child(S.documentTypeList('leaf_level_1_page')),
      S.listItem().title('Leaf level 2 (sanity objects)').icon(DocumentsIcon).schemaType('leaf_level_2_page').child(S.documentTypeList('leaf_level_2_page')),
      S.listItem().title('Demo (sanity objects)').icon(DocumentsIcon).schemaType('demo_page').child(S.documentTypeList('demo_page')),
      S.divider(),
      //  homeStructure(S, context),
      //  collectionStructure(S, context),
      //  productStructure(S, context),
      //  colorThemeStructure(S, context),
      //  settingsStructure(S, context),
      // S.divider(),
      // ...S.documentTypeListItems().filter(hiddenDocTypes),
      ...elastic.schemaTypes
        .filter(schemaType => schemaType.type === "document")
        .map(schemaType => S.listItem().title(`Elastic: ${schemaType.title || ""}`).icon(DocumentsIcon).schemaType(schemaType.name).child(S.documentTypeList(schemaType.name))),
    ])
}

import {pageType} from './documents/field-localization/smartling/page';
import {localeString} from './documents/field-localization/smartling/locale/string';
import {localeBlockContent} from './documents/field-localization/smartling/locale/blockContent';
import {quote} from './objects/quote';
import {blockContent} from './objects/blockContent';
import {localeSlug} from './documents/field-localization/smartling/locale/slug';
import { rootType } from './documents/object-localization/sanity/root';
import { demoType } from './documents/object-localization/sanity/demo';
import { leafLevelOneType } from './documents/object-localization/sanity/leaf_level_1';
import { leafLevelTwoType } from './documents/object-localization/sanity/leaf_level_2';
import { writerType } from './documents/object-localization/sanity/writer';
import { rootSanityFieldsArrayType } from './documents/field-localization/sanity/array/root_sanity_fields_array';
import { leafLevelOneSanityFieldsArrayType } from './documents/field-localization/sanity/array/leaf_level_1_sanity_fields_array';
import { leafLevelTwoSanityFieldsArrayType } from './documents/field-localization/sanity/array/leaf_level_2_sanity_fields_array';

const documents = [pageType, rootType, leafLevelOneType, leafLevelTwoType, writerType, rootSanityFieldsArrayType, leafLevelOneSanityFieldsArrayType, leafLevelTwoSanityFieldsArrayType, demoType];
const objects = [localeString, localeBlockContent, localeSlug, blockContent, quote];

export const schemaTypes = [...documents, ...objects];

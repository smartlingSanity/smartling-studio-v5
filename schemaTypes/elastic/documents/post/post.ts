// import { formatArticleDate } from '@/utils/post';
import { BsImage, BsPencilSquare } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';
// import { NotebookInput } from '@/components/Sanity';

interface LocalizedField {
  _key: string;
  language: string;
  _type: string;
  value: string;
}

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  icon: BsPencilSquare,
  groups: [
    {
      name: 'meta',
      title: 'Metadata',
    },
    {
      name: 'content',
      title: 'Content',
    },
    {
      name: 'categoriesTags',
      title: 'Categories & Tags',
    },
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'internationalizedArrayString',
      group: 'meta',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Generate from the post title or create your own',
      group: 'meta',
      options: {
        source: (doc) => {
          const englishTitle = (doc.title as LocalizedField[])?.find(
            (lang) => lang.language === 'en',
          )?.value;
          return englishTitle || '';
        },
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'redirectedSlugs',
      title: 'Redirected Slugs',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Old slugs that should redirect to this post',
      group: 'meta',
      // All values in the array must be unique
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      group: 'meta',
      description:
        'The visual date displayed on the post, should remain the same regardless of updates',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'notebook',
      title: 'Notebook',
      type: 'url',
      group: 'meta',
      description:
        'If this post has an accompanying notebook, provide the link here',
      // components: {
      //   input: NotebookInput,
      // },
      validation: (Rule) =>
        Rule.uri({
          scheme: ['http', 'https'],
        }),
    }),
    defineField({
      name: 'abstract',
      title: 'Abstract',
      type: 'internationalizedArrayText',
      group: 'meta',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Authors',
      type: 'array',
      group: 'meta',
      of: [
        {
          type: 'reference',
          to: { type: 'author' },
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail',
      type: 'image',
      group: 'meta',
      icon: BsImage,
      fields: [
        {
          name: 'title',
          title: 'Alt Text',
          type: 'internationalizedArrayString',
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'array',
      group: 'categoriesTags',
      of: [
        {
          type: 'reference',
          to: { type: 'category' },
          options: {
            disableNew: true,
          },
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Tags',
      type: 'array',
      group: 'categoriesTags',
      of: [
        {
          type: 'reference',
          to: { type: 'tag' },
          options: {
            disableNew: true,
          },
        },
      ],
    }),
    defineField({
      name: 'content',
      title: 'Article Content',
      type: 'internationalizedArrayContent',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'relatedPosts',
      title: 'Related Posts',
      description:
        '*Optional* select 5 related posts or leave empty to have the top 5 posts from the categories show.',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'post' }],
          options: {
            disableNew: true,
          },
        },
      ],
      validation: (Rule) => Rule.max(5),
    }),
    defineField({
      name: 'categoryCTA',
      title: 'Category Call to Action',
      type: 'array',
      group: 'categoriesTags',
      description:
        'This CTA is shown at the end of a post, the first catgegory will determine what is shown. You can provide an override below if you would like a different CTA to be shown.',
      of: [
        {
          type: 'reference',
          to: { type: 'categoryCTA' },
        },
      ],
    }),
    defineField({
      name: 'SEO',
      title: 'SEO',
      type: 'internationalizedArraySeo',
      group: 'seo',
    }),
    defineField({
      name: 'postType',
      title: 'Post Type',
      type: 'string',
      options: {
        list: [{ title: 'Search Labs', value: 'searchLabs' }],
      },
      initialValue: 'searchLabs',
      hidden: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
      media: 'thumbnail',
    },
    prepare({ title, media, date }) {
      return {
        title: title?.find((item) => item.language === 'en')?.value || '',
        media,
        subtitle: date && `on ${date}`,
      };
    },
  },
});

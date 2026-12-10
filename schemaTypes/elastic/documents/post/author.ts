import { BsPerson } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';
// import { AuthorPostsInput } from '@/components/Sanity';

export default defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  icon: BsPerson,
  fields: [
    defineField({
      name: 'fullName',
      title: 'Full name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'fullName',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'profilePhoto',
      title: 'Profile Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'position',
      title: 'Position',
      type: 'internationalizedArrayString',
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'internationalizedArrayContentSimple',
    }),
    defineField({
      name: 'relatedAuthorPosts',
      type: 'array',
      title: 'Posts by this Author',
      of: [{ type: 'reference', to: [{ type: 'post' }] }],
      // components: {
      //   input: AuthorPostsInput,
      // },
    }),
  ],
  preview: {
    select: {
      title: 'fullName',
      subtitle: 'position',
      media: 'profilePhoto',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle?.find((item) => item.language === 'en')?.value || '',
        media,
      };
    },
  },
});

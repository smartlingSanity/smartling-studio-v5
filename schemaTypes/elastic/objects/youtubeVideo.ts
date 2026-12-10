import { defineField, defineType } from 'sanity';
import { BsYoutube } from 'react-icons/bs';

export default defineType({
  name: 'youtube',
  title: 'Youtube Video',
  type: 'object',
  icon: BsYoutube,
  fields: [
    defineField({
      name: 'videoId',
      title: 'Video ID',
      type: 'string',
      description: 'The ID of the YouTube video',
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay',
      type: 'boolean',
    }),
    defineField({
      name: 'loop',
      title: 'Loop',
      type: 'boolean',
    }),
    defineField({
      name: 'hideControls',
      title: 'Hide Controls',
      type: 'boolean',
    }),
    defineField({
      name: 'alt',
      title: 'Alt Text',
      type: 'string',
    }),
  ],
});

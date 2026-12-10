import { BsPlayCircleFill } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

// import { VideoPreview } from '@/components/Sanity';

export default defineType({
  name: 'video',
  title: 'Vidyard Video',
  type: 'object',
  icon: BsPlayCircleFill,
  fields: [
    defineField({
      name: 'uuid',
      type: 'string',
      title: 'Vidyard UUID',
      description:
        'This is required to embed the video. You can find it in the video URL.',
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
  preview: {
    select: {
      uuid: 'uuid',
      dataChapter: 'dataChapter',
      loop: 'loop',
      hideControls: 'hideControls',
      muted: 'muted',
      alt: 'alt',
    },
  },
  // components: {
  //   preview: VideoPreview,
  // },
});

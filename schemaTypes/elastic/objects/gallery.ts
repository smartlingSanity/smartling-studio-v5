import { defineField, defineType } from 'sanity';
import { BsGrid } from 'react-icons/bs';
// import { ImagePreview } from '@/components/Sanity';

export default defineType({
  name: 'gallery',
  title: 'Gallery',
  type: 'object',
  icon: BsGrid,
  fields: [
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'imgElement' }],
      options: {
        layout: 'grid',
      },
    }),
  ],
  preview: {
    select: {
      images: 'images',
    },
    prepare(selection) {
      const { images } = selection;
      return {
        title: 'Gallery',
        subtitle: `${images?.length || 0} image${images?.length === 1 ? '' : 's'}`,
      };
    },
  },
  // components: {
  //   //@ts-expect-error expect type error. TODO: Revisit when Image_2 import resolves.
  //   preview: ImagePreview,
  // },
});

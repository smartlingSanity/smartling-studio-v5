import { BsImage } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';
// import { ImagePreview } from '@/components/Sanity';

export default defineType({
  name: 'imgElement',
  title: 'Image',
  type: 'object',
  icon: BsImage,
  fields: [
    defineField({
      name: 'image',
      type: 'image',
      title: 'Image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'alt',
      type: 'string',
      title: 'Alt Text',
    }),
    defineField({
      name: 'caption',
      title: 'Image Caption',
      type: 'contentSimple',
      description: 'This text will appear underneath the image',
    }),
  ],
  // components: {
  //   //@ts-expect-error expect type error. TODO: Revisit when Image_2 import resolves.
  //   preview: ImagePreview,
  // },
});

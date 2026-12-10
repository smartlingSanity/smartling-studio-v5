import { BsInfoCircle } from 'react-icons/bs';
import { TbMath } from 'react-icons/tb';
import { LuHighlighter } from 'react-icons/lu';
import { defineArrayMember, defineField, defineType } from 'sanity';
// import { InlineMathPreview } from '@/components/ContentFormatter/Math/Math';
// import { HighlightPreview } from '@/components';

export default defineType({
  name: 'content',
  title: 'Content',
  type: 'array',
  of: [
    defineArrayMember({
      title: 'Block',
      type: 'block',
      styles: [
        { title: 'Body', value: 'normal' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullet', value: 'bullet' },
        { title: 'Number', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Underline', value: 'underline' },
          {
            title: 'Highlight',
            value: 'highlight',
            icon: LuHighlighter,
            // component: HighlightPreview,
          },
          { title: 'Code', value: 'code' },
          {
            title: 'Inline Math',
            value: 'inlineMath',
            icon: TbMath,
            // component: InlineMathPreview,
          },
        ],
      },
    }),
    defineField({
      name: 'code',
      title: 'Code Block',
      type: 'code',
    }),
    defineField({
      name: 'table',
      title: 'Table',
      type: 'table',
    }),
    defineField({
      name: 'imgElement',
      type: 'imgElement',
    }),
    defineField({
      name: 'gallery',
      title: 'Image Gallery',
      description: 'Display a selection of images in a grid',
      type: 'gallery',
    }),
    defineField({
      name: 'video',
      type: 'video',
    }),
    defineField({
      name: 'youtube',
      type: 'youtube',
    }),
    defineField({
      name: 'infoPanel',
      type: 'infoPanel',
      title: 'Info Panel',
      icon: BsInfoCircle,
    }),
    defineField({
      name: 'math',
      title: 'Math',
      type: 'object',
      icon: TbMath,
      fields: [
        {
          name: 'equation',
          title: 'Equation',
          type: 'text',
        },
      ],
    }),
    defineField({
      name: 'iframe',
      type: 'iframe',
    }),
  ],
});

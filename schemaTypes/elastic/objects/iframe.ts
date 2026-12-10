import { defineField, defineType } from 'sanity';
import { BsWindowFullscreen } from 'react-icons/bs';

export default defineType({
  name: 'iframe',
  title: 'Iframe Embed',
  type: 'object',
  icon: BsWindowFullscreen,
  fields: [
    defineField({
      name: 'code',
      title: 'Code',
      type: 'text',
      description: 'Paste an iframe embed code here.',
      validation: (Rule) =>
        Rule.regex(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi).error(
          'Please enter a valid iframe embed code. e.g., <iframe src="https://example.com"></iframe>',
        ),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'contentSimple',
    }),
  ],
});

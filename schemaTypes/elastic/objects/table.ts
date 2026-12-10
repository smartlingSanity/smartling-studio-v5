import { defineArrayMember, defineType } from 'sanity';
// import { HTMLTableInput, TablePreview } from '@/components/Sanity';

export default defineType({
  name: 'table',
  title: 'Table',
  type: 'object',
  fields: [
    {
      name: 'rows',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'tableRow',
          fields: [
            {
              name: 'cells',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'string',
                }),
              ],
            },
          ],
        }),
      ],
    },
  ],
  // components: {
  //   input: HTMLTableInput,
  //   preview: TablePreview,
  // },
  preview: {
    select: {
      rows: 'rows',
    },
  },
});

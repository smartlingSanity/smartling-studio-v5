import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'infoPanel',
  title: 'Info Panel',
  type: 'object',
  fields: [
    defineField({
      name: 'panelType',
      title: 'Panel Type',
      type: 'string',
      options: {
        list: [
          { title: 'Info', value: 'info' },
          { title: 'Warning', value: 'warning' },
          { title: 'Tip', value: 'tip' },
        ],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'panelContent',
      title: 'Panel content',
      type: 'contentSimple',
    }),
  ],
  preview: {
    select: {
      title: 'panelType',
      subtitle: 'panelContent',
    },
  },
});

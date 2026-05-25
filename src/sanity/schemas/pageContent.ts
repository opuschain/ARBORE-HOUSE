import { defineField, defineType } from 'sanity';

export const pageContentType = defineType({
  name: 'pageContent',
  title: 'Page content',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Internal title',
      type: 'string',
      initialValue: 'Site content',
      readOnly: true,
    }),
    defineField({
      name: 'homeBrandStatement',
      title: 'Homepage brand statement',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'studioBody',
      title: 'Studio page text',
      type: 'array',
      of: [{ type: 'block', styles: [{ title: 'Normal', value: 'normal' }], lists: [] }],
    }),
    defineField({
      name: 'studioImages',
      title: 'Studio images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
        },
      ],
    }),
    defineField({
      name: 'commissionBody',
      title: 'Commission page text',
      type: 'array',
      of: [{ type: 'block', styles: [{ title: 'Normal', value: 'normal' }], lists: [] }],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Site content' }),
  },
});

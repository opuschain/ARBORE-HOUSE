import { defineField, defineType } from 'sanity';

export const pieceType = defineType({
  name: 'piece',
  title: 'Piece',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Sculptural Root Table', value: 'sculpture' },
          { title: 'Live Edge Slab Table', value: 'slab' },
        ],
        layout: 'radio',
      },
      initialValue: 'sculpture',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Available', value: 'available' },
          { title: 'Sold', value: 'sold' },
          { title: 'Private Commission', value: 'commission' },
        ],
        layout: 'radio',
      },
      initialValue: 'available',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (AUD)',
      type: 'number',
      description: 'Whole dollars, no cents. Required while Available.',
      validation: (rule) =>
        rule.custom((price, context) => {
          const status = (context.document as { status?: string })?.status;
          if (status === 'available' && (price === undefined || price === null)) {
            return 'A price is required for an available piece.';
          }
          return true;
        }),
    }),
    defineField({
      name: 'paymentModel',
      title: 'Payment model',
      type: 'string',
      options: {
        list: [
          { title: 'Full payment', value: 'full' },
          { title: '30% deposit to secure', value: 'deposit' },
        ],
        layout: 'radio',
      },
      initialValue: 'full',
    }),
    defineField({
      name: 'depositPercentage',
      title: 'Deposit percentage',
      type: 'number',
      initialValue: 30,
      hidden: ({ document }) => document?.paymentModel !== 'deposit',
      validation: (rule) => rule.min(1).max(100),
    }),
    defineField({
      name: 'stripePriceId',
      title: 'Stripe Price ID (optional)',
      type: 'string',
      description:
        'If set, this Stripe price is used at checkout. Otherwise a price is created on the fly from the amount above.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block', styles: [{ title: 'Normal', value: 'normal' }], lists: [] }],
    }),
    defineField({ name: 'timberSpecies', title: 'Timber species', type: 'string' }),
    defineField({ name: 'dimensions', title: 'Dimensions', type: 'string' }),
    defineField({ name: 'materials', title: 'Materials', type: 'string' }),
    defineField({ name: 'baseDetails', title: 'Base details', type: 'string' }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              validation: (rule) => rule.required(),
            },
          ],
        },
      ],
      validation: (rule) => rule.min(1).error('At least one image is required.'),
    }),
    defineField({
      name: 'featured',
      title: 'Feature on homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'displayOrder',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'title', status: 'status', media: 'images.0' },
    prepare({ title, status, media }) {
      const label =
        status === 'available' ? 'Available' : status === 'sold' ? 'Sold' : 'Commission';
      return { title, subtitle: label, media };
    },
  },
});

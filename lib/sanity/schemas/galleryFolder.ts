import { defineField, defineType } from 'sanity';

export const galleryFolder = defineType({
  name: 'galleryFolder',
  title: 'Gallery Folder',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Folder Name',
      type: 'string',
      description: 'e.g. "September 2026 Deals"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      description: 'Only active folders will be displayed on the website',
      initialValue: true,
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              description: 'Brief description for accessibility',
            }),
            defineField({
              name: 'caption',
              title: 'Caption (Optional)',
              type: 'string',
              description: 'e.g. "2024 BMW M4 Competition"',
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.min(1).error('At least one image is required'),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Newest First',
      name: 'createdDesc',
      by: [{ field: '_createdAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      isActive: 'isActive',
      media: 'images.0',
    },
    prepare({ title, isActive, media }) {
      return {
        title: `${isActive ? '🟢' : '⚪'} ${title}`,
        subtitle: isActive ? 'Active — showing on site' : 'Inactive',
        media,
      };
    },
  },
});

export default {
  name: 'testimonial',
  title: 'Community Testimonial',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Participant Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'quote',
      title: 'Testimonial Quote',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'role',
      title: 'Workshop / Location / Note (Optional, e.g. "Participante en Núremberg")',
      type: 'string',
    },
    {
      name: 'avatar',
      title: 'Participant Photo / Avatar (Optional)',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'rating',
      title: 'Rating (1-5 stars)',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.min(1).max(5),
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'avatar',
    },
  },
};

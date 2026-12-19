export default {
  name: 'event',
  title: 'Workshop & Event',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Workshop Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'date',
      title: 'Event Date & Time',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'duration',
      title: 'Duration / Schedule (Optional, e.g. "2.5h" or "10:00 – 12:30")',
      description: 'Opcional. Ayuda a los asistentes a planificar su día.',
      type: 'string',
    },
    {
      name: 'price',
      title: 'Price / Contribution (Optional, e.g. "25€" or "Donation")',
      description: 'Opcional. Si se deja vacío, se confirma el precio directamente por WhatsApp.',
      type: 'string',
    },
    {
      name: 'location',
      title: 'Location (e.g. Stadtpark, Nuremberg)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'mapsUrl',
      title: 'Google Maps Link',
      type: 'url',
    },
    {
      name: 'capacity',
      title: 'Capacidad y Asistencia (Spots & Capacity)',
      description: 'Control manual de plazas. Cada vez que confirmes a alguien por WhatsApp, actualiza el número de Plazas Confirmadas aquí.',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: false,
      },
      fields: [
        {
          name: 'total',
          title: 'Plazas Totales (Total Capacity)',
          description: 'Capacidad máxima de plazas para este taller (ej: 12)',
          type: 'number',
          initialValue: 12,
          validation: (Rule) => Rule.required().min(1),
        },
        {
          name: 'booked',
          title: 'Plazas Confirmadas / Reservadas (Confirmed Bookings)',
          description: 'Auméntalo manualmente (0, 1, 2...) cuando confirmes personas por WhatsApp. Si es 0, aparecerán todas las plazas libres.',
          type: 'number',
          initialValue: 0,
          validation: (Rule) => Rule.required().min(0),
        },
      ],
    },
    {
      name: 'description',
      title: 'Full Description',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'includes',
      title: 'What is Included (Checklist)',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'image',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Watercolor', value: 'Watercolor' },
          { title: 'Mindfulness & Art', value: 'Mindfulness & Art' },
          { title: 'Community Special', value: 'Community Special' },
        ],
      },
      initialValue: 'Watercolor',
    },
    {
      name: 'isFeatured',
      title: 'Show on Homepage Featured Section?',
      type: 'boolean',
      initialValue: true,
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'date',
      media: 'image',
    },
  },
};

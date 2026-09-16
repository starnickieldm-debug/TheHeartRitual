export default {
  name: 'galleryItem',
  title: 'Galería de Fotos (Gallery Item)',
  type: 'document',
  fields: [
    {
      name: 'image',
      title: 'Fotografía / Artwork & Workshop Photograph',
      description: 'Sube la foto del taller, acuarelas, proceso o comunidad.',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required().error('La fotografía es obligatoria.'),
    },
    {
      name: 'category',
      title: 'Categoría / Subsección',
      description: 'Selecciona la sección de la galería donde se organizará esta fotografía.',
      type: 'string',
      options: {
        list: [
          { title: '🎨 Talleres (Workshops)', value: 'Workshops' },
          { title: '🖌️ Acuarelas (Watercolors)', value: 'Watercolors' },
          { title: '✨ Proceso Creativo (Process)', value: 'Process' },
          { title: '💗 Comunidad (Community)', value: 'Community' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
      initialValue: 'Workshops',
    },
    {
      name: 'caption',
      title: 'Título o Pie de Foto (Caption / Title)',
      description: 'Título breve que aparecerá al interactuar con la fotografía (opcional).',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Descripción breve (Short Description)',
      description: 'Breve historia o detalle de este momento creativo (opcional).',
      type: 'text',
      rows: 2,
    },
    {
      name: 'order',
      title: 'Orden de aparición (Display Order)',
      description: 'Define la prioridad en la que aparece la foto (1, 2, 3... donde los números menores aparecen primero).',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'aspectRatio',
      title: 'Relación de Aspecto (Opcional)',
      description: 'Por defecto se detecta automáticamente según las dimensiones de la foto.',
      type: 'string',
      options: {
        list: [
          { title: '⚡ Automático (Detectar según la foto original)', value: 'auto' },
          { title: '📱 Vertical / Retrato (3:4)', value: 'portrait' },
          { title: '📱 Muy Vertical / Historia (9:16)', value: 'tall' },
          { title: '🔲 Cuadrada (1:1)', value: 'square' },
          { title: '🖼️ Horizontal / Paisaje (4:3)', value: 'landscape' },
          { title: '🌄 Panorámica / Ancha (16:9)', value: 'wide' },
        ],
      },
      initialValue: 'auto',
    },
  ],
  preview: {
    select: {
      title: 'caption',
      subtitle: 'category',
      media: 'image',
    },
    prepare({ title, subtitle, media }) {
      const categoryMap = {
        Workshops: 'Talleres',
        Watercolors: 'Acuarelas',
        Process: 'Proceso Creativo',
        Community: 'Comunidad',
      };
      return {
        title: title || 'Fotografía de la galería',
        subtitle: categoryMap[subtitle] || subtitle || 'Sin categoría',
        media: media,
      };
    },
  },
  orderings: [
    {
      title: 'Orden asignado (Menor a Mayor)',
      name: 'orderAsc',
      by: [
        { field: 'order', direction: 'asc' },
        { field: '_createdAt', direction: 'desc' },
      ],
    },
  ],
};

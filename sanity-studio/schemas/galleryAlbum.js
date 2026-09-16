export default {
  name: 'galleryAlbum',
  title: '📸 Carga Múltiple de Fotos (Bulk Upload)',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Nombre del Lote o Álbum',
      description: 'Ej: Taller de Acuarelas en el Parque, Sesión Otoño 2026, etc.',
      type: 'string',
      validation: (Rule) => Rule.required().error('El nombre del lote es obligatorio.'),
    },
    {
      name: 'category',
      title: 'Categoría por Defecto',
      description: 'Categoría aplicada a las fotos que no tengan una específica asignada.',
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
      initialValue: 'Workshops',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'images',
      title: 'Fotografías del Lote (Arrastra varias fotos aquí)',
      description:
        '¡Puedes seleccionar o arrastrar 10, 20 o 50 fotos de golpe desde tu ordenador! Luego puedes arrastrarlas para reordenarlas o hacer clic en cada una para personalizar su título o categoría.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'caption',
              title: 'Título o Pie de Foto (Opcional)',
              description: 'Si lo dejas vacío, mostrará el nombre del lote.',
              type: 'string',
            },
            {
              name: 'category',
              title: 'Categoría Específica (Opcional)',
              description: 'Déjalo vacío para usar la categoría general del lote.',
              type: 'string',
              options: {
                list: [
                  { title: '🎨 Talleres (Workshops)', value: 'Workshops' },
                  { title: '🖌️ Acuarelas (Watercolors)', value: 'Watercolors' },
                  { title: '✨ Proceso Creativo (Process)', value: 'Process' },
                  { title: '💗 Comunidad (Community)', value: 'Community' },
                ],
              },
            },
            {
              name: 'description',
              title: 'Descripción breve (Opcional)',
              type: 'text',
              rows: 2,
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
              media: 'asset',
            },
            prepare({ title, subtitle, media }) {
              return {
                title: title || 'Fotografía',
                subtitle: subtitle || 'Categoría del lote',
                media: media,
              };
            },
          },
        },
      ],
      options: {
        layout: 'grid',
      },
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      images: 'images',
    },
    prepare({ title, category, images }) {
      const count = Array.isArray(images) ? images.length : 0;
      const media = count > 0 ? images[0] : undefined;
      return {
        title: title || 'Lote de fotos',
        subtitle: `${category} • ${count} ${count === 1 ? 'foto' : 'fotos'}`,
        media: media,
      };
    },
  },
};

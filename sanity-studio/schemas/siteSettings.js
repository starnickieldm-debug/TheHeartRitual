export default {
  name: 'siteSettings',
  title: 'Site Settings & Branding',
  type: 'document',
  fields: [
    {
      name: 'heroTitle',
      title: 'Hero Main Title',
      type: 'string',
      initialValue: 'The Heart Ritual',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'heroSubtitle',
      title: 'Hero Subtitle',
      type: 'string',
      initialValue: 'Where the Heart Meets Art',
    },
    {
      name: 'heroDescription',
      title: 'Hero Description',
      type: 'text',
      rows: 3,
      initialValue: 'Creative watercolor and mindfulness workshops to reconnect with yourself in Nuremberg, Germany. A space to slow down, nourish your soul and meet new people.',
    },
    {
      name: 'aboutText',
      title: 'About Zandee & The Story',
      type: 'text',
      rows: 6,
    },
    {
      name: 'whatsappNumber',
      title: 'WhatsApp Contact Number (International format e.g. 491758117303)',
      type: 'string',
      initialValue: '491758117303',
    },
    {
      name: 'whatsappGroupLink',
      title: 'WhatsApp Community Invite Link',
      type: 'url',
      initialValue: 'https://chat.whatsapp.com/Gxmfkwt48mhAHCXUQFu0mq?s=cl&p=a&mlu=4',
    },
    {
      name: 'instagramHandle',
      title: 'Instagram Handle or URL',
      type: 'string',
      initialValue: 'the.heartritual',
    },
    {
      name: 'contactEmail',
      title: 'Contact Email Address',
      type: 'string',
      initialValue: 'hello@theheartritual.de',
    },
    {
      name: 'substackUrl',
      title: 'Substack Newsletter URL',
      type: 'url',
      initialValue: 'https://substack.com/@theheartritual',
    },
    {
      name: 'spotifyPlaylistUrl',
      title: 'Spotify Playlist URL or Embed Link',
      type: 'url',
      initialValue: 'https://open.spotify.com/playlist/0DFICFE2hgMizCZ5JNzVdc?si=u25tphOOSf-AllOsooDuKw&utm_source=whatsapp&pi=S3pDWYXcQeivA',
    },
    {
      name: 'spotifyPodcastUrl',
      title: 'Spotify Podcast (The Heart Ritual) URL or Embed Link',
      type: 'url',
      description: 'Link to your Spotify Show or Episode (leave empty or set placeholder until published)',
      initialValue: '',
    },
    {
      name: 'locationAddress',
      title: 'Location / City',
      type: 'string',
      initialValue: 'Nuremberg, Bavaria — Germany',
    },
  ],
  preview: {
    select: {
      title: 'heroTitle',
      subtitle: 'locationAddress',
    },
  },
};

// GROQ Queries for The Heart Ritual Sanity CMS

export const EVENTS_QUERY = `*[_type == "event"] | order(date asc) {
  _id,
  title,
  "slug": slug.current,
  date,
  duration,
  location,
  mapsUrl,
  price,
  capacity,
  description,
  includes,
  image,
  category,
  isFeatured
}`;

export const FEATURED_EVENTS_QUERY = `*[_type == "event" && isFeatured == true] | order(date asc)[0...3] {
  _id,
  title,
  "slug": slug.current,
  date,
  duration,
  location,
  mapsUrl,
  price,
  capacity,
  description,
  includes,
  image,
  category,
  isFeatured
}`;

export const GALLERY_QUERY = `{
  "individual": *[_type == "galleryItem"] | order(order asc, _createdAt desc) {
    _id,
    image,
    "dimensions": image.asset->metadata.dimensions,
    category,
    caption,
    description,
    aspectRatio,
    order,
    _createdAt
  },
  "albums": *[_type == "galleryAlbum"] | order(_createdAt desc) {
    _id,
    title,
    category,
    _createdAt,
    "images": images[] {
      _key,
      "image": asset,
      "dimensions": asset->metadata.dimensions,
      category,
      caption,
      description,
      aspectRatio
    }
  }
}`;

export const TESTIMONIALS_QUERY = `*[_type == "testimonial"] | order(order asc, _createdAt desc) {
  _id,
  name,
  quote,
  role,
  avatar,
  rating
}`;

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0] {
  _id,
  heroTitle,
  heroSubtitle,
  heroDescription,
  aboutText,
  whatsappNumber,
  whatsappGroupLink,
  instagramHandle,
  contactEmail,
  substackUrl,
  spotifyPlaylistUrl,
  spotifyPodcastUrl,
  locationAddress
}`;

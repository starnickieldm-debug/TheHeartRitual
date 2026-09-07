# 🌸 The Heart Ritual — Web Application

A modern, soulful web application for **The Heart Ritual**: creative botanical watercolor and mindfulness workshops in **Nuremberg, Germany**. Built with **React**, **Tailwind CSS**, **Framer Motion**, and headless CMS powered by **Sanity.io**.

---

## ✨ Key Features

- **100% English Localization**: Warm, poetic, and inviting copywriting tailored to an international creative audience in Nuremberg.
- **Sanity.io Headless CMS Integration**: Easily manage workshops, gallery images, testimonials, and site settings without code (`@sanity/client`, `@sanity/image-url`).
- **Graceful Fallback & Loading States**: Includes skeleton loading states and curated fallback data so the app runs smoothly both with or without active Sanity API credentials.
- **Framer Motion Animations**:
  - Smooth page transitions with `AnimatePresence`.
  - Scroll-triggered fade-ins and slide-ups (`whileInView`).
  - Button hover scale (`1.05`) and card elevation (`translateY(-5px)`).
  - Floating organic shapes and artist portrait animation.
  - Terracotta scroll progress bar at the top of the viewport.
  - Pulsing WhatsApp floating button with tooltip.
- **Interactive Calendar & Booking**:
  - Monthly visual calendar with event markers and popovers.
  - Detailed workshop cards with capacity progress bars.
  - Booking modal with validation, loading spinner, and celebration confetti.
- **Interactive Gallery & Lightbox**:
  - Filter by category (*All*, *Workshops*, *Process*, *Community*, *Watercolors*).
  - Fullscreen lightbox with keyboard navigation (Esc, Arrow keys).
- **Learn & Mindful Breathing**:
  - Essential watercolor supplies guide.
  - 4 steps of the mindful painting ritual.
  - Animated interactive **Water Breathing** exercise with 4-second rhythm.

---

## 🎨 Brand Identity & Color System

| Color Name | Hex Code | Usage |
|---|---|---|
| **Beige / Cream** | `#F5F0E8` | Main warm organic background |
| **Terracotta** | `#D4A574` | Primary CTA buttons, accents, highlights |
| **Sage Green** | `#8B9D77` | Nature, mindfulness badges, WhatsApp community |
| **Dusty Pink** | `#E8B4B8` | Decorative details, soft badges |
| **Earth Brown** | `#6B4E3D` | Primary typography, contrast, rich footer |
| **Off-White** | `#FAF8F5` | Clean cards, inputs, modal backgrounds |

### Typography
- **Dancing Script**: Organic, handwritten headings (`font-dancing`).
- **Playfair Display**: Elegant editorial subheadings and quotes (`font-serif`).
- **Inter**: Modern, high-legibility sans-serif for UI, buttons, and inputs (`font-sans`).

---

## 📂 Project Architecture

```
TheHeartRitual/
├── .env.example                    # Environment variables template
├── SANITY_SETUP_GUIDE.md           # Step-by-step Sanity Studio setup guide
├── sanity-studio/                  # Complete Sanity Studio Schemas
│   ├── schemas/
│   │   ├── event.js                # Workshop schema
│   │   ├── galleryItem.js          # Gallery item schema
│   │   ├── testimonial.js          # Testimonial schema
│   │   ├── siteSettings.js         # Site settings schema
│   │   └── index.js
│   ├── sanity.config.js
│   └── sanity.cli.js
├── src/
│   ├── sanity/
│   │   ├── sanityClient.js         # Sanity client & urlFor helper
│   │   ├── queries.js              # GROQ queries
│   │   ├── useSanityData.js        # Custom React hooks (useEvents, useGallery, etc.)
│   │   └── fallbackData.js         # Curated English fallback dataset
│   ├── components/
│   │   ├── layout/                 # Navbar, Footer, ScrollProgress, FloatingWhatsApp
│   │   ├── common/                 # Button, Card, SectionHeading, Lightbox, LoadingSkeleton
│   │   ├── home/                   # Hero, FeaturedEvents, ConceptSection, MasonryGallery, CommunitySection, WhatsAppCommunity
│   │   ├── events/                 # EventCalendar, EventCard, RegistrationModal, PastEventsGrid
│   │   └── about/                  # AboutHero, PhilosophyCards, ContactSection
│   └── pages/
│       ├── HomePage.jsx
│       ├── EventsPage.jsx
│       ├── AboutPage.jsx
│       ├── GalleryPage.jsx
│       └── LearnPage.jsx
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open `http://localhost:3000` to view the application in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 🌿 Sanity CMS Integration

For instructions on connecting your own Sanity.io project, see [SANITY_SETUP_GUIDE.md](./SANITY_SETUP_GUIDE.md).

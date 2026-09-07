# 🌿 Sanity.io Studio Setup Guide — The Heart Ritual

This guide walks you through setting up and connecting **Sanity.io Headless CMS** to **The Heart Ritual** web application so you can manage workshops, gallery photos, testimonials, and site texts effortlessly without coding.

---

## ⚡ Option 1: Quick Setup using `npm create sanity@latest` (Recommended)

### Step 1: Initialize Sanity Studio
Open your terminal in a separate folder or inside your project root:

```bash
npm create sanity@latest
```

Follow the interactive prompts:
1. **Login or create an account** on [sanity.io](https://www.sanity.io).
2. **Create new project**: Name it `the-heart-ritual`.
3. **Use default dataset configuration**: Select `production`.
4. **Project output path**: You can choose `sanity-studio` (or a directory of your choice).
5. **Select project template**: Choose **Clean project with no predefined schemas**.
6. **Package manager**: Choose `npm`.

---

### Step 2: Copy the Pre-Built Schemas
We have already created the complete schema definitions inside the `sanity-studio/schemas/` folder of this repository:

- `event.js`: Workshops with dates, locations, pricing, capacity tracking, bullet inclusions, and cover images.
- `galleryItem.js`: Artwork & workshop photographs categorized by *Workshops*, *Process*, *Community*, and *Watercolors*.
- `testimonial.js`: Community reviews with ratings and participant quotes.
- `siteSettings.js`: WhatsApp numbers, Instagram handle, hero texts, and about biography.

Ensure your `sanity.config.js` imports these schemas from `./schemas` (already prepared in `sanity-studio/sanity.config.js`).

---

### Step 3: Run Sanity Studio locally
Navigate to your studio folder and run:

```bash
cd sanity-studio
npm run dev
```

Open `http://localhost:3333` in your browser. You can now publish your first workshops, upload pictures, and update texts!

---

### Step 4: Connect the React Frontend
1. Open your project root (`TheHeartRitual`).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Update `.env` with your Sanity credentials:
   ```env
   VITE_SANITY_PROJECT_ID=your_project_id_here
   VITE_SANITY_DATASET=production
   VITE_SANITY_API_VERSION=2024-01-01
   ```
4. **Add CORS Origins in Sanity**:
   - Go to [sanity.io/manage](https://www.sanity.io/manage) -> Your Project -> **API** -> **CORS Origins**.
   - Add `http://localhost:3000` (and your production domain e.g. `https://theheartritual.de`) with **Allow credentials** checked.

---

## 🛡️ Fallback Support & Offline Development

If `VITE_SANITY_PROJECT_ID` is not yet set up or while you are editing content, the frontend automatically falls back to our curated English dataset (`src/sanity/fallbackData.js`). The website will remain 100% functional, responsive, and visually appealing at all times!

---

## 📝 Document Fields Reference

### 1. Workshop & Event (`event`)
- **Workshop Title**: e.g., *"Park & Paint: Outdoor Botanical Watercolor"*
- **Slug**: Generates the URL slug e.g. `park-and-paint`
- **Date & Time**: Calendar datetime picker
- **Location**: e.g., *"Stadtpark, Nuremberg"*
- **Capacity**: Total spots (`total`) and booked spots (`booked`)
- **What is Included**: List of items (paper, brushes, tea, guidance)
- **Image**: Cover photograph with hotspot cropping
- **Featured**: Checkbox to highlight on the homepage

### 2. Gallery Item (`galleryItem`)
- **Image**: High-resolution photo with hotspot cropping
- **Category**: Dropdown to organize sub-sections (`Workshops`, `Process`, `Community`, `Watercolors`)
- **Caption / Title**: Photo title or short memory description
- **Short Description**: Optional longer description
- **Display Order**: Number to sort photos (e.g. `1`, `2`, `3`)
*Note: Any image published here is instantly shown on the live website under the corresponding tab without rebuilding or redeploying!*

### 3. Testimonials (`testimonial`)
- **Name**: e.g., *"Laura"*, *"Sofia M."*
- **Testimonial Quote**: What they shared about the experience
- **Workshop / Location / Note**: (Optional, e.g. *"Participante en Núremberg"*)
- **Participant Photo / Avatar**: (Optional: if empty, the site automatically generates an initials avatar badge)
- **Rating**: 1 to 5 stars

### 4. Site Settings & Branding (`siteSettings`)
- **Hero Title, Subtitle & Description**
- **About Biography & Story**
- **WhatsApp Contact Number & Community Invite Link**
- **Instagram Handle or URL**
- **Contact Email**
- **Substack Newsletter URL**: e.g. `https://substack.com/@theheartritual`
- **Spotify Playlist URL**: e.g. `https://open.spotify.com/playlist/...`
- **Spotify Podcast (The Heart Ritual) URL**: e.g. `https://open.spotify.com/show/...` (Leave empty or set link whenever your podcast is live)
- **Location / City**

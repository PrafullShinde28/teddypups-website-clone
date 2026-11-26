# 🐾 TeddyPups — Complete Website Clone

A responsive, interactive recreation of the TeddyPups website, developed using React 19, TypeScript and Vite. This project focuses on accurately reproducing the original website's visual design, content, animations, interactions and responsive experience.

**Developed by:** Prafull Prataprao Shinde

**Assignment:** Full Stack Developer – Technical Round

**Organization:** Blutec AI

---

## 🌐 Project Links

| Resource | Link |
|---|---|
| Live Demo | https://teddypups-website-clone-five.vercel.app/ |
| GitHub Repository | https://github.com/PrafullShinde28/teddypups-website-clone |
| Original Website | https://puppy.instabizweb.com/ |

---

## 📖 Project Overview

TeddyPups is a comprehensive frontend reconstruction of the original TeddyPups website, developed as part of the Full Stack Developer technical assignment at Blutec AI.

The project recreates the original website's pages, layouts, typography, colors, illustrations, images, animations and interactive elements while maintaining a responsive experience across desktop, tablet and mobile devices.

Special attention has been given to advanced puppy animations, interactive galleries, catalogue filtering, animated page elements and the custom paw-print cursor trail.

The implementation uses locally stored assets and an independent React architecture rather than depending on the original website's private backend.

## ✨ Key Features

### 1. Complete Website Recreation

- Seven main page experiences: Home, Available Puppies, Happy Families, How It Works, FAQ, Contact and Gone Home.
- 42 puppy profiles, including 15 available puppies and 27 gone-home profiles.
- 64 happy-family photographs.
- Original public-facing website text and visual content.
- Responsive layouts for desktop, tablet and mobile.
- Locally stored images, videos, posters, fonts and illustrations.

### 2. Interactive Puppy Catalogue

- Typed puppy catalogue and filtering system.
- Multiple catalogue filters.
- Clear filters functionality.
- Dynamic result counts.
- URL query-state synchronization.
- Individual puppy profile pages.
- Puppy-specific image and video galleries.

### 3. Photo and Video Galleries

- Interactive image galleries.
- Video gallery support.
- Thumbnail navigation.
- Fullscreen lightbox.
- Keyboard arrow navigation.
- Escape-key support.
- Swipe navigation.

### 4. Advanced Animations

- Rotating hero puppies.
- Animated puppy movement with natural walking gait.
- Smooth turning and spring-based movement.
- Curved movement transitions.
- Puppy hopping behind foreground objects.
- Natural blinking and basket settling.
- Reverse puppy movement when scrolling upward.
- Animated door showcase.
- Scroll-triggered reveal animations.
- Animated enquiry letter form.
- Chat progression animations.

### 5. Custom Puppy Cursor

- Custom desktop cursor with animated paw-print trail.
- Alternating paw-print patterns.
- 46px trail spacing.
- 600ms hold duration.
- 400ms fade-out duration.
- High-DPI canvas rendering.
- Reduced-motion support.

### 6. Animated Puppy Mascots

- Interactive mascot eye tracking.
- Natural blinking animations.
- Continuous tail wagging.
- Hover-based happy expressions.
- Increased tail movement during interaction.
- Visibility-based animation pausing.
- Route-change cleanup.
- Reduced-motion accessibility fallback.

### 7. Interactive Website Sections

- Local and imported process tabs.
- Responsive mobile navigation menu.
- FAQ search.
- Expandable FAQ answers.
- FAQ empty state.
- Scroll-responsive puppy profile ribbon.
- Animated Korea-to-Dubai flight path.
- Homepage flight animation.
- Animated scroll-controlled elements.

### 8. Contact and Enquiry Forms

- Native form validation.
- Phone number validation.
- Submission and error states.
- Animated letter-form interaction.
- Optional external API integration.
- Existing WhatsApp, phone, email, social and map destinations.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI development |
| TypeScript | Type-safe application development |
| Vite | Development server and production build |
| JavaScript | Animation controllers and application logic |
| CSS | Custom styling and responsive layouts |
| SVG | Illustrations and animated graphics |
| HTML5 Canvas | Animated paw-print cursor trail |
| Browser APIs | Mouse tracking, history and animation handling |
| npm | Dependency management |

The application uses a combination of React components, local SVG assets, CSS animations and custom animation controllers.

---

## 📂 Project Structure

```text
teddypups-website-clone/
│
├── public/
│   ├── media/
│   ├── brand/
│   └── _next/
│       └── static/
│           └── media/
│
├── deployment/
│   └── nginx.conf
│
├── src/
│   ├── main.tsx
│   ├── Template.tsx
│   ├── components.tsx
│   ├── animations.ts
│   ├── LivePagePuppies.ts
│   ├── ScrollPuppy.tsx
│   ├── PawTrail.tsx
│   ├── FlightMotion.ts
│   │
│   ├── motion/
│   │   └── reference-motion.js
│   │
│   ├── templates/
│   │
│   ├── data/
│   │
│   ├── reference.css
│   └── app.css
│
├── .env.example
├── package.json
├── package-lock.json
├── index.html
└── README.md
```

### Important Files

| File | Description |
|---|---|
| `main.tsx` | Client routing, browser history and page transitions |
| `Template.tsx` | Converts reference markup into React elements and inserts interactive components |
| `components.tsx` | Catalogue, galleries, FAQ and enquiry forms |
| `animations.ts` | Scroll observers, pinned door track and hero photo scheduling |
| `LivePagePuppies.ts` | Mascot blinking, eye tracking, tail wagging and hover interactions |
| `ScrollPuppy.tsx` | Homepage puppy animation mounting and route cleanup |
| `reference-motion.js` | Local puppy motion mathematics, gait, physics and scroll choreography |
| `PawTrail.tsx` | Mouse-based animated paw-print trail using canvas |
| `FlightMotion.ts` | Scroll-controlled Korea-to-Dubai flight animation |
| `templates/` | Page markup and inline SVG artwork |
| `data/` | Puppy records, family photos, FAQs and route metadata |
| `reference.css` | Original visual styling and responsive CSS |
| `app.css` | React interaction styling and accessibility adjustments |

---

## 🚀 Getting Started

### Prerequisites

Install one of the following:

- Node.js 22.12+
- Node.js 24 LTS

npm is included with Node.js.

### 1. Clone the Repository

```bash
git clone https://github.com/PrafullShinde28/teddypups-website-clone.git
```

### 2. Navigate to the Project

```bash
cd teddypups-website-clone
```

### 3. Install Dependencies

```bash
npm ci
```

The project includes an npm lockfile for reproducible dependency installation.

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

**Important:** Do not open `index.html` directly from the filesystem. Run the application through the Vite development server.

---

## 🏗️ Production Build

To generate the production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The generated production files will be available inside:

```text
dist/
```

The `dist/` directory can be deployed to a static hosting platform.

---

## ☁️ Deployment – Vercel

The project is deployed on Vercel.

**Deployment status:** Live at [https://teddypups-website-clone-five.vercel.app/](https://teddypups-website-clone-five.vercel.app/).

### Deployment Steps

1. Push the project to GitHub.
2. Open [Vercel](https://vercel.com/).
3. Import the GitHub repository.
4. Select Vite as the framework preset.
5. Configure the following build settings.

| Setting | Value |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm ci` |

6. Configure the required environment variables, if applicable.
7. Deploy the project.
8. Verify all pages and direct puppy-profile navigation.

Client-side routing is handled with an SPA fallback rewrite to `index.html` configured in `vercel.json`.

After successful deployment, update the Live Demo URL at the beginning of this README.

---

## 📩 Enquiry Forms – Demo Mode

The enquiry forms operate in demo mode by default because no submission API was supplied.

The current implementation:

- Validates form inputs.
- Performs phone number validation.
- Displays submission and error states.
- Plays the enquiry animation.
- Explicitly identifies the demo submission result.

**Important:** Demo mode does not send, store or email enquiries. It does not call the original website's private backend.

### Connecting Your Own API

To integrate an external enquiry API:

1. Copy `.env.example` to `.env.local`.
2. Configure your API endpoint.

```env
VITE_ENQUIRY_ENDPOINT=https://your-api.example.com/enquiries
```

3. Restart the development server or rebuild the production application.

### API Request Format

The application sends JSON using HTTP POST:

```json
{
  "name": "Customer name",
  "phone": "+919898124987",
  "email": "customer@example.com",
  "area": "Dubai Marina",
  "message": "Interested in a puppy",
  "puppyId": "optional selection from the contact form",
  "puppySlug": "optional profile slug",
  "website": ""
}
```

The API should return a successful 2xx HTTP response after accepting the enquiry.

A non-2xx response is treated as an error.

The backend should implement:

- Server-side validation.
- Enquiry storage or delivery.
- Rate limiting.
- Appropriate spam protection.

The `website` field is a honeypot field.

**Security note:** Vite environment variables prefixed with `VITE_` are exposed to the browser. Never store API secrets, passwords or private credentials in frontend environment variables.

---

## 🧪 Testing and Verification

The following implementation checks have been completed:

| Test | Result |
|---|---|
| TypeScript verification | Passed |
| Vite production build | Passed |
| Desktop homepage | Checked |
| Puppy catalogue filtering | Checked |
| Maltipoo filtering – 6 matches | Verified |
| Puppy profile gallery | Checked |
| Video lightbox | Checked |
| FAQ filtering | Checked |
| Enquiry demo submission | Checked |
| Process tabs | Checked |
| Mobile navigation | Checked |
| Responsive viewport – 390px | Checked |
| Local asset existence | All 218 referenced assets checked |

The checks above represent the recorded verification scope. They do not certify every browser, device or animation frame.

---

## 🎬 Animation Implementation Details

### Homepage Puppy Movement

The homepage puppy uses a local reference motion controller that recreates:

- Actual leg gait.
- Smooth directional changes.
- Spring-based movement.
- Curved transitions.
- Hopping behind foreground objects.
- Natural blinking.
- Basket settling.
- Reverse movement during upward scrolling.

The implementation uses local SVG mathematics, the application's React runtime and a local `requestAnimationFrame` clock.

### Korea-to-Dubai Flight Animation

The delivery-section airplane follows the original dotted SVG route.

- Scrolling down advances the airplane from Korea to Dubai.
- Scrolling upward reverses the animation.
- Position is sampled along the route.
- Rotation follows the path tangent.
- Fade-in follows the reference scroll mapping.
- Reduced-motion users receive a stationary airplane fallback.

### Puppy Profile Scroll Ribbon

The brown bookmark-style ribbon on puppy profile pages responds to scroll position.

- Uses the reference viewport offsets.
- Updates its fill while scrolling.
- Reverses when scrolling upward.
- Preserves sticky positioning, gradient and notched styling.

### Mascot Animations

Puppy mascots across the website include eye tracking, blinking and tail movement.

Animations pause when mascots are offscreen, and route changes clean up listeners.

---

## ⚙️ Editing and Customization

The project is organized into reusable React components, page templates, data files and dedicated animation controllers.

To customize the website:

- Update shared templates for branding and contact destinations.
- Update `WHATSAPP` in `components.tsx`.
- Update puppy-specific WhatsApp URLs in their respective profile templates.
- Modify puppy information in `src/data/`.
- Adjust visual styles in `reference.css` and `app.css`.
- Update animation behavior in the corresponding animation controllers.

The supplied puppy listings represent a snapshot of the reference website on **31 October 2026**.

No administration panel or live inventory backend is included.

---

## ⚠️ Known Limitations

- This is a frontend reconstruction, not the original private source project.
- No live puppy inventory management backend is included.
- Enquiry forms use demo mode unless an external API is configured.
- Exact frame-by-frame animation parity has not been certified.
- Animation timing can vary with viewport dimensions and scroll speed.
- Every possible browser and device combination has not been tested.
- Live email or CRM delivery requires independent API configuration.

---

## 🙌 Credits and Attribution

**Original Website & Design Reference:**

[TeddyPups – Original Website](https://puppy.instabizweb.com/)

This project was independently developed by **Prafull Prataprao Shinde** as part of the Blutec AI Full Stack Developer Technical Round Assignment.

The original website's design, branding, content, photographs, illustrations and associated intellectual property belong to their respective owners.

This implementation is intended for technical evaluation and demonstration purposes. It is not an official TeddyPups website and is not affiliated with or endorsed by the original website owners.

All rights to original third-party materials remain with their respective owners.

---

## 👨‍💻 Developer

**Prafull Prataprao Shinde**

Full Stack Developer | React | TypeScript | JavaScript

Developed as part of the Full Stack Developer Technical Round Assignment at Blutec AI.

---

## 📄 Disclaimer

This project is an independent website reconstruction created for recruitment evaluation and educational demonstration.

It does not claim ownership of the original website, brand identity, content or third-party assets.

The original website is credited above as the design and content reference.

---

**Built with React, TypeScript and Vite.**
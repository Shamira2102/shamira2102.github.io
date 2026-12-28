# Shamira Shaheen S — Award-Level Personal Portfolio

> **"Where pixels meet space."**  
> Complete, production-ready personal portfolio website for **Shamira Shaheen S**, a final-year Computer Science and Design (CSD) student at Sona College of Technology, Salem. Bridging screen UI/UX design in Figma, immersive AR/VR simulation in Unity & Unreal Engine, and data analytics in Python & PostgreSQL.

---

## 🌟 Key Features & Architectural Highlights

1. **Role Lens Switcher (Signature Feature)**:
   - Interactive role toggle (`All | SDE | UI/UX | AR/VR`) near the hero.
   - Dynamically adapts the hero positioning statement, re-sorts and prioritizes projects, activates the corresponding skill category, and points Resume downloads to role-specific PDFs with smooth animated transitions.
2. **Three.js 3D Spatial Hero Scene**:
   - Floating low-poly wireframe polyhedron with an emissive core and a responsive particle cloud reacting smoothly to mouse motion.
   - 14 orbiting skill chips across 3 concentric rings (8 on mobile) driven by `portfolioData.heroOrbit` and an automatic graceful CSS/SVG fallback if WebGL is unsupported.
3. **Interactive Skill Constellation View**:
   - Dual-mode skill inspection: Categorized Grid or interactive physics-based HTML5 Canvas Constellation with category filtering, drag support, and hover connection highlights.
   - Explicit skill tiers (**Core**, **Working**, **Familiar**) without any fabricated percentages.
4. **Featured Projects Carousel & Grid**:
   - Powered by Swiper.js with auto-play, drag gestures, touch support, and responsive grid toggle.
   - Detailed **Case Study Modal** (Problem, Role, Tools, Architecture Process, Result) and **Universal Video Demo Modal** with YouTube, Google Drive, and local MP4 support.
5. **Interactive Portfolio Assistant (Chatbot)**:
   - Glassmorphism assistant widget with automated greeting bubble.
   - Strict intent matching trained solely on verified facts from `js/data.js` (no hallucinated facts).
   - Conversational "Leave a Message" flow and smooth viewport navigation (e.g. "show me projects").
   - Commented serverless LLM proxy architecture template for future backend AI integration.
6. **Design System & Polish**:
   - Permanently dark Deep Space Aurora background (`#070812`) with drifting aurora blobs, star-network canvas, perspective hero grid, and a signature violet-to-electric-blue-to-cyan gradient.
   - Glassmorphism, custom cursor (dot + ring, disabled on touch), sticky glass navbar, scroll progress indicator, back-to-top button, magnetic buttons, tilt effects, and an Easter egg (typing `unity` triggers a particle confetti burst).
   - Accessible semantic HTML5, ARIA dialogs, and a print-friendly `@media print` stylesheet.

---

## 📁 Project Structure

```text
├── index.html                   # Semantic HTML5 markup, SEO meta, JSON-LD schema
├── README.md                    # Project documentation & deployment guide
├── css/
│   └── style.css                # Custom CSS design system, responsive breakpoints, print styles
├── js/
│   ├── data.js                  # Single source of truth: all text, skills, projects & facts
│   ├── main.js                  # Three.js hero, Swiper, constellation canvas, modals & UI logic
│   └── chatbot.js               # Portfolio assistant brain, quick chips & conversational form
└── assets/
    ├── images/                  # Portrait photo, SVG illustrations & project covers
    │   ├── favicon.svg          # SS monogram favicon
    │   ├── profile.png          # Professional portrait displayed in About section
    │   ├── shamira-avatar.svg   # Chatbot assistant avatar
    │   ├── lifesaver.svg        # LifeSaver VR CPR simulation cover
    │   ├── cultural-chronicles.svg # Cultural Chronicles Unreal VR cover
    │   ├── chemsafe.svg         # ChemSafe chemical disaster simulator cover
    │   ├── blend-brew.svg       # Blend & Brew cafe mobile UI cover
    │   ├── everloom.svg         # Everloom memory vault cover
    │   ├── astroinsight.svg     # AstroInsight NASA analytics platform cover
    │   └── fusion-vr-logo.svg   # Fusion VR company mark
    ├── videos/                  # Optional local demo video recordings (.mp4)
    │   └── README.md            # Video naming conventions & drop-in guide
    ├── resume.pdf               # Default downloadable resume PDF
    ├── resume-sde.pdf           # SDE-tailored resume PDF
    ├── resume-uiux.pdf          # UI/UX-tailored resume PDF
    └── resume-arvr.pdf          # AR/VR-tailored resume PDF
```

---

## 🚀 How to Run Locally

This portfolio has **zero build steps** and requires no Node.js or bundler to run.

### Option 1: Direct File Open
Simply double-click `index.html` or drag it into any modern web browser (Chrome, Edge, Firefox, Safari).

### Option 2: Local HTTP Server (Recommended for Smooth Scrolling & Video Previews)
Using Python (pre-installed on most systems):
```bash
# Python 3
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your browser.

Or using VS Code:
Right-click `index.html` and click **"Open with Live Server"**.

---

## 🎨 How to Customize Content

All content is decoupled from the UI code and lives inside `js/data.js`.

### 1. Replacing Profile Photo, Project Covers & Links
- **Profile photo**: Save your portrait to `assets/images/profile.png` (configured via `about.photo` in `js/data.js`). If missing, a fallback `"SS"` glass card is shown automatically.
- **Project covers**: Export project screenshots (16:9 ratio recommended) to `assets/images/` and update `cover` in `js/data.js`.
- **GitHub, Demo Video & Figma links**: In `js/data.js`, paste URLs into `github`, `demoVideo` (YouTube, Google Drive `/view`, or local `.mp4`), and `figma` for each project. Optional `visibleActions` controls which buttons appear per card. Empty links automatically disable cleanly with a tooltip.

### 2. Customizing Orbit Chips, About Copy & Certifications
In `js/data.js`:
- `heroOrbit`: Add, remove, or edit the 14 orbiting chips and flag up to 8 with `mobile: true`.
- `about`: Edit `eyebrow`, `headlineFirst`, `headlineSecond`, `paragraphs`, `howIThink`, and `quickFacts`.
- `certifications[n].credentialUrl`: Update verification links for Infosys, NASSCOM, Unity Technologies, and NPTEL.
- `roleLenses[role].resumePath`: Points to the individual role-specific resumes (`resume-sde.pdf`, `resume-uiux.pdf`, `resume-arvr.pdf`).

### 3. Activating Testimonials
By default, the `testimonials` array in `js/data.js` is empty, which completely hides the section from the DOM to adhere strictly to verified facts. When recommendations are received, simply add them:
```javascript
testimonials: [
  {
    quote: "Shamira bridged our Figma wireframes into Unity VR interactions with exceptional speed and technical precision.",
    author: "Internship Mentor",
    role: "Senior XR Engineer",
    organization: "Fusion VR"
  }
]
```

---

## 📬 Connecting the Contact Form

The contact form is configured to work with **Formspree** (free, no backend code required).

1. Go to [https://formspree.io](https://formspree.io) and register for a free account.
2. Click **"+ New Form"** and name it (e.g. "Portfolio Inquiries").
3. Copy your unique Form ID (e.g. `xyzyqwop`).
4. In `index.html`, find the `<form id="contactForm">` tag and update the `action` attribute:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" ...>
   ```
5. Any submissions sent via the web form (or the assistant's "Leave a Message" flow) will now arrive directly in your email inbox!

---

## 🌐 Free Deployment Options

### 1. GitHub Pages (Fastest)
1. Initialize a git repository and push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial release of portfolio website"
   git branch -M main
   git remote add origin https://github.com/Shamira2102/portfolio.git
   git push -u origin main
   ```
2. On GitHub, navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Branch**, select `main` and `/ (root)`.
4. Click **Save**. Your site will be live at `https://shamira2102.github.io/portfolio/` within minutes!

### 2. Vercel
1. Install Vercel CLI (`npm i -g vercel`) or go to [vercel.com](https://vercel.com).
2. Import your GitHub repository and click **Deploy**. No build commands are needed.

### 3. Netlify
1. Go to [netlify.com](https://netlify.com).
2. Drag and drop the `New Portfolio` directory directly into the Netlify Drop box, or connect your GitHub repository for continuous deployment.

---

## 📋 Owner Checklist of Placeholders (TODO Items)

Every item requiring personal asset updates is clearly marked in `js/data.js`:

- [x] **Profile Photo**: Connected `assets/images/profile.png` in `js/data.js`.
- [x] **Project & Internship Links**: Connected verified GitHub, Google Drive Demo, and Figma Prototype URLs for *LifeSaver*, *Cultural Chronicles*, *Blend & Brew*, *Everloom*, *AstroInsight*, and the *Fusion VR* internship, plus verified certification links.
- [ ] **Role-Specific Resumes**: Replace `assets/resume.pdf`, `assets/resume-sde.pdf`, `assets/resume-uiux.pdf`, and `assets/resume-arvr.pdf` with the corresponding tailored PDFs.
- [ ] **Formspree ID**: Create a free endpoint at Formspree.io and paste your Form ID into `index.html`.

---

## 📄 License & Credits
Designed and engineered for **Shamira Shaheen S**.  
Built with HTML5, CSS3, ES6+ JavaScript, Three.js, GSAP, Swiper.js, Lenis, and Lucide Icons.

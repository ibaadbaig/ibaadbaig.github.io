# IBAAD BAIG | Graphic Designer Portfolio

A premium, Swiss-editorial personal portfolio website for **Ibaad Baig**, Graphic Designer
& Creative Professional from Attock, Pakistan.

Built with plain **HTML, CSS and JavaScript**, no build tools, no dependencies.
It publishes directly on **GitHub Pages**.

Brand: red `#C90500` · black `#000000` · white `#FFFFFF`

## Publish on GitHub Pages (free)

1. Create a new repository on GitHub, e.g. `ibaad-baig-portfolio`
   (or name it `yourusername.github.io` for a root-domain site).
2. Upload **all files in this folder** to the repository root
   (`index.html` must sit at the top level, not inside a subfolder).
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then **Save**.
6. Wait a minute, refresh the Pages settings screen, and your live URL will appear:
   `https://yourusername.github.io/ibaad-baig-portfolio/`

Every future edit you commit to `main` updates the live site automatically.

**After publishing:** in each page file (the six main pages and every file
in `projects/`), change the `og:image` and `twitter:image` paths to your
full live URL, e.g.
`https://yourusername.github.io/ibaad-baig-portfolio/assets/images/og-image.png`
- that is what makes the branded share card appear when you send the link on
WhatsApp or Facebook.

## Make it yours

### 1. Contact details (already added)
Your email (ibaadbaig777@gmail.com) and WhatsApp (+92 326 5491606) are already
wired into the contact section and footer. The contact form sends each
enquiry automatically to ibaadbaig777@gmail.com through FormSubmit, a free
form to email service, with the visitor name, email, project type and
message. One time step: FormSubmit sends an activation email to your inbox,
click "Activate Form" in it once and every message after that arrives
automatically. To change the email later, edit `SITE_CONFIG` at the top of
`assets/js/main.js`, the form action in `contact.html` and the matching
links in the page files, then activate the new address the same way.

### 2. Your portfolio work (already added)
Your 14 Behance projects are already on the site. Each one has its own page
in `projects/` with all of its images in a compact 3 column gallery (2 columns
on mobile), full uncropped images, click to view full size with prev / next
arrows, and videos at the end of the project where a project has them.
Project covers live in `assets/images/work/` and gallery images in
`assets/images/projects/`, one folder per project.
To remove a project, delete its card from `work.html`, its page in
`projects/` and its image folders. To add one, copy an existing project page
and card and swap in the new title, category and images.

### 3. Edit text
Each nav tab is its own page, edit the matching file:
`index.html` (Home), `about.html`, `work.html`, `services.html`,
`experience.html` (includes Tools & Expertise) and `contact.html`.
Project titles live in `work.html` (and the three featured projects on
`index.html`); each project's gallery lives on its page in `projects/`.

### 4. Colours & fonts
Brand colours and fonts are CSS variables at the top of `assets/css/style.css`.
Fonts are Inter + Instrument Serif from Google Fonts, with system fallbacks.

## Features

- Fully responsive (desktop, tablet, mobile) with a mobile menu
- Portfolio category filters, in-site project pages, lightbox with prev / next arrows, keyboard and swipe
- Services accordion
- Scroll-reveal animations, reading progress bar, active nav highlighting
- Working contact form (sends automatically to your email via FormSubmit)
- Accessible: skip link, focus states, ARIA labels, reduced-motion support
- SEO + Open Graph meta, custom favicon, branded 404 page

## Structure

```
├── index.html          (Home)
├── about.html
├── work.html
├── services.html
├── experience.html
├── contact.html
├── 404.html
├── README.md
├── .nojekyll
├── projects/           (one page per portfolio project, 14 projects)
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── images/
        ├── favicon.svg
        ├── og-image.png     (WhatsApp/Facebook share card)
        ├── ibaad-baig.webp  (hero portrait)
        ├── work/            (project covers)
        └── projects/        (gallery images, one folder per project)
```

---

© Ibaad Baig | Graphic Designer & Creative Professional, Attock, Pakistan.
Behance: https://www.behance.net/ibaadbaig_gd · Instagram: https://www.instagram.com/ibaadbaig_gd/

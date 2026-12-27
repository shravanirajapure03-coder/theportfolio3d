# CLAUDE CODE MASTER BRIEF — AKSHAY BHOR PORTFOLIO

You are a senior creative frontend engineer and product designer. Build a complete, polished, production-quality personal portfolio website for **Akshay Sunil Bhor**, a first-year B.Tech student focused on Computer Science & Artificial Intelligence, AI/ML, Python, computer vision, IoT, and full-stack development.

Do not just describe the solution. Inspect the existing repository, create the application, implement every section and interaction, run the available checks, and fix errors. If the repository is empty, scaffold it.

## 1. Creative direction

Use the uploaded reference video as visual direction, not as a template to copy:
- A cinematic, dark editorial hero with a dramatic portrait treatment.
- Oversized, confident typography and a restrained navigation bar.
- Deep near-black / charcoal surfaces, subtle gradients, soft grain, and a warm electric-orange accent.
- A clear visual rhythm: cinematic hero → selected work → capabilities → about/education → credentials → contact.
- A premium, modern developer / AI builder feel. It must still read as a credible student engineer portfolio, not a generic design agency site.

Suggested palette:
- Background: #08090D / #0D1017
- Elevated surfaces: #121722
- Main text: #F4F5F7
- Muted text: #A2A8B3
- Accent: #FF6B3D or #FF754A
- Secondary accent used sparingly: #8C9EFF

Typography:
- Use a modern display face such as Space Grotesk or Sora for headings.
- Use Inter or Geist for body copy.
- Use a mono face such as IBM Plex Mono for metadata, labels and tech tags.
- Load fonts responsibly (prefer `next/font` only if using Next.js; otherwise use a reliable font import with system fallbacks). Avoid too many typefaces.

Visual quality:
- Strong grid, generous whitespace, carefully tuned line lengths and spacing.
- Oversized but responsive hero headline.
- Thin borders, subtle radial glows, tasteful gradients and depth.
- Motion should feel intentional: reveal-on-scroll, staggered project cards, restrained hover states, animated underline, smooth anchor scrolling.
- Include a small custom cursor effect only if it remains usable and accessible; never make the cursor replace normal controls.
- Avoid excessive glassmorphism, neon overload, giant meaningless 3D objects, fake terminal decorations, or generic template layouts.

## 2. Technical implementation

Preferred stack:
- React + TypeScript + Vite
- Tailwind CSS (use the version already installed; if starting fresh, use a stable compatible setup)
- Motion for React (`motion` package) for animation, with CSS transitions for simple effects
- Lucide React icons
- React Router only if separate case-study routes are genuinely useful; a high-quality single-page site with anchored sections is acceptable.

If the existing repo uses a different stack, preserve it unless there is a clear technical reason to change it.

Requirements:
- Fully responsive: mobile, tablet, laptop, large desktop.
- Accessible semantic HTML, keyboard navigation, visible focus states, meaningful alt text, sufficient contrast.
- Respect `prefers-reduced-motion`; disable or simplify non-essential animation.
- Optimise images (responsive sizes, lazy-load below-the-fold images).
- No API keys, paid APIs, fabricated integrations, or backend requirement.
- No fake visitor counter, fake live status, fake testimonials, fake employment history, or fake project metrics.
- No broken buttons, dead links, empty hrefs, or placeholder text.
- Add SEO title, description, Open Graph metadata, favicon / monogram, and a useful 404 page if routing is used.
- Add a README with install, run, build and deployment instructions.
- Run `npm install` if needed, then `npm run build` and fix all errors.

## 3. Personal facts — use exactly, do not invent

Name: Akshay Sunil Bhor
Current location: Manchar, Pune, Maharashtra, India
Current education: **B.Tech — First Year, Computer Science & Artificial Intelligence, NIAT × ALARD University, Pune.**
Use the institution name as “NIAT × ALARD University” and the programme as “Computer Science & Artificial Intelligence” (or “CSE (AI & ML)” in a compact label).
Do not show 10th or 12th education, percentages, marks, date of birth, gender, marital status, nationality, or other personal details.
Do not describe Akshay as a graduate, experienced professional, employed engineer, or AI researcher. Position him as a student developer / aspiring AI & ML engineer who builds practical projects.

Contact:
- Email: bhorakshay146@gmail.com
- Phone: +91 7249558414
- LinkedIn: https://www.linkedin.com/in/akshay-bhor-a2a9333b7
- GitHub: https://github.com/akshaydev-lab
- Existing personal platform: https://akshay-ai-tools.online

Use these details only where relevant. Phone/email should be clickable (`tel:` / `mailto:`). Social links should open safely in a new tab with `rel="noreferrer"`.

## 4. Hero copy and positioning

Suggested headline:
“Building useful things at the intersection of AI, software & the physical world.”

Supporting copy:
“I’m Akshay — a first-year Computer Science & AI student at NIAT × ALARD University. I build hands-on projects across AI-powered applications, computer vision, full-stack web development and connected devices.”

Small status label:
“STUDENT DEVELOPER · AI / ML · OPEN TO INTERNSHIP OPPORTUNITIES”

Primary CTA: “Explore my work” → projects section.
Secondary CTA: “Let’s connect” → contact section.
Include “View GitHub” and “LinkedIn” as quiet text links.

Use the supplied portrait at:
`/assets/akshay-profile.webp`
Create an art-directed crop / masked portrait composition using CSS, not an AI-generated replacement of Akshay. Keep the real face recognizable and do not retouch or alter identity. The portrait may be used in the hero with a tasteful dark overlay / gradient; make sure it remains clear and not overly obscured.

Add a small hero detail panel with truthful quick facts:
- B.Tech First Year
- NIAT × ALARD University
- Pune, India
- Focus: AI / ML, Python, IoT

## 5. Site map and sections

Header:
- Left: compact “AB.” monogram / Akshay Bhor wordmark.
- Links: Home, Work, About, Certificates, Contact.
- Right: “Resume” action (link to a resume file only if one is present in the repository; otherwise omit until a file is added) and a visible “Let’s talk” CTA.
- Sticky / fixed header with a refined scroll state.
- Mobile menu with accessible open/close behavior and correct focus handling.

Hero:
- Full-height or near-full-height cinematic section.
- Strong typographic composition, real portrait, subtle background texture / animated light.
- Avoid a full-screen video background; keep performance and clarity high.

Selected Work:
Show five projects. Use a custom visual for each project, not the uploaded LinkedIn collage screenshots. Create original project cover artwork using CSS, SVG, HTML mock UI panels, diagrams, device silhouettes, or generated abstract illustrations. The visuals must be different from one another and communicate the actual project concept. Do not use random stock images or repeat the same image across all cards.

Project 1 — SmartHomeX AI
Category: IoT · Embedded Systems · Full Stack
Short summary:
“An ESP32-powered smart-home platform connecting physical devices to a cloud dashboard for remote control, live monitoring and safety alerts.”
Details to show in a case-study modal or expandable detail:
- ESP32 with 4-channel relay control for light, fan, motor and exhaust fan.
- DHT11 temperature / humidity monitoring.
- MQ-2 gas detection and safety interlock concept.
- INA219 voltage, current, power and energy monitoring.
- React + TypeScript dashboard; Supabase / PostgreSQL backend.
- ESP32 communicates with the backend over Wi-Fi / HTTPS.
- Voice assistant, scheduling, automation and alerts are part of the described platform.
- Mention engineering learning: sensor integration, relay control, firmware, cloud sync, debugging and safety mechanisms.
Links supplied in project post:
  - Live website: https://lnkd.in/daHh4fUp
  - GitHub repository: https://lnkd.in/df3aSuM4
Use exact URLs, but label them “Project link” or “Open link” because they are shortened links. Do not guess their final destinations.

Project 2 — OfferShield AI
Category: Generative AI · Full Stack · Hacktoberfest 2026
Short summary:
“An AI-assisted job and internship offer analyzer designed to help students spot potential warning signs before trusting an opportunity.”
Details:
- Analyzes offer content for potential recruitment-scam indicators.
- Conversational assistant name: TruVexa AI.
- Risk insights and recommendations for further verification.
- Stack: React, Vite, TypeScript, Tailwind CSS, Google Gemini API, InsForge, PostgreSQL, Vercel.
- Akshay's contribution: project lead, frontend and backend integration, AI integration, TruVexa assistant and deployment.
- The project was submitted to the Hacktoberfest 2026 portal according to the supplied post. Phrase as “Submitted to Hacktoberfest 2026” rather than claiming it won or was accepted.
Project link: https://lnkd.in/dwdDemKb

Project 3 — AI Vision Assistant
Category: Python · Computer Vision
Short summary:
“A webcam-based computer-vision project exploring real-time hand tracking and gesture recognition.”
Details:
- Real-time hand tracking.
- Basic gesture recognition.
- Keyboard-triggered screenshot capture.
- Python, OpenCV and MediaPipe.
- Learning focus: image processing, hand-landmark detection and practical Python development.
Project link: https://lnkd.in/dUw9B9CA

Project 4 — ESP32 Smart Home Automation System
Category: IoT · Hardware Prototyping
Short summary:
“A hands-on smart-home prototype exploring appliance control, environmental monitoring and connected embedded systems.”
Details:
- ESP32 microcontroller and 4-channel relay module.
- DHT11 sensor for temperature and humidity.
- MQ-2 sensor for gas / smoke detection.
- Buzzer, fan, lights, exhaust control and solar panel as part of the prototype description.
- Hardware wiring, sensor integration, relay control and troubleshooting.
- Keep this distinct from SmartHomeX AI: this is the earlier physical prototype / learning project; SmartHomeX AI is the expanded cloud-connected platform.
GitHub link: https://lnkd.in/du83MVAP

Project 5 — Smart Agriculture Sprayer
Category: Agriculture Technology · Wireless Control · Hardware
Short summary:
“A wireless agricultural spraying prototype designed to explore controlled spraying and reduce repetitive manual effort.”
Details:
- Two 12V DC motors.
- One 24V water pump.
- Two push buttons for front and rear spraying control.
- Wireless control concept and manually assembled electrical connections.
- Akshay's contribution: assembled electrical connections and integrated motors, pump and control mechanism without a ready-made controller.
- Present it as a prototype / exploration. Do not claim validated chemical exposure reduction, field deployment or measured impact.

Project 6 — Akshay AI Tools
Category: Web Development · AI Utilities
Short summary:
“A personal AI tools platform bringing productivity, content creation, developer and document utilities into one place.”
Details:
- AI-powered productivity tools.
- Content and writing utilities.
- Developer / coding utilities.
- Document and text utilities.
- Student-focused and creative AI utilities.
- Emphasise ongoing personal development; do not claim user counts or revenue.
Website: https://akshay-ai-tools.online

Important: There are six project entries above. Use six if the layout has room; otherwise show four featured projects and a compact “More experiments” section for the remaining two. Do not merge the two SmartHome projects into one.

## 6. Original project visual art direction

Create distinct, original visual assets with CSS / inline SVG / HTML mockups:
- SmartHomeX AI: dark smart-home control dashboard mockup, four relay status tiles, tiny sensor readouts and a simple house / circuit illustration. Clearly label it “Concept visual” if it is not a real screenshot.
- OfferShield AI: elegant offer-analysis report UI with risk indicator, document panel and TruVexa assistant bubble. Use sample placeholder text, never a real person's offer.
- AI Vision Assistant: camera frame with a hand-landmark skeleton illustration / tracking dots and a small Python code motif.
- ESP32 prototype: custom PCB / microcontroller silhouette, relay channels and sensor nodes.
- Smart Agriculture Sprayer: simplified line-art sprayer / pump / two-wheel or motor diagram.
- Akshay AI Tools: mini browser dashboard with tool categories and a clean grid of utility tiles.

Do not recreate or reuse the screenshots as image collages. The uploaded project screenshots are reference material for content only.

## 7. About & education

About copy:
“I’m a student developer exploring how software and hardware can solve practical problems. I enjoy building, testing and improving projects that connect AI, web applications, embedded systems and real-world use cases.”

Show education as a single timeline / card:
- B.Tech — Computer Science & Artificial Intelligence
- NIAT × ALARD University, Pune
- First Year
- Current focus: Python, AI fundamentals, web development, computer vision and IoT.

Use campus photos supplied in:
- `/assets/alard-campus-gate-day.webp`
- `/assets/alard-campus-building.webp`
- `/assets/alard-campus-gate-evening.webp`
- `/assets/alard-campus-entrance.webp`

Use one strong campus image in the About / Education section and optionally a small horizontal photo strip. Do not use the group photo as the hero. Add descriptive alt text and crop responsibly. Do not imply these photos are Akshay's personal photographs if the source is not established; label them “ALARD campus” only.

## 8. Skills / capabilities

Organise skills into honest groups:
- Programming: Python, C++ (Arduino)
- AI & Computer Vision: Generative AI, Gemini API, OpenCV, MediaPipe
- Frontend: HTML, CSS, JavaScript, React, TypeScript, Tailwind CSS
- Backend & Data: Supabase, PostgreSQL, InsForge
- IoT & Embedded: ESP32, sensors, relay modules, Arduino IDE
- Tools: Git, GitHub, VS Code, Vercel

Do not invent proficiency percentages, years of experience, or skill bars. Use compact chips, category panels, or an elegant bento grid.

## 9. Certifications

Create a polished credentials section with a responsive grid. Each certificate card must show the correct title, issuer, category / score, date and a “View certificate” link opening the local PDF or image asset.

1. Gen AI Certification Program
   - FutureSkills Prime / Nasscom
   - Gold Category — 98%
   - Issued: 11 Dec 2026
   - Certification ID: FSP/2026/12/10574929
   - File: `/assets/certificates/gen-ai-certification-gold-98.pdf`

2. Python Programming for Artificial Intelligence
   - FutureSkills Prime / Nasscom
   - Gold Category — 77%
   - Issued: 11 Dec 2026
   - Certification ID: FSP/2026/12/10574528
   - File: `/assets/certificates/python-for-ai-gold-77.pdf`

3. Course on Python
   - FutureSkills Prime / Nasscom
   - Gold Category — 70%
   - Issued: 11 Dec 2026
   - Certification ID: FSP/2026/12/10574829
   - File: `/assets/certificates/python-course-gold-70.pdf`

4. Full Stack Web Development Hybrid Training Program
   - FutureSkills Prime / Nasscom
   - Silver Category — 69%
   - Issued: 11 Dec 2026
   - Certification ID: FSP/2026/12/10574679
   - File: `/assets/certificates/full-stack-web-development-silver-69.pdf`

5. IoT Workshop — Certificate of Appreciation
   - Robotics and Advanced Technologies Team, NIAT
   - Issued: 2 Nov 2026
   - File: `/assets/certificates/niat-iot-workshop-certificate.webp`

Make certificates viewable in a modal or new tab. Do not crop, alter, or fabricate certificate content. Keep original files available for inspection.

## 10. Contact and footer

Contact heading:
“Have an idea worth building?”

Supporting copy:
“I’m open to learning opportunities, project collaborations and AI / software development internships.”

Include:
- Email button: `mailto:bhorakshay146@gmail.com`
- Phone: `tel:+917249558414`
- LinkedIn: https://www.linkedin.com/in/akshay-bhor-a2a9333b7
- GitHub: https://github.com/akshaydev-lab
- Website: https://akshay-ai-tools.online

A contact form is optional. If implemented, do not pretend it sends messages without a real backend. Either:
1. Use a clear `mailto:` fallback, or
2. Provide a well-labelled frontend-only form that opens the user's email client with a prefilled message.
Explain this behavior in the UI. No secret API keys in frontend code.

Footer:
- AB monogram
- “Designed & built by Akshay Bhor”
- Back-to-top button
- LinkedIn / GitHub / Email links
- Current year generated dynamically.

## 11. Interactions and polish

Implement and test:
- Anchor navigation with active section state.
- Mobile navigation.
- Theme toggle only if both themes are genuinely designed; otherwise keep the intentional dark theme.
- Project detail modal / drawer with Escape close, focus management and body scroll lock.
- Certificate preview links.
- Back-to-top button.
- Subtle page-load intro and scroll reveals.
- Hover/focus states on all interactive elements.
- A “Copy email” button with success feedback if clipboard access is available; otherwise keep a mailto link.

No interaction should be decorative but inert. Every visible button must work.

## 12. Content and quality guardrails

- Use concise, polished English with correct grammar and consistent punctuation.
- Do not mention 10th / 12th qualification anywhere.
- Do not add false employment, internship, awards, Hacktoberfest win, client names, endorsements, project metrics or impact statistics.
- Avoid claiming that AI makes final fraud determinations. OfferShield is an AI-assisted risk-indicator tool, not a legal or fraud-certification service.
- Do not call the user an expert. Use “student developer”, “builder”, or “aspiring AI / ML engineer”.
- If a supplied project link is shortened, preserve it exactly; do not invent a GitHub URL.
- Do not invent a live demo for projects that lack one.
- Keep SmartHomeX AI and the earlier ESP32 physical prototype as separate entries.
- Use only the supplied personal facts and assets.

## 13. Deliverables

Build the actual working website, not only a mockup.
At completion:
1. Summarise the pages / sections implemented.
2. List any missing links or assets that need Akshay's confirmation.
3. Confirm responsive behavior and accessibility considerations.
4. Report the exact build command and whether it passed.
5. Provide simple local run and Vercel deployment steps.
6. Do not claim deployment unless it was actually performed.

Start by inspecting the repository and assets. Then implement the full portfolio.

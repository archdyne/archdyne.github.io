# Task: Turn the Automark Astro template into Ateek Rahman's portfolio

You are a senior web developer and UI designer. This workspace is the Automark template (Astro + Tailwind v4, MIT). Rebuild it as my personal portfolio, replacing https://archdyne.github.io.

**Keep the template's design and motion. Replace all of its content with mine.**

## Rules
1. Keep unchanged: colors in `src/config/theme.json`, fonts (Urbanist + Inter Tight), gradients, glows, buttons, spore particle canvas, GSAP 3D scroll tilt, Lenis smooth scroll, hide-on-scroll header, badge/reveal animations.
2. Use only the content below. Never invent stats, testimonials, clients, links, certificates or experience.
3. Reuse existing components and Tailwind classes. No new UI libraries.
4. Read the relevant files before editing. Work in the phases below, run `pnpm build` after each, and fix errors before continuing.
5. Keep the `LICENSE` file.

## Phase 1: Clean up and make it static
- Site is a single page (`src/pages/index.astro`) plus `404.astro`.
- Remove pages for blog, pricing, careers, case-study, integrations, features, about, contact, `[regular]`, and all of `src/pages/api`.
- Remove their content folders, matching collections in `src/content.config.ts`, related types, and then unused components and dependencies (stripe, vercel, wrangler, Google Tag Manager). Check imports before deleting anything.
- Remove the Vercel adapter from `astro.config.mjs`. Output must be fully static.
- Delete template images, brand logos, people photos and `public/showcase.mp4` once nothing references them.

## Phase 2: Config
- `config.json`: title `Ateek Rahman — IT Support Engineer & Aspiring DevOps Engineer`; base_url `https://archdyne.github.io`; base_path `/`; logo `""`; logo_text `Ateek Rahman`; meta_author `Ateek Rahman`; meta_description `Ateek Rahman is an IT Support Engineer aspiring to DevOps Engineer roles. Explore his hands-on work in Linux, Windows, networking, and DevOps learning.`
- footer_tagline `Technology. Creativity. Continuous Learning.`; footer_email `currenthacking@duck.com`; remove the phone and its markup; copyright `Ateek Rahman © 2026`.
- Header button: `Let's talk` → `/#contact`.
- Menu: About `/#about`, Skills `/#skills`, Experience `/#experience`, Projects `/#projects`, DevOps roadmap `/#devops`, Contact `/#contact`.
- Set Lenis `anchors: true` with an offset for the fixed header. Close the mobile menu after a link is tapped.
- `social.json`: LinkedIn https://linkedin.com/in/ateek-rahman-aadi786 and GitHub https://github.com/archdyne
- Favicon: a simple SVG "AR" monogram using the theme purple. Make a new 1200×630 OG image in the same style.
- In `Base.astro`, keep this tag: `<meta name="google-site-verification" content="1L6IphFk2gnOPIhrd0Ub6ZtjNwcolWRlRJQWsFuO0o8" />`

## Phase 3: Sections, in this order
Put text in `src/content/homepage/-index.md` and update the schema to match.

### 1. Hero (`#home`, template banner)
- Small badge (`hero-badge-anim` style): `Noida, India · Open to DevOps roles`
- H1: `Hi, I'm <strong>Ateek Rahman.</strong>`
- Sub-line: `IT Support Engineer → Aspiring DevOps Engineer`
- Text: `I troubleshoot systems, manage Linux environments, maintain Windows infrastructure, and solve networking challenges.`
- Buttons: `Explore my work` → `#projects`; `Let's connect` → `#contact`. Show a `Download resume` button only if `public/resume.pdf` exists.
- **Where the video was:** create `TerminalCard.astro` and give its wrapper `data-gsap-video-showcase`, so it gets the same 3D tilt on scroll. Remove the video sound-toggle code. Title bar `ateek@portfolio ~`, label `bash`. Commands and outputs, typed one by one:
  - `whoami` → `ateek-rahman`
  - `role --current` → `IT Support Engineer`
  - `ls ./focus` → `linux  windows  networking`
  - `systemctl status reliability` → `● active · always learning`
  - Footer: `Noida, India` and `Support · Systems · Networks`

### 2. About (`#about`)
- Title: `The person behind the <strong>systems.</strong>`
- `I'm Ateek Rahman, an IT Support professional with hands-on experience in troubleshooting, Linux environments, Windows administration, network infrastructure, and system maintenance.`
- `My experience includes first-line technical support, Windows troubleshooting, Linux administration, LAN connectivity, and system diagnostics. I currently work as an IT Executive at True Business Mind Private Limited.`
- `I've worked with Arch Linux, Ubuntu, Kali Linux, and Windows 10/11. Outside of support work, I enjoy exploring new technologies and strengthening my skills through hands-on projects and lab environments.`
- Two small cards: `Current focus: IT Executive & Systems`, `Operating systems: Linux / Windows`

### 3. Skills (`#skills`, ValueCard grid; 1 / 2 / 3 columns, last row centered)
Title: `Practical skills. <strong>Real-world focus.</strong>`
Text: `The platforms, fundamentals, and support skills I work with to keep technology running reliably.`
Make one new SVG icon per card in the template's icon style.
- **Linux:** Arch Linux, Ubuntu, Kali Linux, GRUB Bootloader, Pacman / APT, systemd, Multi-boot Configuration
- **Windows:** Windows 10/11 Administration, Driver Management, Registry Troubleshooting, OS Installation & Recovery, Performance Optimization
- **Networking:** TCP/IP, DNS, DHCP, LAN / Wi-Fi Configuration, OSI Model, IP Scheme Design, Network Troubleshooting
- **Security:** Ethical Hacking Concepts, Vulnerability Assessment, System Hardening, Security Awareness
- **IT support:** Desktop Support, Hardware & Software Troubleshooting, User Account Management, System Monitoring, Ticket Management, IT Documentation

### 4. Experience (`#experience`, growth-process section background, two cards)
Title: `Experience that <strong>keeps things working.</strong>`
Text: `Hands-on support, practical troubleshooting, and a focus on getting people back to work.`
- **IT Executive** — True Business Mind Private Limited, Noida, Uttar Pradesh — Sep 2026 – Present (no bullet points)
- **IT Support Executive** — IGTech InspireBPO, Noida, Uttar Pradesh — Dec 2025 – Aug 2026
  - Delivered first-line support for hardware, software, and network issues to help users restore their workflows.
  - Diagnosed Windows 10/11 driver conflicts, registry errors, startup failures, and performance issues.
  - Maintained LAN connectivity and assisted with network device configuration.
  - Documented technical solutions and contributed to an internal knowledge base.
  - Coordinated escalated issues with vendors and senior IT staff.

### 5. Projects (`#projects`, three cards styled like `CaseStudyCard`)
Title: `Built by learning <strong>hands-on.</strong>`
Text: `Practical lab work and technical explorations—built to learn, troubleshoot, and understand how systems work.`
Each card has a CSS/SVG visual (no stock images). No GitHub or demo buttons until real links exist.

1. **Multi-Distribution Linux Lab Environment** (Linux · System Administration)
   - Problem / approach: Explored how multiple Linux distributions can coexist by configuring a shared multi-boot setup and maintaining its bootloader and services.
   - Details: Configured Arch Linux, Ubuntu, and Kali Linux in a shared multi-boot environment. Managed partition tables, GRUB bootloader configurations, package management, systemd services, and system optimization.
   - Tags: Arch Linux, Ubuntu, Kali Linux, GRUB
   - Visual: boot menu (arch linux: primary, ubuntu: stable, kali linux: lab)
2. **Windows Diagnostics & System Recovery** (Windows · Diagnostics)
   - Problem / approach: Practiced diagnosing common Windows startup, driver, registry, and performance issues using system recovery and optimization techniques.
   - Details: Practiced diagnosing Windows 10/11 driver conflicts, startup failures, registry issues, and performance problems. Applied system recovery and optimization techniques.
   - Tags: Windows 10/11, Diagnostics, System Recovery
   - Visual: diagnostics progress bars, "Diagnostics complete"
3. **LAN Network Build & Connectivity Analysis** (Networking · Connectivity)
   - Problem / approach: Worked through a local-network setup by planning IP addressing, configuring DHCP scopes, and troubleshooting connectivity.
   - Details: Designed and implemented a local area network with IP scheme planning, router/switch configuration, DHCP scopes, network scanning, and connectivity troubleshooting.
   - Tags: TCP/IP, DHCP, LAN, Connectivity
   - Visual: router, switch, DHCP and client nodes joined by animated lines

### 6. DevOps roadmap (`#devops`, the bordered `our_features` grid, six cells)
Title: `DevOps & <strong>continuous learning.</strong>`
Text: `Building on my IT support experience as I work toward DevOps, one practical foundation at a time.`
Cells: Linux & scripting, Git & GitHub, Containers & Docker, CI/CD pipelines, Cloud platforms, Monitoring.
Below: `Next learning milestones: Containers & automation — Docker, CI/CD, and cloud fundamentals.`
These are learning goals. Do not present them as existing skills.

### 7. Strengths (the pill rows from `main_features`, 4 + 4)
Title: `Always learning. <strong>Always improving.</strong>`
Text: `Good support is built on strong fundamentals, thoughtful communication, and a willingness to keep learning.`
Pills: Analytical Thinking, Methodical Troubleshooting, Quick Learner, Clear User Communication, Attention to Detail, Team Collaboration, Adaptability, Time Management

### 8. Education & certification (two cards)
- Bachelor of Computer Applications — CCS University, Meerut — 2022–2025
- Ethical Hacking — Udemy — Verified Certificate

### 9. Contact (`#contact`, `LeadGeneration` two-column layout)
- Title: `Have a technical challenge? <strong>Let's connect.</strong>`
- Text: `Have a question, a support opportunity, or just want to talk tech? My inbox is open.`
- Left: email, LinkedIn, GitHub, `Noida, Uttar Pradesh, India`
- Right form: name, email, message, button `Prepare email`. There is no backend: validate, then open a URL-encoded `mailto:currenthacking@duck.com` with subject `Portfolio enquiry from {name}`. Remove all `fetch` calls to `/api`.
- Note under the button: `No data is stored. Your email app sends the message.`

Remove the pricing, FAQ, testimonial, brands, comparison, business-needs, our-story and integrations sections.

## Phase 4: Quality
- Works at 360, 768, 1024 and 1440 px with no horizontal scroll.
- Respect `prefers-reduced-motion`: stop Lenis, particles, tilt and typing, and show all content.
- All text stays readable if JavaScript or a CDN fails.
- Keyboard focus is visible, form fields have labels, one H1 only.
- Keep the 404 page, restyled with my text. Update `robots.txt` and the sitemap.
- Search the project for "Automark", "Themefisher" and "ThemeWagon" and remove them from visible site content and metadata (not from `LICENSE`).

## Phase 5: Deploy to GitHub Pages
- Add `.github/workflows/deploy.yml` following Astro's official GitHub Pages guide, using pnpm and the latest Node 22.
- Do not push. Tell me the steps first, including how to back up the current `archdyne.github.io` repo to a branch.

After each phase, list the files you changed and anything you could not do.
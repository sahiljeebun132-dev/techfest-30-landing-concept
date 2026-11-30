# Techfest 30: Landing Page Concept

A concept landing page for **Techfest 2026, the 30th edition** of Asia's largest science and technology festival (16–18 December 2026, IIT Bombay, Mumbai).

Built for the Techfest College Ambassador web-dev task *"Ideate Landing Page"*: study the current [techfest.org](https://techfest.org), then make a cool landing page for it, with no 3D assets.

> **Unofficial concept redesign** built for the Techfest, IIT Bombay College Ambassador programme. Not the official website. Every call-to-action links to the real pages on techfest.org.

**Live demo:** https://sahiljeebun132-dev.github.io/techfest-30-landing-concept/ · **Demo video:** [Google Drive](https://drive.google.com/drive/folders/1fO6HSejx-K3wDSDN7CyaceP3PFL0tEm6)

---

## What I changed compared with the current site, and why

1. **One navigation instead of three.** The current homepage spreads navigation across a top bar, a left icon sidebar and a right social rail. The concept puts everything in one labelled, sticky nav with a proper mobile menu. First-time visitors can see where each link goes without hovering over icons.
2. **The 30th edition leads.** A kinetic "30" lockup, the dates, the venue and a live countdown to 16 Dec, 09:00 IST are all above the fold, so nobody has to hunt for *when* and *where*.
3. **Same identity, pushed further.** I kept the deep navy, electric blue and angular triangle shards, and turned them into an animated gradient mesh with drifting SVG shards. It uses no 3D, no images and no libraries, so it stays light.
4. **Highlights you can scan.** Robowars, Technoholix, Competitions, Workshops, Exhibitions, Summits and TWMUN sit in a bento grid. Each card says in one line what the event is and links through to the real page.
5. **Prices and urgency on the homepage.** Workshop combo prices, the "last 1000 seats" message and the advertised `LAST10` coupon (with a copy button) are on the landing page. The accommodation card shows dates, price, what's included and the "food not included" caveat, so there are no surprises at checkout.
6. **Answers before the chat bubble is needed.** An indicative 3-day schedule and an FAQ accordion cover the questions people would otherwise type into "Have a question?".
7. **Accessible and responsive.** It uses semantic HTML, a keyboard-operable menu, tabs and accordion, visible focus states, AA-contrast colours, `prefers-reduced-motion` support plus a "Pause animations" toggle, and fluid layouts designed for 360 px to 1440 px.

## Features

- **Sticky glass header** with scrollspy highlighting, a "Last 1000 seats" badge and an accessible mobile menu (Esc to close, closes when you tap outside).
- **Hero** with letter-by-letter "TECHFEST" reveal, a layered kinetic **"30"** (gradient fill, outline echo, glitch slices, rotating text ring, orbiting shards) and a pointer-parallax effect.
- **Live countdown** to 16 Dec 2026, 09:00 IST. During the fest it switches to "Happening now", and afterwards to "That's a wrap".
- **Dual marquee** of event names and key facts on an angled band. It pauses on hover.
- **Animated stat counters** (30th edition, 1,80,000+ footfall, 300+ events, 3 days) in Indian number formatting.
- **"What's on" bento grid** with hand-drawn SVG art (spinning saw blade, EDM equaliser and light beams, trophy, certificate, hex grid, mic waves, globe) and a cursor-following spotlight.
- **Workshops**: three combo cards with prices, an animated hazard-tape urgency strip, and copy-to-clipboard for the coupon.
- **Accommodation**: a stay timeline (15 → 19 Dec, fest days highlighted), check-in and check-out times, and what's in and out.
- **Schedule tabs** for Day 1, 2 and 3, following the ARIA tabs pattern with arrow and Home/End keys. It auto-opens today's tab during the fest, and the schedule is clearly labelled *indicative*.
- **"30 years of Techfest" strip**: a horizontally scrolling, snap-aligned timeline with prev/next buttons and a progress bar. It uses generic milestones only, with no invented history.
- **FAQ accordion** with smooth height animation (CSS grid rows).
- **Final CTA** and a **footer** with all the official social links.
- **"Have a question?" bubble**, a nod to the current site, which jumps to the FAQ.

## Tech

- Plain **HTML5 + CSS3 + vanilla JavaScript**. There are no frameworks, no build step and no dependencies.
- **No 3D** (no three.js or WebGL) and **no external images**. All visuals are CSS gradients, inline SVG and typography.
- Google Fonts: **Unbounded** (display), **Space Grotesk** (body) and **JetBrains Mono** (labels and countdown).
- Animations use `transform` and `opacity`. Scroll effects use `IntersectionObserver` and `requestAnimationFrame`, and container queries (`cqi`) size the kinetic type.

## Run it

No install needed:

```bash
# Option 1: just open the file
open index.html            # macOS
start index.html           # Windows

# Option 2: serve it locally (recommended, so the clipboard API works)
python -m http.server 8000
# then visit http://localhost:8000
```

## Files

```
techfest-landing/
├── index.html   # markup and inline SVG art
├── styles.css   # design tokens, layout, animations, responsive and reduced-motion rules
├── script.js    # nav, countdown, counters, reveal, tabs, accordion, coupon copy, timeline
└── README.md
```

## Demo video

[Watch the demo on Google Drive](https://drive.google.com/drive/folders/1fO6HSejx-K3wDSDN7CyaceP3PFL0tEm6)

## Credits and disclaimer

Event facts (dates, footfall, events, workshop prices, accommodation details and social links) are taken from techfest.org as observed on 30 Nov 2026 and may change. The schedule is indicative and for this concept only. Techfest and IIT Bombay names belong to their respective owners. This is a student concept made for the College Ambassador programme and is **not the official website**.

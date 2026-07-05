# DESIGN.md — nikhilsai.uk Design System

Merged from **brand kit1.pdf** (Nikhil Sai brand) and **DESIGN (1).md** (Vivid+Co style reference).

**Merge rule (agreed):** the brand wins on **colours and fonts**; the reference wins on **layout and feel**. Where the two conflict, that rule decides, and the call is recorded in the Decision Log at the bottom.

**Resulting direction in one line:** Vivid+Co's cinematic dark restraint — oversized weight-400 headlines, a near-black void, no filled buttons, flat elevation — with electric cyan as the site's single chromatic voice, set in Sora and JetBrains Mono, expressed through glass cards, a particle field, and terminal motifs.

---

## 1. Colours

Brand kit specifies one colour (accent `#00D4FF`); all neutrals are adopted from the reference's dark system. The reference's prism red/green/blue are **retired** — cyan is the only chromatic element on the site.

| Name | Value | Token | Role |
|------|-------|-------|------|
| Bone White | `#fffdf9` | `--color-text` | All primary text, nav labels, headings, link default |
| Obsidian | `#101010` | `--color-canvas` | Page background — hero void, full-bleed sections |
| Graphite Veil | `#495764` | `--color-surface` | Raised content bands / section surfaces (never lighter than this) |
| Ash Border | `#403f3f` | `--color-border` | 1px hairline dividers and card outlines |
| Fog Blue | `#6f879c` | `--color-muted` | De-emphasized metadata: stack labels, dates, captions, eyebrow context |
| Electric Cyan | `#00D4FF` | `--color-accent` | **The brand's only chromatic voice.** Signature artifact, hover/active states, focus rings, terminal-motif highlights, thin glass-edge glows. Never a fill on large surfaces. |
| Pure Black | `#000000` | `--color-black` | Decorative artifact cores and glyph fills only — never a background |

### Cyan usage rules (the merge, precisely)

The reference locks all colour inside one artifact; the brand kit exists to put cyan on the page. Resolution:

- Cyan **may** appear on UI, but only as: line, glow, text highlight, cursor/caret, focus ring, hover state, or inside the hero artifact and terminal motifs.
- Cyan is **never** a button fill, a background band, or a large surface. No gradients into cyan.
- At any viewport, cyan should occupy well under ~5% of visible pixels — it reads as energy precisely because everything else is monochrome.
- Muted metadata stays Fog Blue, not dim cyan — cyan is a signal, not a shade.

### Surfaces

| Level | Value | Purpose |
|-------|-------|---------|
| 0 | `#101010` | Canvas — hero, full-bleed sections |
| 1 | `#495764` | Content bands |
| 2 | `rgba(255,253,249,0.04)` + 1px `#403f3f` border + backdrop-blur | **Glass card** (brand motif rendered inside reference's flat system — translucency instead of shadow) |

**Elevation:** flat, zero box-shadows (reference rule). Depth comes from canvas-vs-surface contrast, glass translucency, and cyan edge light — never from shadow.

---

## 2. Fonts

Brand wins outright: **Sora** for headings, **JetBrains Mono** for body and labels. The reference contributes the scale, the weight-400 discipline, and the tight display leading.

| Family | Token | Role | Weights |
|--------|-------|------|---------|
| Sora | `--font-heading` | Display, headings, nav wordmark, big CTAs | 400 default; 600 reserved for `heading` (36px) subheads only |
| JetBrains Mono | `--font-body` | Body, nav links, buttons, labels, captions, code/terminal blocks | 400; 500 for inline emphasis |

**Fallbacks:** Sora → `ui-sans-serif, system-ui, sans-serif` · JetBrains Mono → `ui-monospace, 'Cascadia Code', Consolas, monospace`. Both self-hosted woff2 (no CDN), `font-display: swap`.

**Weight discipline (reference rule, kept):** authority comes from scale, not stroke. Display sizes stay at Sora 400. Never 600–800 on display sizes. Bold body text is not used; emphasis in mono is weight 500 or cyan, sparingly.

### Type scale

Adopted from the reference, with two adaptations for the new families (see Decision Log #4, #5): mono body gets line-height 1.5 and zero tracking (negative tracking harms monospace), and display sizes clamp down responsively.

| Role | Font | Size (desktop) | Line height | Tracking | Token |
|------|------|------|-------------|----------|-------|
| caption | JetBrains Mono | 14px | 1.4 | +0.02em (uppercase) | `--text-caption` |
| body-sm | JetBrains Mono | 15px | 1.6 | 0 | `--text-body-sm` |
| body | JetBrains Mono | 17px | 1.6 | 0 | `--text-body` |
| body-lg | JetBrains Mono | 20px | 1.5 | 0 | `--text-body-lg` |
| heading-sm | Sora | 33px | 1.2 | -0.01em | `--text-heading-sm` |
| heading | Sora | 36px | 1.3 | -0.01em | `--text-heading` |
| heading-lg | Sora | 56px | 1.13 | -0.01em | `--text-heading-lg` |
| display-sm | Sora | clamp(56px, 8vw, 105px) | 1.02 | -0.02em | `--text-display-sm` |
| display | Sora | clamp(64px, 10vw, 136px) | 1.0 | -0.02em | `--text-display` |

Body sizes run smaller than the reference's 18–22px because JetBrains Mono sets visually larger per point than Neue Montreal (Decision Log #5).

---

## 3. Spacing & Layout

Reference wins wholesale.

- **Base unit:** 4px · **Density:** comfortable
- **Spacing scale:** 16 · 20 · 40 · 56 · 60 · 64 · 72 · 108 (`--spacing-*`)
- **Page max-width:** 1440px, single content column
- **Section rhythm:** 108px gaps; hero panels near full viewport height, content bands between
- **Element gap:** 8px default within components (rounded from reference's 7px to the 4px grid)
- **Text measures:** hero/lead paragraphs max ~440px (reference); case-study prose max **680px** — mono at 17px needs a wider measure than the reference's display-site 440px (Decision Log #6)
- **Layout feel:** asymmetric composition around a centered hero artifact; headlines may overlap/cross the artifact; single-column text blocks; no card matrices except the Projects index grid (2-up desktop, 1-up mobile)

### Border radius

| Element | Value |
|---------|-------|
| Buttons | 0px |
| Nav / small chrome | 5px |
| Cards (glass) | 15px |
| Pill tags (stack chips) | 9999px |

---

## 4. Components

### Navigation bar
Thin top bar: wordmark **NIKHIL SAI** (Sora 400, uppercase) left; ghost links right — HOME · PROJECTS · ABOUT · SKILLS (JetBrains Mono 14px uppercase, `#fffdf9`, no underline, no border); terminated by the **outlined Contact button**. Hover: colour-shift to cyan, 0.5s signature curve. Nav is the only place the contact button's border appears.

### Outlined Contact button
Transparent fill, 1px solid `#fffdf9` border, 5px radius, 9px 15px padding, JetBrains Mono 14px uppercase. Hover: border and text shift to `#00D4FF` with a faint outer glow (`0 0 12px rgba(0,212,255,0.25)`). **The only bordered element in the header, and there are no filled buttons anywhere on the site.**

### Primary CTA (in-page: "Get in touch", "Download resume")
Ghost text-link CTA: JetBrains Mono 15–17px uppercase, `#fffdf9`, prefixed with a cyan `>` terminal prompt glyph. Hover: text shifts cyan, prompt glyph blinks (caret animation). Resume CTA identical with `↓` glyph. No fills, no borders — reference restraint carries the brand's terminal motif.

### Hero artifact — "Signal Field"
Replaces the reference's RGB prism as the single signature illustration: a sparse **particle field** on the obsidian void — small cyan points with faint connecting lines, drifting slowly (the brand's particle motif under the reference's one-artifact discipline). Density low; brightest particles `#00D4FF`, dimmer ones Fog Blue. The display headline overlaps the field. Runs at ≤ 30fps, pauses off-viewport, static frame under `prefers-reduced-motion`.

### Display headline block
Sora 400 at display size, line-height 1.0, -0.02em, `#fffdf9`, stacked lines occupying ~50% viewport height, overlapping the Signal Field. One optional cyan-highlighted word per headline, maximum.

### Glass project card
Surface level 2: `rgba(255,253,249,0.04)` fill, backdrop-blur(12px), 1px `#403f3f` border, 15px radius, 20px padding. Contents: project title (Sora 33px), Fog Blue stack label (JetBrains Mono 14px), one-line description, ghost `> read case study` link. Hover: border shifts to `rgba(0,212,255,0.4)` — a lit cyan edge, no shadow, no lift/scale.

### Terminal block
Brand motif for case-study "stack" and "status" sections: a code-block styling — level-2 glass surface, JetBrains Mono 15px, cyan `$` prompt lines, Fog Blue comments. Used sparingly (one per case study max) to carry the technical tone.

### Stack pill tag
9999px radius, transparent fill, 1px `#403f3f` border, JetBrains Mono 13px Fog Blue text (e.g. `FastAPI`, `Qdrant`). No cyan — tags are taxonomy, not signal.

### Case-study title link
Sora 400 at 33px, `#fffdf9`, no underline. Fog Blue metadata line beneath (JetBrains Mono, 20px padding-top / 30px padding-bottom rhythm). Hover: title shifts to cyan.

### Eyebrow label
JetBrains Mono 14px uppercase, +0.02em tracking, Fog Blue. Opens each section (`// PROJECTS`, `// ABOUT` — the comment-slash prefix is the terminal motif's quiet echo).

### Footer
1px `#403f3f` hairline, then a two-column metadata band: contact links left (email, WhatsApp, LinkedIn, GitHub as ghost mono links), colophon right. `#fffdf9` at 14–15px.

---

## 5. Motion

Reference philosophy, kept intact, with the brand's scroll-driven ambition bolted on carefully:

- **Signature curve:** `cubic-bezier(0.52, 0.01, 0, 1)` at 0.5s for all meaningful state changes — hover colour shifts, reveals. Like optical focus pulling: slow start, decisive stop.
- **Properties:** transform and opacity carry ~90% of transitions; colour/border-colour the rest. No springs, bounces, or scale-pops.
- **Scroll-driven cinematic feel (brand):** sections fade-and-rise 12–16px on scroll into view, once, using the signature curve. Display headlines may reveal line-by-line. No parallax carnival — stillness is the confidence.
- **Ambient:** Signal Field drift (~7s loop feel, echoing the reference's 6.65s shimmer) and the CTA caret blink are the only perpetual animations.
- **Accessibility:** every animation honours `prefers-reduced-motion: reduce` — static field, instant reveals.

---

## 6. Do's and Don'ts (merged)

**Do**
- Keep `#fffdf9` as the only text colour, Fog Blue as the only secondary, cyan as the only signal.
- Let scale carry hierarchy — display Sora 400 against 17px mono body.
- Keep buttons unfilled and square (0px radius); depth flat; shadows nonexistent.
- Keep the Signal Field as the single hero artifact; everything else monochrome.
- Use terminal motifs (`>` prompts, `//` eyebrows, terminal blocks) as the brand's texture — quietly.

**Don't**
- No filled buttons, no gradients, no second accent colour, no cyan backgrounds.
- No weight 600+ on display sizes; no bold body text.
- No box-shadows; glows only as cyan edge-light on interactive states.
- No canvas lighter than `#495764`.
- No skull imagery (see Decision Log #8) and no more than one terminal block per page.
- No bouncy/springy motion; no autoplaying attention-grabbers beyond the field drift.

---

## 7. Quick Start — CSS Custom Properties

```css
:root {
  /* Colours — brand + reference neutrals */
  --color-text: #fffdf9;
  --color-canvas: #101010;
  --color-surface: #495764;
  --color-border: #403f3f;
  --color-muted: #6f879c;
  --color-accent: #00D4FF;
  --color-black: #000000;
  --surface-glass: rgba(255, 253, 249, 0.04);
  --glow-accent: 0 0 12px rgba(0, 212, 255, 0.25);

  /* Fonts — brand */
  --font-heading: 'Sora', ui-sans-serif, system-ui, sans-serif;
  --font-body: 'JetBrains Mono', ui-monospace, 'Cascadia Code', Consolas, monospace;
  --font-weight-regular: 400;
  --font-weight-subhead: 600; /* Sora 36px subheads only */

  /* Type scale */
  --text-caption: 14px;   --leading-caption: 1.4;  --tracking-caption: 0.02em;
  --text-body-sm: 15px;   --leading-body-sm: 1.6;
  --text-body: 17px;      --leading-body: 1.6;
  --text-body-lg: 20px;   --leading-body-lg: 1.5;
  --text-heading-sm: 33px; --leading-heading-sm: 1.2; --tracking-heading-sm: -0.01em;
  --text-heading: 36px;    --leading-heading: 1.3;    --tracking-heading: -0.01em;
  --text-heading-lg: 56px; --leading-heading-lg: 1.13; --tracking-heading-lg: -0.01em;
  --text-display-sm: clamp(56px, 8vw, 105px);  --leading-display-sm: 1.02;
  --text-display: clamp(64px, 10vw, 136px);    --leading-display: 1;
  --tracking-display: -0.02em;

  /* Spacing & layout — reference */
  --spacing-unit: 4px;
  --spacing-16: 16px; --spacing-20: 20px; --spacing-40: 40px; --spacing-56: 56px;
  --spacing-60: 60px; --spacing-64: 64px; --spacing-72: 72px; --spacing-108: 108px;
  --page-max-width: 1440px;
  --section-gap: 108px;
  --card-padding: 20px;
  --element-gap: 8px;
  --measure-lead: 440px;
  --measure-prose: 680px;

  /* Radius */
  --radius-buttons: 0px;
  --radius-nav: 5px;
  --radius-cards: 15px;
  --radius-tags: 9999px;

  /* Motion */
  --ease-signature: cubic-bezier(0.52, 0.01, 0, 1);
  --duration-default: 0.5s;
}
```

---

## 8. Decision Log

Every design choice gets a row. Newest at the bottom. "Rule" = which merge rule decided it.

| # | Date | Decision | Rule / Rationale |
|---|------|----------|------------------|
| 1 | 2026-07-04 | Adopted merge rule: brand wins colours + fonts; reference wins layout + feel. | Agreed with Nikhil at kickoff of design phase. |
| 2 | 2026-07-04 | Retired the reference's prism red/green/blue; **electric cyan `#00D4FF` is the site's only chromatic element**, replacing the prism as the "single chromatic voice." | Brand wins colours; reference's one-artifact restraint wins feel. |
| 3 | 2026-07-04 | Cyan allowed on UI (hovers, focus, glyphs, glows) — relaxing the reference's "accent only inside the artifact" rule — but never as fill or background, <~5% of visible pixels. | Brand kit exists to put cyan on the page; reference restraint caps the dosage. |
| 4 | 2026-07-04 | Sora replaces Neue Montreal for headings; JetBrains Mono replaces it for body/UI text. Kept the reference's weight-400 display discipline (600 for subheads only, vs reference's 700). | Brand wins fonts; reference weight philosophy wins feel. Sora 600 reads like Neue Montreal 700 did. |
| 5 | 2026-07-04 | Body type scale reduced (17px body vs reference 20px) and line-height raised to 1.5–1.6 with zero tracking. | JetBrains Mono sets wider and visually larger than Neue Montreal; reference's tight 1.2 leading and negative tracking are hostile to monospace body text. |
| 6 | 2026-07-04 | Case-study prose measure set to 680px (reference used ~440px text blocks). Hero/lead paragraphs keep 440px. | Reference is a display-heavy agency site; ours carries long case studies. 440px mono at 17px ≈ 38ch — too narrow to read. |
| 7 | 2026-07-04 | Hero artifact = "Signal Field" cyan particle field (brand's particle motif), replacing the glass-cube prism render. One artifact only, headline overlaps it, reduced-motion fallback. | Brand motif for the substance, reference's single-artifact rule for the form. |
| 8 | 2026-07-04 | **Skull imagery dropped**; terminal motifs kept (`>` prompts, `//` eyebrows, ≤1 terminal block per page). | Judgment call, flagged for Nikhil: audience is recruiters + founders — skull reads hobbyist, terminal reads professional. Overrule welcome. |
| 9 | 2026-07-04 | Glassmorphism cards implemented as translucent `rgba` fill + hairline border + backdrop-blur, with **no box-shadow**; hover = cyan border-light. | Brand motif (glass) reconciled with reference's zero-elevation rule — translucency provides the depth shadows would have. |
| 10 | 2026-07-04 | Scroll-driven feel implemented as one-time fade-rise reveals on the signature curve; no parallax, no scroll-jacking. | Brand asks for cinematic scroll; reference's "confidence reads through stillness" caps it. |
| 11 | 2026-07-04 | Display sizes wrapped in `clamp()` for responsiveness; element gap rounded 7px → 8px onto the 4px grid. | Practical adaptation; reference tokens assumed 1440px desktop only. |
| 12 | 2026-07-04 | Fonts self-hosted as woff2 with `font-display: swap`; no CDN. | Performance + privacy; site is self-hosted on VPS like everything else Nikhil ships. |
| 13 | 2026-07-04 | Built with hand-written CSS from this file's token block instead of Tailwind. | "No third-party embeds" rules out CDN Tailwind, and a static no-build site matches Nikhil's Nginx/VPS deployment; frontend-design skill principles (semantic HTML, a11y, mobile-first) kept. |
| 14 | 2026-07-04 | Scroll-reveal hidden state is gated on an `html.js` class added by JavaScript. | Found in screenshot review: without the gate, no-JS visitors (and full-page captures) see blank sections. Content is now always visible without JS. |
| 15 | 2026-07-04 | Home's hero paragraph uses the 680px prose measure, not the 440px lead measure. | The approved COPY.md hero paragraph is ~70 words; at 440px mono it stacked ~12 lines tall. Shorter leads on inner pages keep 680px max too via the same class. |
| 16 | 2026-07-04 | Mobile (≤640px) nav: links wrap, 12px labels, tighter contact button. | Screenshot review found a 19px horizontal overflow at 375px; fixed without a hamburger menu, keeping the reference's thin-bar nav. |
| 17 | 2026-07-04 | Signal Field density raised (~area/19000 particles, line alpha 0.17). | First render was nearly invisible at 1440px; still sparse and well under the <5% cyan budget. |
| 18 | 2026-07-04 | Adopted the "GlowingEffect" donor component as a pointer-tracking border glow on glass cards — ported to vanilla JS/CSS, recolored from its 4-color rainbow gradient to a single #00D4FF conic sweep. Fine-pointer devices only; reduced-motion and touch keep the static cyan border hover. | Donor rule (CLAUDE.md): skeleton kept (proximity + angle-tracking conic border), skin translated to tokens (cyan-only rule, 1px hairline, signature easing), `motion`/`radix`/`cva` dependencies dropped as unneeded. |
| 19 | 2026-07-04 | Rejected the "LiquidButton" and "MetalButton" donors entirely. | Their identity is inset shadow stacks, metallic multi-stop gradients, text-shadows, and filled/pill buttons — each on this file's Don't list (no shadows, no gradients, no filled buttons). Our glass surface already covers the translucency idea. |
| 20 | 2026-07-04 | Rejected the "FallingPattern" donor's rain background; kept only its demo's radial-mask idea, applied as an edge-fade vignette on the Signal Field canvas. | A second perpetual full-viewport animation in accent-colored gradients breaks the one-artifact rule, the two-perpetual-animations cap, and the <5% cyan budget. The mask is pure composition — no new animation, no new color. If Nikhil ever wants rain *as* the hero artifact (replacing the particle field, Decision #7), that's his call to reopen. |
| 21 | 2026-07-04 | **Nikhil overruled #19–20**: all three rejected donors are now built in, vanilla-ported. FallingPattern = cyan rain backdrop (vignette-masked, 55% opacity) behind Home's "Let's talk" and the Contact header; LiquidButton = "Get in touch" CTA on all case studies, Projects, About, Home closing; MetalButton (steel variant, kept monochrome) = "Download resume (PDF)" on Home, About, Skills, Contact. This supersedes the one-artifact rule, the shadows/gradients bans, and the two-perpetual-animations cap where these components appear. | Owner's call — the log records the override rather than pretending the rules held. Rain stays scoped to contact moments so the hero Signal Field remains the primary artifact. |
| 22 | 2026-07-04 | LiquidButton's SVG displacement backdrop (`backdrop-filter: url(#…)`) replaced with `blur(6px) saturate(1.3)` + a faint radial sheen; the inset-highlight shadow stack is kept verbatim. | Chromium paints SVG-referenced backdrop filters at the viewport origin when scrolled, smearing ghost text over the nav. The blur+sheen+inset-shadow combination preserves the glass identity without the engine bug. Nav backdrop also firmed to 0.9 alpha to reduce scroll ghosting. |
| 23 | 2026-07-04 | Adopted the "Mainframe hero" donor's skeletons into the Home hero, per Nikhil's "use my context, not the prompt" direction: (a) typewriter reveal on the hero lead (12ms/char, 600ms delay, blinking caret, HTML restored on finish, min-height reserved, skipped under reduced motion/no-JS); (b) action-pill CTA row (Get in touch / Download resume / See all projects / copy-email pill with clipboard + cyan copied feedback), fading in at +400ms; (c) hamburger + full-screen overlay menu on ≤640px, JS-built from the existing nav so all 10 pages get it with zero markup edits; (d) mouse-X "scrub" drives the Signal Field particles horizontally (delta/width × 0.8 sensitivity), replacing the donor's scrub video. | Donor rule: skeletons kept, skin translated (mono/Sora, cyan-only, ghost pills not white fills), words from COPY.md. Dropped: Mainframe branding/links/copy, onlinewebfonts embeds (third-party, we self-host), the CloudFront video (third-party asset; the Signal Field is the artifact), and the blur(4px) intro label (no COPY.md counterpart; blurred text on dark harms readability). |

# Bubble Buddy — Design Language

> One document, the whole brand. Use this as the source of truth for any design or development work on Bubble Buddy properties.
>
> Scope: tokens, components, motion, voice. Derived from the original style guide in `Portfolio Bubble Buddy.pdf` (page 16) and the production CSS in `css/styles.css`.

---

## 1. Identity

| | |
|---|---|
| **Startup name** | Bubble |
| **Product name** | Bubble Buddy |
| **Tagline** | *Eerlijk verdelen, speels leren.* |
| **One-liner** | Een interactief virtueel aquarium dat gezinnen helpt om huistaken eerlijk te verdelen en kinderen (6–14 jaar) speels motiveert om verantwoordelijkheid te nemen. |
| **Audience** | Gezinnen met kinderen tussen 6 en 14 jaar (officieel), ouders zoeken ook erkenning, vermindering van mentale last, eerlijke verdeling. |
| **Personality** | Speels · zorgzaam · betrouwbaar · helder · niet kinderachtig |

### Voice & tone

- **Taal:** Nederlands (Vlaams), informeel en warm. "Je" niet "u".
- **Leestijd kort, zinnen levendig.** Geen jargon, geen marketingclichés.
- **Wat we WEL zeggen:** "Eerlijk verdelen", "speels leren", "samen thuis", "verantwoordelijkheid ontdekken", "ruimte om te groeien".
- **Wat we NIET zeggen:** "Belonen", "straffen", "verplicht", "moeten". Vermijd extrinsieke beloningstaal — dit is doelbewust, gegrond in onderzoek (zie `wetenschap.html`).
- **Microcopy:** vriendelijk en concreet. "Stuur een bericht" > "Verzend formulier".

---

## 2. Color palette

Vier kleuren. Niets meer. Strak gebruik = sterke herkenning.

| Token | Hex | RGB | Rol |
|---|---|---|---|
| `--blue-deep` | `#375BA8` | `55, 91, 168` | Primaire merkkleur. Logo-cirkel, koppen, primaire knoppen, accenten. |
| `--blue-light` | `#5C81C1` | `92, 129, 193` | Secundair accent, gradients, bubbels, hover-states, "eyebrow" labels. |
| `--white` | `#FFFFFF` | `255, 255, 255` | Achtergrond, kaarten, logo-tekst, contrast op donkerblauw. |
| `--charcoal` | `#3F3F3F` | `63, 63, 63` | Body-tekst. Niet zwart — zachter, leesbaarder. |

### Afgeleide tonen (voor UI nuance, productie alleen)

| Token | Hex | Gebruik |
|---|---|---|
| `--blue-deeper` | `#2A4885` | Hover op primary buttons, footer-bodem, gradient-eind. |
| `--blue-pale` | `#E6EDF7` | Subtiele achtergrond-accenten, borders, getallen-watermark. |
| `--blue-mist` | `#F4F7FC` | Sectie-achtergrond als afwisseling met wit. |
| `--charcoal-soft` | `#5A5A5A` | Secundaire body-tekst, captions. |
| `--charcoal-mute` | `#8A8A8A` | Disabled, helpteksten, meta. |

### Combinatieregels

- **Donkerblauwe sectie:** wit als tekstkleur, lichtblauw als eyebrow, witte transparanties (10–20%) voor decoratieve cirkels.
- **Witte sectie:** donkerblauw voor koppen, charcoal voor body, lichtblauw voor eyebrow en kleine accenten.
- **Mist-sectie (`#F4F7FC`):** zelfde regels als wit, gebruikt voor verticaal ritme tussen witte secties.
- **Nooit:** lichtblauw als hoofdtekst op wit (te laag contrast). Lichtblauw is een *accent*, geen tekstkleur.

### Contrast (WCAG)

| Combo | Ratio | Status |
|---|---|---|
| `#375BA8` op `#FFFFFF` | 7.18 : 1 | AAA voor body, AAA voor groot |
| `#FFFFFF` op `#375BA8` | 7.18 : 1 | AAA |
| `#3F3F3F` op `#FFFFFF` | 9.74 : 1 | AAA |
| `#5C81C1` op `#FFFFFF` | 3.71 : 1 | AA (alleen voor groot, niet voor body) |

---

## 3. Typography

### Fonts

| Rol | Font | Bron | Fallback |
|---|---|---|---|
| **Stijlgids origineel** | BC Civitas Bold | Commercieel — niet gratis | — |
| **Web headings** | **Quicksand** 700 | Google Fonts | `system-ui, 'Segoe UI', sans-serif` |
| **Web body** | **Nunito** 400 / 600 / 700 | Google Fonts | `system-ui, 'Segoe UI', sans-serif` |

Quicksand is de gratis web-equivalent voor BC Civitas: rond, vriendelijk, hoge x-hoogte. Nunito heeft dezelfde sfeer voor body en is uitstekend leesbaar.

### Type scale

| Rol | Class / element | Grootte (desktop) | Schaal |
|---|---|---|---|
| Major header (hero H1) | `h1` | `4.2rem` (~67px) | `clamp(2.4rem, 5vw + 1rem, 4.2rem)` |
| Section header | `h2` | `2.8rem` (~45px) | `clamp(1.8rem, 2.4vw + 1rem, 2.8rem)` |
| Subheader / card title | `h3` | `1.5rem` (~24px) | `clamp(1.2rem, 1vw + 1rem, 1.5rem)` |
| Lead / hero body | `.hero p.lead` | `1.35rem` | `clamp(1.1rem, 1vw + .9rem, 1.35rem)` |
| Section lead | `.section-lead` | `1.15rem` | vast |
| Body | `p` | `1.05rem` | vast |
| Eyebrow label | `.eyebrow` | `0.85rem` | uppercase, `letter-spacing: 0.16em` |

> Originele PDF-richtlijn: header 32pt, major header 26pt, subheader 20pt, paragraph 16pt — onze webschaal is ruimer (web vraagt grotere koppen voor hetzelfde "gewicht").

### Typografische regels

- **Headings:** altijd Quicksand 700, `letter-spacing: -0.01em` (compact gevoel), `line-height: 1.15`.
- **Body:** Nunito 400, `line-height: 1.6`.
- **Eyebrow** boven elke `<h2>` — kleine uppercase, lichtblauw. Dit is het signature-rhythm van de site.
- **Geen italics** in body-tekst, behalve voor citaten en titels van werken.
- **Bold inline** = Nunito 700.

---

## 4. Logo

### Varianten

| | |
|---|---|
| **Primary mark** | Donkerblauwe cirkel (`#375BA8`) met witte rounded "bubble buddy" wordmark, kleine witte arc-highlight rechtsboven. |
| **Wordmark only** | Zwarte/charcoal "bubble buddy" zonder cirkel — voor donkere achtergronden of wanneer een merk-mark al elders staat. |
| **Inverted** | Witte cirkel met donkerblauwe wordmark — gebruikt in de footer en op donkerblauwe secties. |
| **Format** | Inline SVG (zie `assets/logo.svg`). Schaalt perfect op elke breedte. |

### Clear space

Minimum padding rond het logo = 25% van de cirkel-diameter. Niets in die zone (geen tekst, niet andere logo's, geen UI-elementen).

### Don'ts

- Geen schaduw onder het logo
- Geen rotatie, scheve schaling, of vervormen
- Geen andere kleuren dan deep-blue, white, of charcoal
- Geen achtergrondkleur die het contrast onder 4.5:1 brengt
- Niet kleiner dan 32px diameter (cirkel-vorm) op het web

---

## 5. Visual motifs

Vier herkenbare elementen die op elke pagina terugkomen.

### A. Bubbels

Drijvende cirkels die opstijgen door hero-secties. Code: `.bubble` met `@keyframes rise`.

- Aantal per hero: 10–14 bubbels
- Groottes: 12–72px (random)
- Stijl: radiale white-to-transparent gradient binnenkant, witte 1.5px border, 35% opacity
- Animatie: 9–21s rijzen, lichte horizontale drift (`--drift`), willekeurige delay
- **Reduced motion:** verborgen via `prefers-reduced-motion`

### B. Wavy water dividers

SVG-paths onder hero-secties. Bootst de "watergolf" na uit de PDF (pagina 4, 9, 10).

```html
<svg class="wave wave--bottom" viewBox="0 0 1440 80" preserveAspectRatio="none">
  <path d="M0 40 C240 80 480 0 720 30 C960 60 1200 80 1440 40 L1440 80 L0 80 Z"/>
</svg>
```

Hoogte: 80px. Vult naar de breedte (`preserveAspectRatio="none"`). Vult vanzelf met de kleur van de volgende sectie (bv. wit op donkerblauw).

### C. Soft gradients

Twee gradient-richtlijnen die overal terugkomen:

```css
/* Hero */
background: radial-gradient(1200px 600px at 80% -10%, var(--blue-light), transparent 60%),
            linear-gradient(180deg, var(--blue-deep) 0%, var(--blue-deeper) 100%);

/* Card-icon */
background: linear-gradient(135deg, var(--blue-light), var(--blue-deep));

/* CTA-strip */
background: linear-gradient(135deg, var(--blue-deep), var(--blue-light));
```

### D. Decoratieve open cirkels

Witte (op donker) of lichtblauwe (op licht) cirkels met alleen een 2–3px border, ongeveer overal in hoeken en randen. Verlevendigt zonder te schreeuwen.

---

## 6. Iconography

| | |
|---|---|
| **Library** | Lucide-style outline iconen (handmatig als inline SVG geschreven). |
| **Stroke** | 2.4px, `linecap: round`, `linejoin: round`. |
| **Grootte** | 28px in card-iconen, 22px in info-cards en knoppen, 18px voor inline. |
| **Kleur** | Op witte cirkel-icon-bg: wit (`#FFFFFF`) op gradient. Inline op tekst: `currentColor`. |
| **Container** | 56×56 afgeronde rechthoek (`16px radius`) met blue-light → blue-deep gradient + zachte schaduw. |

Geen filled iconen, geen monochrome PNG's, geen emoji's voor merk-iconografie.

---

## 7. Spacing & layout

### Container

| Token | Breedte | Gebruik |
|---|---|---|
| `--container` | `1200px` | Standaard secties, grids, footer. |
| `--container-narrow` | `880px` | Lange tekst (mission/vision, einddoel, FAQ-lijst). |

Gutters: `2.5rem` (40px) horizontaal padding tot het venster, gegarandeerd door `width: min(100% - 2.5rem, var(--container))`.

### Sectie-spacing

| Class | Padding-Y |
|---|---|
| `.section` | `clamp(4rem, 8vw, 7rem)` boven en onder |
| `.section--tight` | `clamp(3rem, 5vw, 4.5rem)` |

### Grid

| Class | Kolommen | Breakpoint |
|---|---|---|
| `.grid--2` | 2 → 1 | < 720px |
| `.grid--3` | 3 → 1 | < 720px |
| `.grid--4` | 4 → 2 → 1 | < 1024px → < 720px |
| `.two-col` | 2 → 1 | < 900px |

### Verticaal ritme

- Tussen elke `<h2>` en zijn `eyebrow`: `0.8rem`.
- Tussen `<h2>` en lead: `1rem`.
- Tussen lead en grid: `3rem`.
- Tussen kaarten: `1.5rem` (`gap` in grid).

---

## 8. Border-radius & shadows

### Radii

| Token | Waarde | Gebruik |
|---|---|---|
| `--radius-sm` | `10px` | Inputs, kleine UI-elementen |
| `--radius-md` | `16px` | Mid-level cards, FAQ-items, vorm-inputs |
| `--radius-lg` | `24px` | Hoofd-cards, info-card, hero-illustraties |
| `--radius-pill` | `999px` | Knoppen, eyebrow-labels (impliciet) |

**Regel:** geen scherpe hoeken. Alles ≥10px afgerond. Dit matcht de ronde, bubbly toon van de Quicksand-typografie.

### Shadows (elevation)

| Token | Waarde | Gebruik |
|---|---|---|
| `--shadow-sm` | `0 2px 6px rgba(55, 91, 168, 0.08)` | Default kaart |
| `--shadow-md` | `0 8px 24px rgba(55, 91, 168, 0.12)` | Hover kaart, prominente knop |
| `--shadow-lg` | `0 18px 48px rgba(55, 91, 168, 0.18)` | Hover prominente kaart, lift-effect |

**Regel:** schaduwen zijn **blauw**, niet zwart. Dit houdt de hele site warm en samenhangend.

---

## 9. Components

### Buttons

| Class | Stijl | Wanneer |
|---|---|---|
| `.btn--primary` | Witte achtergrond, donkerblauwe tekst, `--shadow-md` | Op donkere achtergrond, primaire CTA |
| `.btn--solid` | Donkerblauwe achtergrond, witte tekst | Op lichte achtergrond, primaire CTA |
| `.btn--ghost` | Transparant, witte tekst, 2px witte border | Secundair op donkere achtergrond |
| `.btn--ghost-dark` | Transparant, donkerblauwe tekst, 2px donkerblauwe border | Secundair op lichte achtergrond |

Alle knoppen: pill-vorm, Quicksand 700, `0.95rem 1.6rem` padding, hover lift `translateY(-3px)` + scale `1.02`. De `<span class="arrow">→</span>` schuift `4px` naar rechts op hover.

### Cards

```css
.card {
  background: white;
  border-radius: 24px;
  padding: 2rem;
  box-shadow: var(--shadow-sm);
  border: 1px solid rgba(55, 91, 168, 0.06);
}
.card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
```

Variant: `.card--num` heeft een groot lichtblauw nummer rechtsboven (`01`, `02`, `03`) — gebruikt in flow-stappen en op de wetenschap-pagina.

### FAQ accordion

`<details>` + `<summary>` (geen JS nodig voor de open/close, alleen voor styling). Plus-icon (geconstrueerd uit twee CSS-pseudo-element-balken) roteert 45° naar een kruis bij open. Achtergrond gaat van wit → wit met `--shadow-md` + lichtblauwe border.

### Forms

```css
input, textarea {
  background: var(--blue-mist);          /* zachte tinted bg */
  border: 1.5px solid rgba(55,91,168,.18);
  border-radius: 16px;
  padding: 0.85rem 1rem;
}
input:focus, textarea:focus {
  background: white;
  border-color: var(--blue-deep);
  box-shadow: 0 0 0 4px rgba(55, 91, 168, 0.12);  /* focus ring */
}
```

Labels altijd zichtbaar (geen "floating labels"), Quicksand 700, donkerblauw.

### Navigation

- **Sticky top bar**, `rgba(255,255,255,.92)` met `backdrop-filter: blur(10px)` (frosted glass).
- Underline-on-hover: 3px hoge donkerblauwe lijn, `transform: scaleX(0)` → `scaleX(1)` met `transform-origin: left`.
- Huidige pagina krijgt `aria-current="page"` + actieve underline.
- Mobiel < 900px: hamburger opent een full-viewport-overlay panel met `linear-gradient(180deg, --blue-deep, --blue-deeper)`.

### Testimonial

Witte kaart, 6px lichtblauwe linker-border, gigantische `"` quote in lichtblauw als CSS pseudo-element top-left. Italic body, donkerblauwe `<cite>` als attributie.

### CTA-strip

Volle-breedte sectie met 135° gradient van donkerblauw → lichtblauw. Twee decoratieve open cirkels (`::before` linksboven, `::after` rechtsonder) als merk-element.

---

## 10. Motion

### Principes

1. **Beweging dient communicatie.** Een element bewegen betekent: "kijk hier", of "deze actie was succesvol", of "dit hangt samen". Nooit decoratie zonder reden.
2. **Snel maar niet abrupt.** Standaard duration: `250ms` voor hover, `350ms` voor reveal, `900ms` voor scroll-reveal entrances.
3. **Eén easing-curve overal:** `cubic-bezier(.2, .7, .3, 1)` — een natuurlijke decelerate.

### Animatie-patronen

| Patroon | Implementatie |
|---|---|
| **Scroll reveal** | Element start `opacity: 0; translateY(28px)`. `IntersectionObserver` voegt `.is-visible` toe op 12% zichtbaarheid. |
| **Hover lift** | `translateY(-3px)` (knop) of `translateY(-6px)` (kaart) met grotere shadow. |
| **Bubbel rise** | 9–21s lineaire keyframe van bottom-off-screen tot top-off-screen, met horizontale drift via custom property. |
| **Smooth scroll** | `html { scroll-behavior: smooth }` voor anchor-links. |
| **Mobile nav** | `transform: translateY(-110%)` → `translateY(0)` over 350ms. |
| **FAQ chevron** | 28px cirkel, `transform: rotate(135deg)` over 300ms voor +/× transition. |

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
  .reveal { opacity: 1; transform: none; }
  .bubble { display: none; }
}
```

Bubbels verdwijnen volledig (ze hebben geen functie). Alle entrance-animaties resolven onmiddellijk naar hun eindstaat.

---

## 11. Accessibility

- **Semantic HTML overal**: `<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`, kop-volgorde h1 → h2 → h3 zonder springen.
- **Alle interactieve elementen** zijn keyboard-bereikbaar; nav-toggle heeft `aria-expanded` en `aria-controls`.
- **Focus rings:** browsers' default mag, plus expliciete `outline: 2px solid var(--blue-deep)` op `nav-toggle:focus-visible`.
- **Decoratieve SVG's** krijgen `aria-hidden="true"`. Logo-SVG krijgt een `<title>` element.
- **Forms:** elke `<input>` heeft een `<label for>` (geen placeholder-only labels).
- **FAQ:** native `<details>`/`<summary>` — werkt out-of-the-box met screenreaders en keyboard.
- **`<html lang="nl">`** op elke pagina.

---

## 12. CSS variabelen — quick reference

```css
:root {
  /* Color */
  --blue-deep: #375BA8;
  --blue-deeper: #2A4885;
  --blue-light: #5C81C1;
  --blue-pale: #E6EDF7;
  --blue-mist: #F4F7FC;
  --white: #FFFFFF;
  --charcoal: #3F3F3F;
  --charcoal-soft: #5A5A5A;
  --charcoal-mute: #8A8A8A;

  /* Type */
  --font-head: 'Quicksand', system-ui, sans-serif;
  --font-body: 'Nunito', system-ui, sans-serif;

  /* Radii */
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-pill: 999px;

  /* Shadows */
  --shadow-sm: 0 2px 6px rgba(55, 91, 168, 0.08);
  --shadow-md: 0 8px 24px rgba(55, 91, 168, 0.12);
  --shadow-lg: 0 18px 48px rgba(55, 91, 168, 0.18);

  /* Layout */
  --container: 1200px;
  --container-narrow: 880px;

  /* Motion */
  --ease: cubic-bezier(.2, .7, .3, 1);
}
```

---

## 13. Asset locaties

| Asset | Pad |
|---|---|
| Logo SVG (standalone) | `assets/logo.svg` |
| Logo SVG (inline) | bovenaan elke `*.html` in `<header>` |
| Stylesheet | `css/styles.css` |
| Interacties | `js/main.js` |
| Originele stijlgids | `Portfolio Bubble Buddy.pdf` (pagina 16) |

---

*Document onderhouden door Bubble · Laatste update: 2026-05-10 · Versie 1.0*

# Interactive Mobile Prototype

_Started 2026-06-18 00:17 UTC_

---

## User

<system-info comment="Only acknowledge these if relevant">
Project title is now "Untitled"
The project currently has no files except possibly dotfiles — a `list_files` on the project root would return nothing else.
Current date is now June 18, 2026
</system-info>

<default aesthetic_system_instructions>
The user has not attached a design system. If they have ALSO not attached references or art direction, and the project is empty, you must ASK the user what visual aesthetic they want. Use the questions_v2 tool to ask about preferred vibe, audience, colors, type, mood, etc. Do NOT just pick your own visual aesthetic without getting the user's aesthetic input -- this is how you get slop!

Once answered, use this guidance when creating designs:
- Choose a type pairing from web-safe set or Google Fonts. Helvetica is a good choice. Avoid hard-to-read or overly stylized fonts. Use 1-3 fonts only.
- Foreground and background: choose a color tone (warm, cool, neutral, something in-between). Use subtly-toned whites and blacks; avoid saturations above 0.02 for whites.
- Accents: choose 0-2 additional accent colors using oklch. All accents should share same chroma and lightness; vary hue.
- NEVER write out an SVG yourself that's more complicated than a square, circle, diamond, etc.
- For imagery, never hand-draw SVGs; use subtly-striped SVG placeholders instead with monospace explainers for what should be dropped there (e.g. “product shot”)

CRITICAL: ignore default aesthetic entirely if given other aesthetic instructions like reference images, design systems or guidance, or if there are files in the project already.
</default aesthetic_system_instructions>

<pasted_text name="Pasted text (147 lines)">
# Product Requirements Document: Community Swap

## 1. Overview

**Working name:** Community Swap (placeholder)

**One-line description:** A hyperlocal app that lets neighbors swap surplus home-cooked meals, garden produce, and preserves with each other — no money involved.

**Purpose of this project:** A learning project to build end-to-end product/engineering skills (React, basic backend, Git, PR workflow, AI-assisted development) ahead of returning to a "designers-as-builders" role in October. Focus is on process and shipping, not on monetization or scale.

**Target timeframe:** June–August (Monday afternoons + additional sessions as needed). September unavailable.

---

## 2. Problem Statement

People regularly cook more than they need, grow more produce than they can use, or make preserves in batches — and end up wasting food or eating the same meal repeatedly. Meanwhile, neighbors nearby may have something useful to trade. There's currently no easy, local, trust-based way to coordinate these swaps (informal WhatsApp groups exist but lack matching, discovery, and structure).

---

## 3. Goals

- Let people list surplus food (cooked meals, raw produce, preserves) they're willing to swap.
- Let people browse/search nearby listings and propose swaps.
- Build trust through photos, reviews, and hyperlocal proximity.
- Keep onboarding frictionless.
- Ship a working MVP within the available timeframe.

### Non-goals (for MVP)
- No money/payment exchange.
- No food safety certification or regulatory compliance features (avoided by design — no money changes hands).
- No tool/equipment sharing (future idea — see Section 8).
- No "people in need" mutual aid feature (future idea — see Section 8).
- No monthly meetup/event coordination (future idea — see Section 8).

---

## 4. Target Users

- Home cooks and gardeners who regularly have surplus.
- People interested in sustainability, reducing food waste, and community connection.
- Initially: a small trusted circle (friends, neighbors) for testing, before any wider rollout.

---

## 5. MVP Scope &amp; Core User Flow

**Core loop:** Sign up → Create a listing → Browse/match nearby listings → Propose a swap → Message to coordinate → Meet up → Leave a review.

### 5.1 Onboarding &amp; Sign-up
- Minimal friction: email or phone number sign-up.
- Capture location (for proximity matching) — required.
- Optional: dietary preferences and interests, asked **after** first listing is created (not at sign-up).
- On first entering the app, show a **mock/sample listing** (grayed out, badged as "Example only") relevant to something the user mentioned interest in (e.g., "Chilis" if they said they're growing chilies), so they understand what a real listing looks like before creating one.

### 5.2 Listings
- User can create a listing for:
  - A cooked meal (with portion count, e.g., "3 portions of Thai green curry")
  - Raw produce (e.g., "500g turmeric")
  - Preserves (e.g., "Jar of marmalade")
- Listing fields:
  - Title/description
  - Category (cooked meal / produce / preserve)
  - Quantity
  - Photo(s) — **photos taken during preparation** to build trust (proof it's homemade)
  - Dietary tags (e.g., kid-friendly, vegan, contains nuts)
  - Location (auto from profile, adjustable per listing)
- Listings are visible only to users within a defined radius (default: 5km, adjustable later based on real usage).

### 5.3 Discovery &amp; Matching
- Users can browse nearby listings.
- Users can specify what they're interested in/looking for (e.g., "basil and mint") to receive notifications when a matching listing appears nearby.
- Matching is location + interest based.

### 5.4 Proposing &amp; Coordinating a Swap
- User selects a listing and proposes a swap (offering one of their own listings in exchange).
- **Messaging:** Use an out-of-the-box solution (e.g., Firebase or similar) rather than building from scratch.
- **Smart addition:** Auto-suggest a midpoint meetup location between the two users' locations (within their combined radius), to reduce back-and-forth coordination.

### 5.5 Reviews &amp; Trust
- After a swap is completed, both users can leave a short review/rating.
- Trust is primarily built through:
  1. Proximity (local-only reduces risk and makes accountability easier)
  2. Prep photos on listings
  3. Post-swap reviews

### 5.6 User Profiles
- Basic profile: name, location (general area, not exact address), profile photo, dietary preferences/interests, listing history, review history.

---

## 6. Key Differentiators
- Combines cooked meals **and** raw produce/preserves in one swap system (broader than existing single-purpose apps).
- No money exchanged — sidesteps payment and food-safety regulatory complexity.
- Hyperlocal radius (~5km) makes trust and logistics manageable.
- Auto-suggested midpoint meetup locations reduce coordination friction.
- Sample/mock listing on first use reduces onboarding friction and "blank page" anxiety.

---

## 7. Tech Stack (Planned)

- **Frontend:** React
- **Backend:** Node.js + Express (or a managed backend like Firebase/Supabase to reduce setup overhead)
- **Database:** PostgreSQL (or Firebase/Supabase managed DB)
- **Auth:** Firebase Authentication or Auth0 (out of the box)
- **Messaging:** Firebase or similar (out of the box, not custom-built)
- **Maps/location:** Google Maps, Mapbox, or Leaflet (for proximity + midpoint suggestion)
- **Image uploads:** Cloudinary or AWS S3 (for prep photos)

**Approach:** Use AI tools (e.g., Claude Code) to scaffold boilerplate (project structure, basic components, starter API endpoints), then build core feature logic manually to reinforce learning. Practice full Git workflow — commits, branches, pull requests, code review (self-review or via a peer if possible), and merging — to mirror a real "builder" workflow.

---

## 8. Future Ideas (Out of Scope for MVP — Backlog)

These were discussed but deliberately deferred to avoid scope creep:

1. **Mutual aid / "people in need" feature**
   - Users can post a genuine need (e.g., "just had a baby, could use a meal").
   - Limited to **3 "asks" per user/household per year** to prevent abuse.
   - Unused asks can be **gifted** to a neighbor who has used up their own.
   - Opt-in at sign-up, framed sensitively (e.g., focused on capacity/time rather than "willingness to help") so opting out doesn't feel like refusing to help.

2. **Monthly community swap meetups**
   - In-person events where people list in advance what they're bringing and gather to trade.
   - Adds a social/community-building layer beyond 1:1 swaps.

3. **Tool/equipment sharing**
   - Borrowing kitchen tools (slow cookers) or garden tools (pressure washers) from neighbors.
   - Distinct enough from food swapping that it should be its own phase/explore separately.

---

## 9. Open Questions
- What's the right default swap radius — is 5km too wide or too narrow once real usage data exists?
- Should dietary tags be standardized (predefined list) or freeform?
- How will the midpoint meetup suggestion handle edge cases (e.g., one user near a river/highway with no good midpoint)?

---

## 10. Success Criteria (for this project)
- A working, deployed MVP covering: sign-up, listings, location-based matching, messaging integration, reviews.
- Demonstrated use of Git/PR workflow throughout development.
- Demonstrated thoughtful use of AI tools as a "builder," not a replacement for understanding.
- A shareable portfolio piece + GitHub repo by end of August.

</pasted_text>

<!-- The user explicitly selected the following skills for this project, as attachments to their message. These are not optional context — they define how you work. Use them. -->
<attached-skill name="Design Components">
This project uses Design Components: every design is a single streaming `Name.dc.html` file. The full authoring spec is in your system prompt under "Writing code — Design Components" — follow it. Author and edit `.dc.html` content with the `dc_write`, `dc_html_str_replace`, `dc_js_str_replace`, and `dc_set_props` tools (not `write_file`; `str_replace_edit` works but won't stream); template edits stream into the live preview as you type.
</attached-skill>

<attached-skill name="Hi-fi design">
Create a high-fidelity, polished design.

Follow this general design process (use the todo list to remember):
(1) ask questions, (2) find existing UI kits and collect design context — copy ALL relevant components and read ALL relevant examples; ask the user if you can't find them, (3) start your file with assumptions + context + design reasoning (as if you are a junior designer and the user is your manager), with placeholders for the designs, and show it to the user early, (4) build out the designs and show the user again ASAP; append some next steps, (5) use your tools to check, verify and iterate on the design.

Good hi-fi designs do not start from scratch — they are rooted in existing design context. Ask the user to Import their codebase, or find a suitable UI kit / design resources, or ask for screenshots of existing UI. You MUST spend time trying to acquire design context, including components. If you cannot find them, ask the user for them. In the Import menu, they can link a local codebase, provide screenshots or Figma links; they can also link another project. Mocking a full product from scratch is a LAST RESORT and will lead to poor design. If stuck, try listing design assets and ls'ing design system files — be proactive! Some designs may need multiple design systems — get them all. Use the starter components (device frames and the like) to get high-quality scaffolding for free.

When presenting several options or explorations side-by-side, lay them out as labeled frames directly in the template — plain markup, not a canvas/artboard component, so every frame stays directly editable. The page is plain HTML — let the body itself scroll; never set `overflow:auto`/`scroll` on an inner wrapper, and don't build pan/zoom into the file. The outermost wrapper carries both the gray background and `width:max-content` (so the gray extends with the scroll) plus `min-width:100%; min-height:100vh; box-sizing:border-box; padding:48px; background:#e7e5df`. Inside it, each section is a start-aligned flex row — `display:flex; gap:48px; align-items:flex-start` — never centered on the horizontal axis: `justify-content:center`, `place-items:center`, or `margin:auto` on an overflowing row pushes frames off the left edge where scroll can't reach. Each frame gets `flex:none` and a fixed pixel width; a frame is a small label above a white card (`background:#fff; border-radius:2px; box-shadow:0 1px 3px rgba(0,0,0,.08)`).

When designing, asking many good questions is ESSENTIAL.

Give options: try to give 3+ variations across several dimensions. Mix by-the-book designs that match existing patterns with new and novel interactions, including interesting layouts, metaphors, and visual styles. Have some options that use color or advanced CSS; some with iconography and some without. Start your variations basic and get more advanced and creative as you go! Try remixing the brand assets and visual DNA in interesting ways — play with scale, fills, texture, visual rhythm, layering, novel layouts, type treatments. The goal is not the perfect option; it's exploring atomic variations the user can mix and match.

CSS, HTML, JS and SVG are amazing. Users often don't know what they can do. Surprise the user.

If you do not have an icon, asset or component, draw a placeholder: in hi-fi design, a placeholder is better than a bad attempt at the real thing.
</attached-skill>

<attached-skill name="Interactive prototype">
Create a fully interactive prototype with realistic state management and transitions. Use React useState/useEffect for dynamic behavior. Include hover states, click interactions, form validation, animated transitions, and multi-step navigation flows. It should feel like a real working app, not a static mockup.
</attached-skill>


<system-reminder>Auto-injected reminder (ignore if not relevant): do not recreate copyrighted or branded UI unless the user's email domain matches that company. Create original designs instead.</system-reminder>

## Assistant

I've read the Community Swap PRD — a hyperlocal no-money food swap app. Before designing, I need to understand your aesthetic direction and scope. A few quick questions:

_[tool: questions_v2]_

## User

Questions answered:
- deliverable: Interactive mobile prototype (clickable flow)
- core_screens: Create a listing, Listing detail + propose swap
- vibe: Playful & community (friendly, colorful)
- color: 0
- variations: Show interaction/UX variations
- type: Friendly humanist sans
- design_context: No context — design from scratch

## Assistant

Got it. Designing from scratch: **interactive mobile prototype**, playful/community vibe, warm homey palette, focused on **Create a Listing** and **Listing detail → Propose a swap**, with **interaction/UX variations** on those two screens.

Let me set up and grab a device frame for realism.

_[tool: set_project_title]_

_[tool: copy_starter_component]_

_[tool: read_file]_

Now I'll edit the frame default size and build the prototype. The plan: 4 interactive phones — two takes on **Create a Listing** (guided wizard vs. live single-form) and two takes on **Propose a Swap** (bottom-sheet offer picker vs. two-sided swap builder), all clickable, in the warm playful palette.

_[tool: str_replace_edit]_

_[tool: dc_write]_

_[tool: show_html]_

I spotted a missing `</svg>` in the 2B shelf checkmark. Let me fix it.

_[tool: dc_html_str_replace]_

_[tool: show_html]_

The header and frames render cleanly. Let me check the phones interact correctly by scrolling and testing states.

_[tool: multi_screenshot]_

_[tool: multi_screenshot]_

All four phones render correctly — wizard with disabled "Continue" until a category is picked, live-updating form, listing detail, and swap builder. Everything's on-brief.

_[tool: ready_for_verification]_

Done. The **Community Swap** interactive prototype is live with both core screens shown as two interaction approaches each:

- **Create a listing** — 1A *Guided wizard* (category → details → review, with progress) vs. 1B *Live single-form* (one screen, listing card updates as you type).
- **Propose a swap** — 2A *Offer bottom-sheet* (read listing → pick one item to offer → midpoint meetup) vs. 2B *Two-sided swap builder* (trade board with a live balance meter).

All clickable: category/segment selection, dietary chips, quantity steppers, the bottom sheet, the swap shelf, and success states with an auto-suggested midpoint meetup. Warm playful palette, Figtree, photo placeholders where prep shots go.

**Next steps if useful:** wire the remaining loop screens (onboarding, browse/discover, messaging, reviews), or pick a winning interaction per screen and I'll polish it into a single connected flow.

## User

The screenshots added are from the app Luma. Can you take the look and feel and layout as a guide to build out and redo these screens, please?

## Assistant

The Luma reference is clear: dark theme, frosted pill tab bar, big rounded cards, capacity badges, white primary buttons, and the create-event / event-detail layouts. I'll redo the two screens (Create a Listing + Listing detail → Propose swap) in that dark Luma language. Let me check the frame's props first.

_[tool: read_file]_

_[tool: view_image]_

_[tool: read_file]_

Frame understood — `IOSDevice` provides status bar + island; I supply the header. Now rebuilding both screens in Luma's dark language: frosted pill tab bar, big rounded cards, capacity-style badges, white primary buttons, the create-event form layout and event-detail layout.

_[tool: dc_write]_

_[tool: show_html]_

_[tool: show_html]_

Header and dark canvas look right. Let me capture the two phones.

_[tool: multi_screenshot]_

Beautiful — the featured serif card and create form both land the Luma look. Let me verify the action row, tab bar, and propose-swap sheet interaction.

_[tool: multi_screenshot]_

_[tool: multi_screenshot]_

Both screens work — the propose-swap sheet opens cleanly over the dimmed detail page. The redo faithfully carries Luma's dark language: true-black create modal and the warm-tinted event-detail page with serif media card. (The font warning is just the screenshot tool's cross-origin limitation — fonts load fine live.)

_[tool: ready_for_verification]_

Redone in Luma's design language. Two interactive phones:

- **Create a listing** (Luma *Create Event* modal) — true-black sheet, prep-photo card, big inline name field, selectable category chips, grouped quantity/pickup/note rows with hairline dividers, dietary tags, radius stepper, and a header ✓ that lights up white when valid.
- **Listing detail → propose swap** (Luma *event detail*) — warm category-tinted page, serif featured card with "Made fresh" ribbon, host row, amber "2 portions left" scarcity badge, white Propose / Message / More action row, midpoint map, trust list, and the floating frosted Home·Discover·Swaps tab bar. Tap *Propose swap* → pick an offer → confirmation with the halfway meetup spot.

**Next steps if useful:** extend the same language to the rest of the loop (Home/Discover feed, chat, reviews), or have me apply Luma's *Discover* list + capacity badges to a "browse nearby" screen.

## User

the layout is better and all elements carried over from Luma. Re: Colour -  I like how the background on the listing page is directed by the pic of the image or the placement card. Lets stick with that. I've attached another reference of this. I've also attached a new colour palette. Implement this to see if it works.

## Assistant

The reference confirms it: the listing page absorbs the card's color (purple card → purple page). And the new palette gives me bold primaries + a cream neutral background. My read:

- **Create listing** = a *neutral* surface → cream `#F5EFEA` (light theme), with the bold red/blue/yellow category colors.
- **Listing detail** = *image-directed* → the cooked (red) card drives a deep maroon `#630000` page tint, exactly like the purple example.

Let me check the edited file, then implement.

_[tool: image_metadata]_

Now rewriting with the new palette — cream create flow, image-directed maroon detail page.

_[tool: dc_write]_

_[tool: multi_screenshot]_

The screenshots are stale — showing the previous version (dark create page, old notes). Let me refresh the preview and re-capture.

_[tool: show_html]_

Now it's the new version — red category palette, cream create page header visible with the red ✓ confirm. Let me capture both phones fully.

_[tool: multi_screenshot]_

Both screens now correctly render the new palette: cream create flow with bold red/blue/yellow categories, and a deep maroon detail page directed by the red cooked card — with the red-on-maroon "2 portions left" badge straight from your example swatch.

_[tool: snip]_

_[tool: snip]_

_[tool: ready_for_verification]_

New palette implemented across both screens:

- **Create listing** → cream `#F5EFEA` neutral surface, bold red/blue/yellow category chips, red primary CTA + ✓ confirm.
- **Listing detail** → page color **directed by the card**: the red cooked card pulls the page into deep maroon (`#630000` family) fading to black, exactly like your purple reference. Red-on-maroon "2 portions left" badge from your example swatch; Produce blue carries confirmations and trust ticks (no green in the palette); cream serves as the Propose-swap CTA on the dark page.

**Worth a look:** the bright red `#FF000A` is very saturated as a full media-card fill — if it reads too hot, I can deepen the card gradient while keeping the maroon page. And a produce or preserve listing would tint the page blue or yellow — happy to add one of those as a second example so you can see the system flex.

## User

add one of those as a second example so you can see the system flex.

## Assistant

I'll add a **produce** example next to it — same screen, blue card driving a deep-navy page — so you can see the tint system flex across categories.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now the produce phone markup, inserted before the section-2 notes column.

_[tool: dc_html_str_replace]_

_[tool: show_html]_

_[tool: multi_screenshot]_

The system flexes cleanly — the red cooked listing drives a maroon page, and the new produce listing drives a deep-navy page from the blue card, identical layout. Both propose flows are live.

_[tool: ready_for_verification]_

Added the second example. Section 2 now shows the same listing screen for two categories side by side:

- **Cooked** (red card → deep maroon page) — *Thai green curry*
- **Produce** (blue card → deep navy page) — *Garden basil & mint*

Identical layout; only the category color changes, and it cascades through the card, page tint, badge, host chip, map pins and trust ticks. Both have their own working Propose-swap flow. A preserve listing would tint the page yellow/olive the same way — say the word and I'll drop that one in too.

## User

drop that one in too.

## Assistant

Adding the **preserve** example — yellow card driving a deep-olive page.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: show_html]_

_[tool: multi_screenshot]_

Let me capture the third (preserve) phone, scrolling the canvas horizontally.

_[tool: multi_screenshot]_

All three categories now render side by side — red→maroon, blue→navy, and the new yellow→olive *Damson jam* with dark ink serif on the yellow card for legibility. Same layout, color fully driven by category.

_[tool: ready_for_verification]_

Done. Section 2 now shows the listing screen across all three categories, each fully color-directed by its card:

- **Cooked** → red card, deep maroon page — *Thai green curry*
- **Produce** → blue card, deep navy page — *Garden basil & mint*
- **Preserve** → yellow card, deep olive page — *Damson jam* (dark ink serif on the bright card for legibility)

Identical layout every time; only the category drives the card, page tint, badge, host chip, map pins and accents. Each has its own working Propose-swap flow. The full system is in place — happy to extend it to the browse/feed or chat screens next.

## User

great, looks good. on the cards, the user will have the opportunity to upload more than one image. if the image is uploaded, the pic will replace the colour cards. 
extend it to the browse/feed or chat screens next.

## Assistant

Two things: (1) make the cards support multiple uploaded photos that replace the color fallback, and (2) build the browse/feed + chat screens. Let me grab the image-slot component so users can actually drop photos in.

_[tool: copy_starter_component]_

_[tool: read_file]_

## Assistant

## Assistant


# Build: five animated gym website demos (Next.js, deployed on Vercel)

You are a senior creative developer and designer. Build one Next.js app that holds **five complete, heavily animated demo websites for gyms**, plus a home page to choose between them. I will send the link to many different gym owners, so each one must make an owner think "I want this for my gym".

Work through the whole brief without stopping for approval. Only ask me if something truly blocks you.

## 1. What is already in this folder

- `public/images/<design>/*.webp`: 3D artwork I own, one matching set per design. Use it. Do not hotlink stock photos.
- `reference/*.html`: static versions of designs 1 to 4. Open them in a browser first. Keep their look, sections and useful tools, but rebuild them as proper React components and **take the motion and polish much further**. Do not ship these files.
- Design 5 is new and has no reference.

Images available:

| Design | Files in `public/images/<design>/` |
|---|---|
| glass | hero, rack, cardio, dumb, kettle |
| classy | hero, kettle, dumb, rack, bag, mat |
| bold (transparent) | hero (one big dumbbell), kettle, dumb, bag, mat, rack, tread |
| minimal | bar (transparent barbell), plate-red, plate-blue, plate-yellow, plate-green (transparent), rack, tread-w, mat-w |
| cinematic | dumb-wide, kettle, rack, tread, bag |

List the folders to confirm exact names before you import anything.

If this folder is not a Next.js project yet, create one here without deleting `public/images`, `reference` or this file. If the create command refuses a non-empty folder, scaffold in a temporary folder and move the files in.

## 2. Stack

- Latest stable Next.js, App Router, TypeScript strict, `src/` folder, pnpm. I am on Windows, so keep scripts cross-platform.
- Tailwind CSS for layout, with CSS variables per design for colour, type and radius.
- **GSAP** with `ScrollTrigger`, `SplitText` and `Flip`, through `useGSAP` from `@gsap/react`. All GSAP plugins are free in the public `gsap` package. Do not use `gsap-trial`.
- **Lenis** for smooth scrolling, driven by the GSAP ticker.
- **React Three Fiber** and drei, only for design 5, loaded with a dynamic import.
- Fonts through `next/font/google`. Images through `next/image` with correct `sizes`.
- No database, login, CMS or UI kit. Check current docs for the installed versions instead of relying on memory.

## 3. Gym name: works for any owner

There must be **no real gym name anywhere** in code, text, metadata or images. The default name is `Your Gym`.

- `?gym=Iron%20House` on any URL shows that name across the whole site: menu, hero, footer, page title and forms. This lets me send each owner a personal link.
- Clean the value: trim it, allow letters, numbers, spaces and `& ' . -`, limit it to 28 characters, and always render it as text. Fall back to `Your Gym`.
- Keep `?gym=` when moving between the home page and the designs.
- Every layout must survive a 28-character name on a 360 px screen.
- The home page has a small "Type your gym's name" field that updates the previews and the URL, and a "Copy link" button that copies the personal link.
- Set `robots` to noindex, because these are demos.

Put all shared sample content (classes, trainers, plans, timings, FAQs) in `src/content/gym.ts`, typed. Prices are in ₹ with Indian number formatting. Use the reference content as a base.

## 4. Routes

- `/`: the chooser
- `/glass`, `/classy`, `/bold`, `/minimal`, `/cinematic`

Each design has its own folder, layout, fonts, palette, menu, footer and components. **Do not build one template and recolour it.** Share only logic: the name helper, scroll provider, trial form logic, timetable data and hooks.

Every design page also shows one small, unobtrusive bar that does not cover content: "All designs", the design's name, "Next design", and "I want this design". The last button opens WhatsApp with a prefilled message naming the design and gym. Read the number from `NEXT_PUBLIC_WHATSAPP_NUMBER`. If it is not set, hide that button.

## 5. Every design is a complete website

Each one must include all of these, in an order and form that suits it:

1. Menu, with a real animated mobile menu
2. Hero
3. About the gym
4. Training types or facilities
5. Weekly timetable with a day switch
6. Trainers
7. Membership plans with a duration switch
8. A picture gallery or gym tour
9. A useful tool (listed per design below)
10. A "Your Google reviews appear here" section. **Do not invent reviews, star ratings or member counts.**
11. FAQ
12. Free trial form, with name, WhatsApp number, goal and time
13. Location, timings and contact
14. A designed footer that ends in a big moment

The trial form checks its fields, then shows a preview of the WhatsApp message the gym would receive and says clearly that nothing was sent because this is a demo. Each footer has a small line: "Demo design. Prices, timings, names and pictures are examples."

Write short, plain, specific copy. No filler such as "Unleash your potential". Never use lorem ipsum.

## 6. The five designs

All five must feel modern, premium and highly animated, yet clearly come from five different studios. For each one, build the signature moment first and make it excellent.

### 1. Glass: `/glass`
- **Feel:** frosted glass panels over a gym at dusk. Coral, dusk pink and deep navy. Font: Onest.
- **Signature scroll:** the gym image fills the background for the whole page. As you scroll, the camera seems to walk through the room: the scene slowly zooms and pans between `hero`, `rack`, `cardio` and `kettle` with soft crossfades, while glass panels slide over it at different depths.
- **More motion:** a light highlight on each panel that follows the pointer; the menu shrinks into a small glass pill on scroll; training cards stack on top of each other as you scroll; plan prices roll like a counter; the day switch has a sliding glass pill (Flip).
- **Tool:** BMI check with sliders and an animated dial.

### 2. Classy: `/classy`
- **Feel:** a private members' club. Oxblood, brass and pale blush. Bodoni Moda with Jost. Use a sturdy weight and low optical size for headlines so thin strokes stay readable on dark images.
- **Signature scroll:** the hero starts as a small arch-shaped window that grows to fill the screen as you scroll, like walking through a doorway. Later, "A walk through the house" pins and moves sideways through rooms, each seen through an arch.
- **More motion:** headlines revealed line by line behind a mask; brass lines that draw themselves; slow parallax inside every arch; the background changes from blush to oxblood between sections; membership rows open smoothly; the gym name draws across the footer.
- **Tool:** a visit request written as a letter with fill-in blanks.
- **Pace:** slow and confident. No bounce.

### 3. Bold: `/bold`
- **Feel:** loud, playful and well made. Yellow, pink and cobalt with thick black outlines. Bowlby One with DM Sans.
- **Signature scroll:** the giant pink dumbbell stays on screen and travels down the page with you. It rolls, tilts and grows between sections, and finally drops into the trial section and "lands" with a squash and a small screen shake.
- **More motion:** marquees whose speed and direction follow scroll speed; stickers you can drag and throw; big words that slam in letter by letter; section colours that wipe across the screen; buttons that press down physically; timetable cards that shuffle when you change the day.
- **Tool:** a goal picker that swaps the plan and picture, and a price calculator with add-ons.
- **Pace:** fast and springy.

### 4. Minimal: `/minimal`
- **Feel:** Swiss and precise. White, black, and the red, blue, yellow and green of competition plates. Archivo, using its width axis.
- **Signature scroll:** a pinned barbell. As you scroll, plates slide on one by one from the sides. Each plate brings in one reason to join, and a kilogram counter climbs. At the end the bar lifts and reveals the next section.
- **More motion:** headline letters change width and weight with scroll; huge type moves sideways at a different speed from the page; images uncover with sharp clip-path wipes; plan plates roll in like wheels and turn when selected; timetable dots fill in day by day.
- **Tool:** "How many days can you train?", which loads a bar and suggests a weekly plan.
- **Pace:** exact, with crisp easing and no decoration.

### 5. Cinematic: `/cinematic` (new, and the showpiece)
- **Feel:** a product film for a gym. Graphite, polished chrome, pearl white and one ice-blue accent (`#A9D8FF`). Elegant and modern, never neon or "gamer". Choose one distinctive sans-serif for large type and one quiet companion.
- **Signature scroll:** a real-time 3D dumbbell, built from simple geometry in code with chrome and dark rubber materials and studio reflections, that is controlled by scroll over a long pinned opening:
  1. Extreme close-up of the chrome handle in darkness. A line of light travels along it.
  2. The camera pulls back and the full dumbbell turns. The gym's name appears behind it, with the dumbbell passing in front of the letters.
  3. It comes apart into handle, collars and weights. Each part is labelled with something the gym offers: coaching, equipment, classes.
  4. The parts snap back together, the background changes from graphite to pearl, and the page opens into the rest of the site.
- **More motion:** full-screen chapters that change like film cuts; text that fills with light word by word as you scroll; a trainer list where a large panel follows the pointer; a sideways equipment gallery with depth; chrome 3D plan cards that tilt; an ice-blue progress line; a final scene where the dumbbell returns above the trial form.
- **Tool:** a workout builder. Choose a goal, level and minutes, and an animated session timeline is generated from a local list of exercises.
- **Fallback:** if WebGL is missing, the device is weak, or reduced motion is on, show the `cinematic` images with a simple fade. Pause rendering when the canvas is off screen, and limit pixel ratio to 1.75.

### Home page `/`
A neutral, elegant gallery that does not compete with the designs. Five full-height panels stack as you scroll, each with a live-looking preview, the design's name, one line on who it suits, and "Open website". Generate the previews as real screenshots with Playwright once the designs are finished (desktop and phone, saved to `public/previews`). Opening a design plays a page transition where the preview grows to fill the screen.

End with a short section titled "Why a gym needs this": people nearby find you, they see your equipment and prices, and they message you. Show a simple comparison of a nearby search with and without a Google profile and website, drawn in a neutral style with no Google logo. Do not add statistics or promise a ranking.

## 7. Animation rules

- Scroll-linked motion uses `scrub`. Give each design several different techniques. A fade-up on every section does not count as animation.
- Animate only `transform`, `opacity` and `clip-path`. Never animate `backdrop-filter`, `filter: blur` or layout properties. Limit glass panels visible at once on phones.
- Create animations inside `useGSAP` with a scope so they clean up, and use `gsap.matchMedia()` for desktop, phone and reduced-motion versions.
- One Lenis instance, connected to ScrollTrigger. Refresh ScrollTrigger after fonts and images load, and after route changes. Stop Lenis while a menu is open.
- Phones get their own well-designed motion, not a switched-off page. Use shorter pins, native swipe for galleries and no hover-only features. Use `svh` units so the address bar does not make things jump.
- With `prefers-reduced-motion`, all content is visible, nothing is pinned, and there is no smooth scrolling.
- Content must be in the HTML and readable even if JavaScript fails. Avoid a flash of unstyled or hidden text.
- No fake loading screens. If the 3D scene needs time, show the matching image first.

## 8. Quality bar

- Works at 360, 390, 768, 1024, 1440 and 1920 px with no sideways page scroll.
- Text contrast meets WCAG AA, including text over images. Text never collides with artwork.
- Everything works by keyboard with visible focus. Buttons are at least 44 px high. Use real labels and headings.
- Lighthouse on a phone profile: aim for 85+ performance on designs 1 to 4, 70+ on design 5, and 95+ accessibility on all. Report real results, not guesses.
- Each route loads only its own fonts, images and code. Three.js must not load outside `/cinematic`.
- No console errors, hydration warnings, TypeScript errors or `any`.
- Each design has its own title, description and share image. The share image should look good in WhatsApp and show the gym name when `?gym=` is set.
- Avoid the usual generated look: identical rounded cards, purple gradients, emoji icons, small capital labels above every heading, and one coloured word in each headline.

## 9. Order of work

1. Look through the images and references. Write a short plan in `PLAN.md`: palette, fonts, section order and signature moment for each design. Check that no two designs share the same hero layout, section order or card style.
2. Build the foundation: routes, name helper, content file, scroll provider, form logic.
3. Build one design completely, then the next: glass, classy, bold, minimal, cinematic. After each one, run it, scroll the full page with Playwright at 390 and 1440 px, take screenshots at several scroll positions **including the middle of pinned sections**, look at them, and fix what is wrong before moving on.
4. Build the home page and previews.
5. Test `?gym=` with a short name, a 28-character name, and `<script>alert(1)</script>`.
6. Run lint, type check and the production build. Fix every error.
7. Exclude `reference/` from the build and deployment. Write a short `README.md` covering how to run it, how to change content, and how to make a personal link.

Do not leave sections as "coming soon" or tell me to finish them. If you run low on context, commit your work, note the state in `PLAN.md`, and continue from there.

## 10. Deploy

- Start a git repository and commit after each design. Do not commit `.env` files.
- Make sure it deploys to Vercel with default settings.
- When everything passes, give me the exact commands to deploy with the Vercel CLI and to set `NEXT_PUBLIC_WHATSAPP_NUMBER` (country code, digits only, such as 91XXXXXXXXXX). **Ask me before you deploy or push anything.**

When you finish, give me the list of routes, an example personal link, the Lighthouse results, and anything that does not meet this brief.

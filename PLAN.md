# Plan

One Next.js app: a chooser at `/` and five gym sites. Logic is shared. Looks, layouts, menus, footers and components are not.

## Ground rules

- Pins are `position: sticky` inside tall wrappers, scrubbed by ScrollTrigger. No pin-spacers means no layout jump and no refresh-order bugs.
- Tall wrappers only exist when `html` has the `motion` class. An inline script sets it when JavaScript runs and reduced motion is off, and removes it if a script fails to load. Without it every page is a normal, fully readable page.
- Hero entrances are CSS keyframes, so nothing flashes or waits for hydration.
- The demo bar is a 44px strip with its own reserved space (`--bar`), so it never covers content.
- The gym name comes from `?gym=` on the server, so it is in the HTML, the title and the share image.

## The five designs

| | Glass | Classy | Bold | Minimal | Cinematic |
|---|---|---|---|---|---|
| Palette | coral `#ff8a70`, dusk pink, navy `#141a30` | oxblood `#4a0f19`, brass `#d9ae62`, blush `#f3e2dc` | yellow `#ffd21f`, pink `#ff5fa8`, cobalt `#1f49ff`, black | white, black, plate red, blue, yellow, green | graphite `#0d0f12`, chrome, pearl `#f1f2f3`, ice `#a9d8ff` |
| Fonts | Onest | Bodoni Moda + Jost | Bowlby One + DM Sans | Archivo (width axis) | Unbounded + Instrument Sans (light weights) |
| Hero | headline low left over a full room, glass facts strip | centred title above an arched doorway that opens | huge stacked type left, loose dumbbell right | one giant word across the page, bar below | full-screen 3D close-up, one line low in frame |
| Cards | frosted panels, stacked | none: arches and ruled rows | outlined blocks with hard shadows | none: grid, rules and plates | tilting chrome slabs, full-bleed frames |
| Signature | camera walks through one fixed room for the whole page | hero arch grows into a doorway, then a sideways walk through the house | pink dumbbell travels down the page and lands in the trial section | plates load a pinned barbell, kilograms climb, the bar lifts | scroll-driven 3D dumbbell: light, reveal, comes apart, snaps back |
| Tool | BMI dial | visit request letter | goal picker and price calculator | days per week loads a bar | workout builder timeline |

### Section order

1. **Glass:** hero, facts and about, training (stacking cards), timetable, BMI, trainers, plans, tour, reviews, FAQ, trial, visit, footer.
2. **Classy:** hero doorway, about, the house (facilities, sideways), coaches, the week, membership, picture gallery, reviews, letter (tool and trial form), questions, find us, footer with drawn name.
3. **Bold:** hero, marquee, goal picker, about, kit, timetable, price calculator, crew, sticker wall (gallery), FAQ, reviews, trial landing, find us, footer.
4. **Minimal:** hero, pinned barbell (about), days tool, rooms, week, plans, coaches, gallery, reviews, trial, FAQ, visit, footer.
5. **Cinematic:** 3D opening, about (words fill with light), chapters (training), equipment gallery, workout builder, trainers, timetable, plans, reviews, FAQ, trial with the dumbbell, visit, footer.

## Status

- [x] Foundation
- [x] Glass
- [x] Classy
- [x] Bold
- [x] Minimal
- [x] Cinematic
- [x] Home page and previews
- [x] Final checks
